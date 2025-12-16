
import os
import uuid
import tempfile
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import fitz  # PyMuPDF
from sentence_transformers import SentenceTransformer
import faiss
from langchain.text_splitter import RecursiveCharacterTextSplitter
from dotenv import load_dotenv
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM, pipeline

# Load environment variables
load_dotenv()

# FastAPI setup
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],            # allow all domains (you can restrict later)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["*"]
)

# Sentence embeddings model
embed_model = SentenceTransformer("all-MiniLM-L6-v2")
def embed_texts(texts):
    return embed_model.encode(texts, convert_to_numpy=True)

# FAISS directory
FAISS_DIR = os.environ.get("FAISS_DIR", "./faiss_indexes")
os.makedirs(FAISS_DIR, exist_ok=True)

# In-memory map: doc_id -> index info
DOCS_TO_COLLECTION = {}

# Load LongT5 (local HuggingFace)
# MODEL_NAME = "google/long-t5-tglobal-base" --> working fine not giving human readable answers with this
MODEL_NAME = "google/flan-t5-large"  # better answers
# MODEL_NAME = "google/flan-t5-xl"  # best answers


tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
hf_model = AutoModelForSeq2SeqLM.from_pretrained(MODEL_NAME)
hf_pipeline = pipeline("text2text-generation", model=hf_model, tokenizer=tokenizer)

# tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
# hf_model = AutoModelForSeq2SeqLM.from_pretrained(MODEL_NAME)

# hf_pipeline = pipeline(
#     "text2text-generation",
#     model=hf_model,
#     tokenizer=tokenizer,
#     device_map="auto"  # remove this if you don't have GPU
# )

# Request model
class ChatRequest(BaseModel):
    doc_id: str
    question: str
    top_k: int = 4

# -------------------------------
# Upload PDF and build FAISS index
# -------------------------------
@app.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(400, "Only PDFs allowed")

    tmp_dir = tempfile.gettempdir()
    tmp_path  = os.path.join(tmp_dir,f"{uuid.uuid4().hex}.pdf")
    content = await file.read()
    with open(tmp_path, "wb") as f:
        f.write(content)

    # Extract text
    doc = fitz.open(tmp_path)
    full_text = "".join([page.get_text() for page in doc])
    doc.close()

    if len(full_text.strip()) == 0:
        raise HTTPException(400, "No extractable text found in PDF")

    # Split text into chunks
    splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
    docs = splitter.split_text(full_text)

    # Embed chunks
    embeddings_array = embed_texts(docs)
    dim = embeddings_array.shape[1]
    index = faiss.IndexFlatL2(dim)
    index.add(embeddings_array)

    # Save FAISS index
    collection_name = uuid.uuid4().hex
    save_path = os.path.join(FAISS_DIR, collection_name)
    os.makedirs(save_path, exist_ok=True)
    faiss.write_index(index, os.path.join(save_path, "index.faiss"))

    DOCS_TO_COLLECTION[collection_name] = {
        "filename": file.filename,
        "chunks": len(docs),
        "path": save_path,
        "texts": docs,
    }

    return {"doc_id": collection_name, "filename": file.filename, "chunks": len(docs)}

# # faiss crashing code
# @app.post("/chat")
# async def chat(req: ChatRequest):
#     print("chat called")

#     if req.doc_id not in DOCS_TO_COLLECTION:
#         raise HTTPException(404, "doc_id not found")

#     info = DOCS_TO_COLLECTION[req.doc_id]
#     index = faiss.read_index(os.path.join(info["path"], "index.faiss"))

#     # ----- FIXED RETRIEVAL WITH NEIGHBOR EXPANSION -----
#     query_vec = embed_model.encode([req.question], convert_to_numpy=True)
#     D, I = index.search(query_vec, k=6)
#     print("Embed model dimension:", embed_model.get_sentence_embedding_dimension())
#     print("Index dimension:", index.d)
#     print("Number of text chunks:", len(info["texts"]))
#     print("FAISS search output (D):", D)
#     print("FAISS search output (I):", I)


#     expanded_indexes = set()
#     for idx in I[0]:
#         expanded_indexes.add(idx)
#         if idx - 1 >= 0: expanded_indexes.add(idx - 1)
#         if idx + 1 < len(info["texts"]): expanded_indexes.add(idx + 1)
#         if idx - 2 >= 0: expanded_indexes.add(idx - 2)
#         if idx + 2 < len(info["texts"]): expanded_indexes.add(idx + 2)

#     retrieved = sorted([(i, info["texts"][i]) for i in expanded_indexes], key=lambda x: x[0])
#     print(retrieved)

#     print("\n\n================ RETRIEVED CHUNKS (DEBUG) ================\n")
#     for idx, chunk in retrieved:
#         print(f"---- CHUNK {idx} ----")
#         print(chunk[:600])
#         print("--------------------------------------------------------\n")

#     # Deduplicate
#     seen = set()
#     chunks = []
#     for idx, chunk in retrieved:
#         text = chunk.strip()
#         if text not in seen:
#             chunks.append(text)
#             seen.add(text)

#     # ✅ STEP 1: BREAK INTO SMALL PIECES (so FLAN-T5 won't truncate)
#     import textwrap
#     CHUNK_SIZE = 200
#     small_chunks = []
#     for chunk in chunks[:10]:
#         parts = textwrap.wrap(chunk, CHUNK_SIZE)
#         small_chunks.extend(parts)

#     # ✅ STEP 2: Summarize each piece separately
#     partial_summaries = []
#     for part in small_chunks:
#         ps = hf_pipeline(f"Summarize this clearly:\n\n{part}", max_new_tokens=120)[0]["generated_text"]
#         partial_summaries.append(ps)

#     combined = " ".join(partial_summaries)

#     # ✅ STEP 3: Rewrite final output in simple friendly language
#     final_prompt = f"""
# Rewrite this in **simple everyday language**.
# Speak like you're explaining to a friend.
# Keep all details.
# Use bullet points.

# TEXT:
# {combined}

# ANSWER:
# """

#     final_answer = hf_pipeline(final_prompt, max_new_tokens=300)[0]["generated_text"].strip()

#     return {"debug_retrieved_chunks": retrieved,
#     "simplified_answer": final_answer
# }





# working but small resp with commented stuff
# @app.post("/chat")
# async def chat(req: ChatRequest):
#     import traceback
#     print("chat called")

#     try:
#         if req.doc_id not in DOCS_TO_COLLECTION:
#             raise HTTPException(404, "doc_id not found")

#         info = DOCS_TO_COLLECTION[req.doc_id]
#         index = faiss.read_index(os.path.join(info["path"], "index.faiss"))

#         # ----- FIXED RETRIEVAL WITH NEIGHBOR EXPANSION -----
#         query_vec = embed_model.encode([req.question], convert_to_numpy=True)
#         D, I = index.search(query_vec, k=6)

#         # 🟢 DEBUG: SHOW EMBEDDING / INDEX SHAPES (THIS WILL EXPOSE THE DIMENSION PROBLEM)
#         try:
#             print("Embed dimension:", embed_model.get_sentence_embedding_dimension())
#         except:
#             pass
#         print("Index dimension:", index.d)
#         print("FAISS search D:", D)
#         print("FAISS search I:", I)

#         expanded_indexes = set()
#         for idx in I[0]:
#             expanded_indexes.add(idx)
#             if idx - 1 >= 0: expanded_indexes.add(idx - 1)
#             if idx + 1 < len(info["texts"]): expanded_indexes.add(idx + 1)
#             if idx - 2 >= 0: expanded_indexes.add(idx - 2)
#             if idx + 2 < len(info["texts"]): expanded_indexes.add(idx + 2)

#         retrieved = sorted([(i, info["texts"][i]) for i in expanded_indexes], key=lambda x: x[0])

#         print("\n\n================ RETRIEVED CHUNKS (DEBUG) ================\n")
#         for idx, chunk in retrieved:
#             print(f"---- CHUNK {idx} ----")
#             print(chunk[:600])
#             print("--------------------------------------------------------\n")

#         # Deduplicate
#         seen = set()
#         chunks = []
#         for idx, chunk in retrieved:
#             text = chunk.strip()
#             if text not in seen:
#                 chunks.append(text)
#                 seen.add(text)

#         # ✅ STEP 1: BREAK INTO SMALL PIECES (so FLAN-T5 won't truncate)
#         import textwrap
#         CHUNK_SIZE = 200
#         small_chunks = []
#         for chunk in chunks[:10]:
#             parts = textwrap.wrap(chunk, CHUNK_SIZE)
#             small_chunks.extend(parts)

#         # ✅ STEP 2: Summarize each piece separately
#         partial_summaries = []
#         for part in small_chunks:
#             ps = hf_pipeline(
#                 f"Summarize this, but keep EVERY detail. Do NOT shorten. Just restate more clearly:\n\n{part}",
#                 max_new_tokens=200
#             )[0]["generated_text"]
#             partial_summaries.append(ps)

#         combined = " ".join(partial_summaries)

#         # ✅ STEP 3: Rewrite final output in simple friendly language
#         final_prompt = f"""
# Rewrite the following in **simple everyday language**, but keep **all details**.
# Do NOT shorten. Do NOT remove any benefits, clauses, or conditions.
# Use bullet points.

# TEXT:
# {combined}

# ANSWER:
# """

#         final_answer = hf_pipeline(final_prompt, max_new_tokens=300)[0]["generated_text"].strip()

#         return {
#             # "retrieved_chunks": [c for _, c in retrieved],
#             "final_answer": final_answer
#         }

#     except Exception as e:
#         print("\n🔥 ERROR IN /chat:", e)
#         traceback.print_exc()
#         raise e





@app.post("/chat")
async def chat(req: ChatRequest):
    if req.doc_id not in DOCS_TO_COLLECTION:
        raise HTTPException(404, "Document not found")

    info = DOCS_TO_COLLECTION[req.doc_id]
    index = faiss.read_index(os.path.join(info["path"], "index.faiss"))

    # Embed and retrieve
    query_vec = embed_model.encode([req.question], convert_to_numpy=True)
    D, I = index.search(query_vec, k=req.top_k)
    retrieved_chunks = [info["texts"][i] for i in I[0]]

    # Combine retrieved text
    context_text = "\n\n".join(retrieved_chunks)
    

    # ✅ PROMPT FOR LONG ANSWERS
    prompt = f"""
You are a legal assistant. Use ONLY the information in the context to answer the question.
Your answer must be:

- Detailed and well-structured
- Written in simple, clear language
- Not shortened unnecessarily
- Preserving all legal conditions, obligations, clauses, dates, and parties mentioned
- If unsure, say "The document does not contain enough information to answer this."

CONTEXT:
{context_text}

QUESTION:
{req.question}

Write the answer in **clear bullet points**:
"""

    response = hf_pipeline(
        prompt,
        max_new_tokens=350,   # ✅ allow longer responses
        temperature=0.4,
        top_p=0.9,
        repetition_penalty=1.2
    )

    answer = response[0]["generated_text"].strip()

    return {"answer": answer}
