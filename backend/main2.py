


# # # # # main.py — FastAPI backend for RAG Legal Q&A (FAISS + free embeddings + optional Gemini)

# # # # import os
# # # # import uuid
# # # # from fastapi import FastAPI, UploadFile, File, HTTPException
# # # # from fastapi.middleware.cors import CORSMiddleware
# # # # from pydantic import BaseModel
# # # # import fitz  # PyMuPDF
# # # # from sentence_transformers import SentenceTransformer
# # # # import faiss
# # # # import tempfile
# # # # from langchain.text_splitter import RecursiveCharacterTextSplitter
# # # # from dotenv import load_dotenv

# # # # # Optional: Gemini generative AI
# # # # try:
# # # #     import google.generativeai as genai
# # # #     GEMINI_AVAILABLE = True
# # # # except ImportError:
# # # #     GEMINI_AVAILABLE = False

# # # # # Load environment variables
# # # # load_dotenv()
# # # # GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY")
# # # # if GEMINI_AVAILABLE and GEMINI_API_KEY:
# # # #     genai.configure(api_key=GEMINI_API_KEY)

# # # # # FastAPI setup
# # # # app = FastAPI()
# # # # app.add_middleware(
# # # #     CORSMiddleware,
# # # #     allow_origins=["*"],
# # # #     allow_credentials=True,
# # # #     allow_methods=["*"],
# # # #     allow_headers=["*"],
# # # # )

# # # # # Free embeddings model (works locally)
# # # # embed_model = SentenceTransformer("all-MiniLM-L6-v2")

# # # # # Helper to embed a list of texts
# # # # def embed_texts(texts):
# # # #     return embed_model.encode(texts, convert_to_numpy=True)

# # # # # Directory to store FAISS indexes
# # # # FAISS_DIR = os.environ.get("FAISS_DIR", "./faiss_indexes")
# # # # os.makedirs(FAISS_DIR, exist_ok=True)

# # # # # In-memory map doc_id -> index info
# # # # DOCS_TO_COLLECTION = {}

# # # # # Request model
# # # # class ChatRequest(BaseModel):
# # # #     doc_id: str
# # # #     question: str
# # # #     top_k: int = 4

# # # # # Upload PDF and build FAISS index
# # # # @app.post("/upload")
# # # # async def upload_pdf(file: UploadFile = File(...)):
# # # #     if not file.filename.lower().endswith(".pdf"):
# # # #         raise HTTPException(400, "Only PDFs allowed")

# # # #     # tmp_path = f"/tmp/{uuid.uuid4().hex}.pdf"
# # # #     tmp_dir = tempfile.gettempdir()
# # # #     tmp_path  = os.path.join(tmp_dir,f"{uuid.uuid4().hex}.pdf")
# # # #     content = await file.read()
# # # #     with open(tmp_path, "wb") as f:
# # # #         f.write(content)

# # # #     # Extract text
# # # #     doc = fitz.open(tmp_path)
# # # #     full_text = "".join([page.get_text() for page in doc])
# # # #     doc.close()

# # # #     if len(full_text.strip()) == 0:
# # # #         raise HTTPException(400, "No extractable text found in PDF")

# # # #     # Split text into chunks
# # # #     splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
# # # #     docs = splitter.split_text(full_text)

# # # #     # Embed chunks
# # # #     embeddings_array = embed_texts(docs)
# # # #     dim = embeddings_array.shape[1]
# # # #     index = faiss.IndexFlatL2(dim)
# # # #     index.add(embeddings_array)

# # # #     # Save FAISS index
# # # #     collection_name = uuid.uuid4().hex
# # # #     save_path = os.path.join(FAISS_DIR, collection_name)
# # # #     os.makedirs(save_path, exist_ok=True)
# # # #     faiss.write_index(index, os.path.join(save_path, "index.faiss"))

# # # #     DOCS_TO_COLLECTION[collection_name] = {
# # # #         "filename": file.filename,
# # # #         "chunks": len(docs),
# # # #         "path": save_path,
# # # #         "texts": docs,  # keep texts for retrieval
# # # #     }

# # # #     return {"doc_id": collection_name, "filename": file.filename, "chunks": len(docs)}



# # # # @app.post("/chat")
# # # # async def chat(req: ChatRequest):
# # # #     if req.doc_id not in DOCS_TO_COLLECTION:
# # # #         raise HTTPException(404, "doc_id not found")

# # # #     info = DOCS_TO_COLLECTION[req.doc_id]
# # # #     index = faiss.read_index(os.path.join(info["path"], "index.faiss"))

# # # #     # Embed question and search
# # # #     query_vec = embed_model.encode([req.question], convert_to_numpy=True)
# # # #     D, I = index.search(query_vec, k=req.top_k)
# # # #     results = [info["texts"][i] for i in I[0]]

# # # #     context_txt = "\n\n".join(results)

# # # #     system_msg = (
# # # #         "You are a knowledgeable legal assistant. "
# # # #         "Use ONLY the provided context from the user's uploaded legal document. "
# # # #         "Answer in plain language, explain legal terms, summarize the key points, "
# # # #         "and highlight sections or clauses the user asks about. "
# # # #         "If the answer cannot be found in the context, say you don’t have enough information "
# # # #         "and suggest next steps (like consulting a lawyer)."
# # # #     )

# # # #     prompt = f"{system_msg}\n\nCONTEXT:\n{context_txt}\n\nQUESTION:\n{req.question}\n\nINSTRUCTIONS:\nAnswer using the context above."

# # # #     # Try Gemini if available
# # # #     answer = None
# # # #     if GEMINI_AVAILABLE and GEMINI_API_KEY:
# # # #         try:
# # # #             model = genai.GenerativeModel("models/gemini-2.5-pro-preview-03-25")
# # # #             response = model.generate_content(prompt)
# # # #             answer = response.text.strip()
# # # #         except Exception as e:
# # # #             # Instead of exposing raw Gemini error, fallback gracefully
# # # #             print(f"[Gemini error] {str(e)}")
# # # #             answer = (
# # # #                 "⚠️ Could not generate a full AI answer (Gemini quota or config issue). "
# # # #                 "Here’s the most relevant context from your document:\n\n" + context_txt
# # # #             )

# # # #     # Fallback if Gemini not available at all
# # # #     if not answer:
# # # #         answer = "Gemini AI not configured. Here’s the context I found:\n\n" + context_txt

# # # #     return {"answer": answer}






# # # # #  "You are a knowledgeable legal assistant. "
# # # # #          "Use ONLY the provided context from the user's uploaded legal document. "
# # # # #          "Answer in plain language, explain legal terms, summarize the key points, "
# # # # #          "and highlight sections or clauses the user asks about. "
# # # # #          "For general questions like 'What is this PDF about?' provide a concise summary. "
# # # # #          "For specific questions like 'Tell me about section 304', locate and explain that section. "
# # # # #          "If the answer is not in the context, say you don't have enough information and suggest next steps (like consulting a lawyer)."
# # # # #          "Explain clearly in plain language, summarize major points if asked, and answer specific sections if mentioned. "
# # # # #          "If the answer cannot be found in the context, say so."
    
# # # # #         "to answer. If the answer cannot be found in the provided context, say you don't have enough information "
# # # # #         "and suggest next steps (e.g., consult a lawyer). Keep answers concise and explain legal terms in plain language."
# # # # #     





# # # # main.py — FastAPI backend for RAG Legal Q&A using local Hugging Face flan-t5-base

# # # import os
# # # import uuid
# # # from fastapi import FastAPI, UploadFile, File, HTTPException
# # # from fastapi.middleware.cors import CORSMiddleware
# # # from pydantic import BaseModel
# # # import fitz  # PyMuPDF
# # # from sentence_transformers import SentenceTransformer
# # # import faiss
# # # import tempfile
# # # from langchain.text_splitter import RecursiveCharacterTextSplitter
# # # from dotenv import load_dotenv
# # # from transformers import AutoTokenizer, AutoModelForSeq2SeqLM, pipeline

# # # # Load environment variables
# # # load_dotenv()

# # # # FastAPI setup
# # # app = FastAPI()
# # # app.add_middleware(
# # #     CORSMiddleware,
# # #     allow_origins=["*"],
# # #     allow_credentials=True,
# # #     allow_methods=["*"],
# # #     allow_headers=["*"],
# # # )

# # # # Sentence embeddings model
# # # embed_model = SentenceTransformer("all-MiniLM-L6-v2")

# # # def embed_texts(texts):
# # #     return embed_model.encode(texts, convert_to_numpy=True)

# # # # FAISS directory
# # # FAISS_DIR = os.environ.get("FAISS_DIR", "./faiss_indexes")
# # # os.makedirs(FAISS_DIR, exist_ok=True)

# # # # In-memory map doc_id -> index info
# # # DOCS_TO_COLLECTION = {}

# # # # Hugging Face local model (flan-t5-base)
# # # LOCAL_MODEL_PATH = "./models/flan-t5-base"  # replace with your local path
# # # tokenizer = AutoTokenizer.from_pretrained(LOCAL_MODEL_PATH)
# # # hf_model = AutoModelForSeq2SeqLM.from_pretrained(LOCAL_MODEL_PATH)
# # # hf_pipeline = pipeline("text2text-generation", model=hf_model, tokenizer=tokenizer)

# # # # Request model
# # # class ChatRequest(BaseModel):
# # #     doc_id: str
# # #     question: str
# # #     top_k: int = 4

# # # # Upload PDF and build FAISS index
# # # @app.post("/upload")
# # # async def upload_pdf(file: UploadFile = File(...)):
# # #     if not file.filename.lower().endswith(".pdf"):
# # #         raise HTTPException(400, "Only PDFs allowed")

# # #     tmp_dir = tempfile.gettempdir()
# # #     tmp_path  = os.path.join(tmp_dir,f"{uuid.uuid4().hex}.pdf")
# # #     content = await file.read()
# # #     with open(tmp_path, "wb") as f:
# # #         f.write(content)

# # #     # Extract text
# # #     doc = fitz.open(tmp_path)
# # #     full_text = "".join([page.get_text() for page in doc])
# # #     doc.close()

# # #     if len(full_text.strip()) == 0:
# # #         raise HTTPException(400, "No extractable text found in PDF")

# # #     # Split text into chunks
# # #     splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
# # #     docs = splitter.split_text(full_text)

# # #     # Embed chunks
# # #     embeddings_array = embed_texts(docs)
# # #     dim = embeddings_array.shape[1]
# # #     index = faiss.IndexFlatL2(dim)
# # #     index.add(embeddings_array)

# # #     # Save FAISS index
# # #     collection_name = uuid.uuid4().hex
# # #     save_path = os.path.join(FAISS_DIR, collection_name)
# # #     os.makedirs(save_path, exist_ok=True)
# # #     faiss.write_index(index, os.path.join(save_path, "index.faiss"))

# # #     DOCS_TO_COLLECTION[collection_name] = {
# # #         "filename": file.filename,
# # #         "chunks": len(docs),
# # #         "path": save_path,
# # #         "texts": docs,
# # #     }

# # #     return {"doc_id": collection_name, "filename": file.filename, "chunks": len(docs)}

# # # # Chat endpoint using local Hugging


# # # @app.post("/chat")
# # # async def chat(req: ChatRequest):
# # #     if req.doc_id not in DOCS_TO_COLLECTION:
# # #         raise HTTPException(404, "doc_id not found")

# # #     info = DOCS_TO_COLLECTION[req.doc_id]
# # #     index = faiss.read_index(os.path.join(info["path"], "index.faiss"))

# # #     # Embed question
# # #     query_vec = embed_model.encode([req.question], convert_to_numpy=True)

# # #     # Search FAISS for top-k relevant chunks
# # #     D, I = index.search(query_vec, k=req.top_k)
# # #     retrieved_chunks = [info["texts"][i] for i in I[0]]

# # #     # Make a more question-specific prompt
# # #     prompt = f"""
# # # You are a knowledgeable legal assistant. Use ONLY the following context to answer the user's question.
# # # Provide the answer in plain language, explain legal terms, summarize key points, and highlight relevant sections.

# # # CONTEXT:
# # # {"\n\n".join(retrieved_chunks)}

# # # QUESTION:
# # # {req.question}

# # # Answer specifically based on the context. If the answer is not in the context, say so.
# # # """

# # #     # Generate answer using local Hugging Face model
# # #     try:
# # #         response = hf_pipeline(prompt, max_length=512, truncation=True)
# # #         answer = response[0]["generated_text"].strip()
# # #     except Exception as e:
# # #         print(f"[HF error] {str(e)}")
# # #         answer = "⚠️ Could not generate a full AI answer. Here’s the most relevant context:\n\n" + "\n\n".join(retrieved_chunks)

# # #     return {"answer": answer}



# # # NORMAL LLM WORKING
# # import os
# # import uuid
# # import tempfile
# # from fastapi import FastAPI, UploadFile, File, HTTPException
# # from fastapi.middleware.cors import CORSMiddleware
# # from fastapi.responses import StreamingResponse
# # from pydantic import BaseModel
# # import fitz
# # import faiss
# # from sentence_transformers import SentenceTransformer
# # from langchain.text_splitter import RecursiveCharacterTextSplitter
# # from transformers import AutoTokenizer, AutoModelForSeq2SeqLM, TextIteratorStreamer
# # import torch

# # # FastAPI setup
# # app = FastAPI()
# # app.add_middleware(
# #     CORSMiddleware,
# #     allow_origins=["*"],
# #     allow_credentials=True,
# #     allow_methods=["*"],
# #     allow_headers=["*"],
# # )

# # # Sentence embeddings
# # embed_model = SentenceTransformer("all-MiniLM-L6-v2")

# # def embed_texts(texts):
# #     return embed_model.encode(texts, convert_to_numpy=True)

# # # FAISS
# # FAISS_DIR = "./faiss_indexes"
# # os.makedirs(FAISS_DIR, exist_ok=True)
# # DOCS_TO_COLLECTION = {}

# # # Local HuggingFace Flan-T5
# # MODEL_PATH = "./models/flan-t5-base"
# # tokenizer = AutoTokenizer.from_pretrained(MODEL_PATH)
# # hf_model = AutoModelForSeq2SeqLM.from_pretrained(MODEL_PATH)

# # # Request model
# # class ChatRequest(BaseModel):
# #     doc_id: str
# #     question: str
# #     top_k: int = 4

# # # --- Upload endpoint ---
# # @app.post("/upload")
# # async def upload_pdf(file: UploadFile = File(...)):
# #     if not file.filename.lower().endswith(".pdf"):
# #         raise HTTPException(400, "Only PDFs allowed")

# #     tmp_path = os.path.join(tempfile.gettempdir(), f"{uuid.uuid4().hex}.pdf")
# #     content = await file.read()
# #     with open(tmp_path, "wb") as f:
# #         f.write(content)

# #     doc = fitz.open(tmp_path)
# #     full_text = "".join([page.get_text() for page in doc])
# #     doc.close()

# #     if not full_text.strip():
# #         raise HTTPException(400, "No extractable text found in PDF")

# #     splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
# #     chunks = splitter.split_text(full_text)

# #     embeddings_array = embed_texts(chunks)
# #     dim = embeddings_array.shape[1]
# #     index = faiss.IndexFlatL2(dim)
# #     index.add(embeddings_array)

# #     collection_name = uuid.uuid4().hex
# #     save_path = os.path.join(FAISS_DIR, collection_name)
# #     os.makedirs(save_path, exist_ok=True)
# #     faiss.write_index(index, os.path.join(save_path, "index.faiss"))

# #     DOCS_TO_COLLECTION[collection_name] = {
# #         "filename": file.filename,
# #         "chunks": len(chunks),
# #         "path": save_path,
# #         "texts": chunks,
# #     }

# #     return {"doc_id": collection_name, "filename": file.filename, "chunks": len(chunks)}

# # # --- Streaming chat endpoint ---
# # @app.post("/chat/stream")
# # async def chat_stream(req: ChatRequest):
# #     if req.doc_id not in DOCS_TO_COLLECTION:
# #         raise HTTPException(404, "doc_id not found")

# #     info = DOCS_TO_COLLECTION[req.doc_id]
# #     index = faiss.read_index(os.path.join(info["path"], "index.faiss"))
# #     query_vec = embed_model.encode([req.question], convert_to_numpy=True)
# #     D, I = index.search(query_vec, k=req.top_k)
# #     chunks = [info["texts"][i] for i in I[0]]

# #     prompt = f"""
# # You are a legal assistant. Use ONLY the context below. Answer concisely.
# # Do NOT add unrelated info. If the answer is not in context, say "I don't have enough information."

# # CONTEXT:
# # {"\n\n".join(chunks)}

# # QUESTION:
# # {req.question}
# # """

# #     # HuggingFace streaming
# #     input_ids = tokenizer(prompt, return_tensors="pt").input_ids
# #     streamer = TextIteratorStreamer(tokenizer, skip_special_tokens=True)
# #     generate_kwargs = dict(input_ids=input_ids, max_new_tokens=512, streamer=streamer)
    
# #     # Start generation in a separate thread
# #     import threading
# #     thread = threading.Thread(target=hf_model.generate, kwargs=generate_kwargs)
# #     thread.start()

# #     return StreamingResponse(streamer, media_type="text/plain")






# # BERT
# # main.py — FastAPI backend for RAG Legal Q&A using LongT5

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
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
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

tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
hf_model = AutoModelForSeq2SeqLM.from_pretrained(MODEL_NAME)
hf_pipeline = pipeline("text2text-generation", model=hf_model, tokenizer=tokenizer)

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

# # # -------------------------------
# # # Chat endpoint using LongT5
# # # -------------------------------
# @app.post("/chat")
# async def chat(req: ChatRequest):
#     print("chat called")
#     if req.doc_id not in DOCS_TO_COLLECTION:
#         raise HTTPException(404, "doc_id not found")

#     info = DOCS_TO_COLLECTION[req.doc_id]
#     index = faiss.read_index(os.path.join(info["path"], "index.faiss"))

#     # Embed question
#     query_vec = embed_model.encode([req.question], convert_to_numpy=True)

#     # Retrieve top-k relevant chunks
#     D, I = index.search(query_vec, k=req.top_k)
#     retrieved_chunks = [info["texts"][i] for i in I[0]]

#     # -------------------------------
#     # Prepare prompt for LongT5
#     # -------------------------------
#     MAX_TOKENS = 4000  # safe input length for LongT5
#     prompt_chunks = []
#     current_len = 0
#     for chunk in retrieved_chunks:
#         tokens = len(tokenizer(chunk)["input_ids"])
#         if current_len + tokens > MAX_TOKENS:
#             break
#         prompt_chunks.append(chunk)
#         current_len += tokens

#     prompt = f"""
# You are a knowledgeable legal assistant. Use ONLY the context below to answer the question.
# Provide the answer in plain language, explain legal terms, summarize key points, and highlight relevant sections.

# CONTEXT:
# {"\n\n".join(prompt_chunks)}

# QUESTION:
# {req.question}

# Answer concisely and specifically based on the context. If the answer is not in the context, say "I don't have enough information."
# """

#     # -------------------------------
#     # Generate answer
#     # -------------------------------
#     try:
#         response = hf_pipeline(prompt, max_length=512, truncation=True)
#         answer = response[0]["generated_text"].strip()
#     except Exception as e:
#         print(f"[HF error] {str(e)}")
#         answer = "⚠️ Could not generate a full AI answer. Here’s the most relevant context:\n\n" + "\n\n".join(prompt_chunks)

#     return {"answer": answer}



# @app.post("/chat")
# async def chat(req: ChatRequest):
#     print("chat called")

#     if req.doc_id not in DOCS_TO_COLLECTION:
#         raise HTTPException(404, "doc_id not found")

#     info = DOCS_TO_COLLECTION[req.doc_id]
#     index = faiss.read_index(os.path.join(info["path"], "index.faiss"))

#     # Embed question and search chunks
#     query_vec = embed_model.encode([req.question], convert_to_numpy=True)
#     D, I = index.search(query_vec, k=req.top_k)
#     retrieved_chunks = [info["texts"][i] for i in I[0]]

#     # Prepare prompt – NO fancy formatting
#     context = "\n\n".join(retrieved_chunks)
#     prompt = f"""
# Answer the question based strictly on the context.

# CONTEXT:
# {context}

# QUESTION:
# {req.question}

# If answer is not found say: "I don't have enough information."
# """

#     try:
#         # FORCE model to generate only once
#         response = hf_pipeline(
#             prompt,
#             max_new_tokens=256,
#             do_sample=False,       # ← prevents random expansion
#             num_beams=1,           # ← prevents variations
#             repetition_penalty=1.2 # ← prevents duplicate text
#         )

#         answer = response[0]["generated_text"].strip()

#         # Remove duplicated repeated answer patterns
#         # If the answer appears twice, cut it in half cleanly
#         half = len(answer) // 2
#         if answer[:half] == answer[half:]:
#             answer = answer[:half].strip()

#     except Exception as e:
#         print("ERROR:", e)
#         answer = "⚠️ Could not generate answer, but here is related text:\n\n" + context

#     return {"answer": answer}




# working with 2 chunks
# @app.post("/chat")
# async def chat(req: ChatRequest):
#     print("chat called")

#     if req.doc_id not in DOCS_TO_COLLECTION:
#         raise HTTPException(404, "doc_id not found")

#     info = DOCS_TO_COLLECTION[req.doc_id]
#     index = faiss.read_index(os.path.join(info["path"], "index.faiss"))

#     # Embed question & search chunks
#     query_vec = embed_model.encode([req.question], convert_to_numpy=True)
#     D, I = index.search(query_vec, k=5)

#     # Retrieve & deduplicate chunks BEFORE prompting
#     retrieved_chunks = [info["texts"][i] for i in I[0]]
#     seen = set()
#     unique_chunks = []
#     for chunk in retrieved_chunks:
#         c = chunk.strip()
#         if c not in seen:
#             unique_chunks.append(c)
#             seen.add(c)

#     # Use only the top 1–2 distinct chunks
#     context = "\n\n".join(unique_chunks[:2])

#     # Better anti-repeat prompt
#     prompt = f"""
# You are a legal document assistant.
# Answer ONLY using the context below. Do NOT repeat any sentence.

# CONTEXT:
# {context}

# QUESTION:
# {req.question}

# ANSWER:
# """
#     try:
#         response = hf_pipeline(
#             prompt,
#             max_new_tokens=200,
#             do_sample=False,
#             repetition_penalty=1.4,
#             num_beams=1,
#         )
#         answer = response[0]["generated_text"].strip()

#     except Exception as e:
#         print("ERROR:", e)
#         answer = "⚠️ Could not generate answer.\n\nRelevant text:\n" + context[:500]

#     return {"answer": answer}







# may working with 5 chunks and improved de-duplication gives something 

# @app.post("/chat")
# async def chat(req: ChatRequest):
#     print("chat called")

#     if req.doc_id not in DOCS_TO_COLLECTION:
#         raise HTTPException(404, "doc_id not found")

#     info = DOCS_TO_COLLECTION[req.doc_id]
#     index = faiss.read_index(os.path.join(info["path"], "index.faiss"))

#     # Embed query & retrieve top-k chunks
#     query_vec = embed_model.encode([req.question], convert_to_numpy=True)
#     D, I = index.search(query_vec, k=5)

#     # Retrieve & deduplicate chunks
#     retrieved_chunks = [info["texts"][i] for i in I[0]]

#     seen = set()
#     unique_chunks = []
#     for chunk in retrieved_chunks:
#         c = chunk.strip()
#         if c not in seen:
#             unique_chunks.append(c)
#             seen.add(c)

#     # ✅ Use up to top 5 unique chunks for good coverage
#     raw_context = "\n\n".join(unique_chunks[:5])

#     # ✅ Remove repeated sentences inside the context
#     import re
#     sentences = re.split(r'(?<=[.!?])\s+', raw_context)
#     seen_sents = set()
#     unique_sents = []
#     for s in sentences:
#         sc = s.strip()
#         if sc and sc not in seen_sents:
#             unique_sents.append(sc)
#             seen_sents.add(sc)

#     context = " ".join(unique_sents)

#     # ✅ Prompt that ensures full detail, no repetition
#     prompt = f"""
# You are a legal document analysis assistant.

# Using the context, answer the question thoroughly and clearly.
# Do NOT repeat any sentence or idea. If context repeats, state it only once.
# Cover all relevant points. Use bullet points for readability.

# CONTEXT:
# {context}

# QUESTION:
# {req.question}

# ANSWER:
# """

#     try:
#         response = hf_pipeline(
#             prompt,
#             max_new_tokens=300,
#             do_sample=False,
#             repetition_penalty=1.4,
#             num_beams=1,
#         )
#         answer = response[0]["generated_text"].strip()

#     except Exception as e:
#         print("ERROR:", e)
#         answer = "⚠️ Could not generate answer.\n\nRelevant text:\n" + context[:500]

#     return {"answer": answer}



# working just fibe without sweetly explaining
# @app.post("/chat")
# async def chat(req: ChatRequest):
#     print("chat called")

#     if req.doc_id not in DOCS_TO_COLLECTION:
#         raise HTTPException(404, "doc_id not found")

#     info = DOCS_TO_COLLECTION[req.doc_id]
#     index = faiss.read_index(os.path.join(info["path"], "index.faiss"))

#     # Embed query & retrieve top-k chunks
#     query_vec = embed_model.encode([req.question], convert_to_numpy=True)
#     D, I = index.search(query_vec, k=12)

#     # Retrieve & deduplicate chunks
#     retrieved_chunks = [info["texts"][i] for i in I[0]]

#     seen = set()
#     unique_chunks = []
#     for chunk in retrieved_chunks:
#         c = chunk.strip()
#         if c not in seen:
#             unique_chunks.append(c)
#             seen.add(c)

#     # Build initial context (top 5 chunks)
#     raw_context = "\n\n".join(unique_chunks[:5])

#     # Sentence-level deduplication
#     import re
#     sentences = re.split(r'(?<=[.!?])\s+', raw_context)
#     seen_sents = set()
#     unique_sents = []
#     for s in sentences:
#         sc = s.strip()
#         if sc and sc not in seen_sents:
#             unique_sents.append(sc)
#             seen_sents.add(sc)

#     # ✅ Keep line breaks (not one big paragraph)
#     context = "\n".join(unique_sents)

#     # ✅ Force structured bullet-point output
#     prompt = f"""
# You are a legal document assistant.

# Your job is to explain the contract in **simple, everyday language** that anyone can understand.
# Avoid legal jargon. Do NOT repeat sentences. Do NOT mix sections.

# **Format your answer like this:**

# **Section <number>: <Short Meaningful Title>**
# - Explain the points simply and clearly.
# - Use easy words.
# - Make it sound like you are explaining to a friend.
# - Keep each bullet short and to the point.

# If salary, benefits, responsibilities, or rules are present in the context,
# make sure to explain them clearly.

# CONTEXT:
# {context}

# QUESTION:
# {req.question}

# ANSWER (simple and clear):
# """
    


#     try:
#         response = hf_pipeline(
#             prompt,
#             max_new_tokens=300,
#             do_sample=False,
#             repetition_penalty=1.4,
#             num_beams=1,
#         )
#         answer = response[0]["generated_text"].strip()

#     except Exception as e:
#         print("ERROR:", e)
#         answer = "⚠️ Could not generate answer.\n\nRelevant text:\n" + context[:500]

#     return {"answer": answer}





# # very small resp
# @app.post("/chat")
# async def chat(req: ChatRequest):
#     print("chat called")

#     if req.doc_id not in DOCS_TO_COLLECTION:
#         raise HTTPException(404, "doc_id not found")

#     info = DOCS_TO_COLLECTION[req.doc_id]
#     index = faiss.read_index(os.path.join(info["path"], "index.faiss"))

#     # Retrieve more chunks so we don't miss salary details
#     query_vec = embed_model.encode([req.question], convert_to_numpy=True)
#     D, I = index.search(query_vec, k=12)

#     # Sort retrieved chunks in original PDF order
#     retrieved = sorted([(i, info["texts"][i]) for i in I[0]], key=lambda x: x[0])

#     # Merge & dedupe text
#     seen = set()
#     chunks = []
#     for idx, chunk in retrieved:
#         text = chunk.strip()
#         if text not in seen:
#             chunks.append(text)
#             seen.add(text)

#     raw_context = " ".join(chunks[:6])

#     # ✅ Step 1: Extract only key points (no summarization yet)
#     extract_prompt = f"""
# Extract only the important statements relevant to the question.
# Do NOT rewrite yet. Just select the useful lines.

# CONTEXT:
# {raw_context}

# QUESTION:
# {req.question}

# SELECTED POINTS:
# """

#     extracted = hf_pipeline(extract_prompt, max_new_tokens=200)[0]["generated_text"]

#     # ✅ Step 2: Now rewrite in simple language (this input is short → no truncation)
#     simplify_prompt = f"""
# Rewrite the following in **very simple everyday language**.
# Do not copy original text. Use friendly tone. Use bullet points.

# POINTS:
# {extracted}

# EXPLANATION:
# """

#     simplified = hf_pipeline(simplify_prompt, max_new_tokens=200)[0]["generated_text"]

#     return {"answer": simplified.strip()}




@app.post("/chat")
async def chat(req: ChatRequest):
    print("chat called")

    if req.doc_id not in DOCS_TO_COLLECTION:
        raise HTTPException(404, "doc_id not found")

    info = DOCS_TO_COLLECTION[req.doc_id]
    index = faiss.read_index(os.path.join(info["path"], "index.faiss"))

    # ----- FIXED RETRIEVAL WITH NEIGHBOR EXPANSION -----
    query_vec = embed_model.encode([req.question], convert_to_numpy=True)
    D, I = index.search(query_vec, k=6)

    expanded_indexes = set()
    for idx in I[0]:
        expanded_indexes.add(idx)
        if idx - 1 >= 0: expanded_indexes.add(idx - 1)
        if idx + 1 < len(info["texts"]): expanded_indexes.add(idx + 1)
        if idx - 2 >= 0: expanded_indexes.add(idx - 2)
        if idx + 2 < len(info["texts"]): expanded_indexes.add(idx + 2)

    retrieved = sorted([(i, info["texts"][i]) for i in expanded_indexes], key=lambda x: x[0])

    print("\n\n================ RETRIEVED CHUNKS (DEBUG) ================\n")
    for idx, chunk in retrieved:
        print(f"---- CHUNK {idx} ----")
        print(chunk[:600])
        print("\n")

    # Deduplicate
    seen = set()
    chunks = []
    for idx, chunk in retrieved:
        text = chunk.strip()
        if text not in seen:
            chunks.append(text)
            seen.add(text)

    # ✅ STEP 1: BREAK INTO SMALL PIECES (so FLAN-T5 won't truncate)
    import textwrap
    CHUNK_SIZE = 200
    small_chunks = []
    for chunk in chunks[:10]:
        parts = textwrap.wrap(chunk, CHUNK_SIZE)
        small_chunks.extend(parts)

    # ✅ STEP 2: Summarize each piece separately
    partial_summaries = []
    for part in small_chunks:
        ps = hf_pipeline(f"Summarize this clearly:\n\n{part}", max_new_tokens=120)[0]["generated_text"]
        partial_summaries.append(ps)

    combined = " ".join(partial_summaries)

    # ✅ STEP 3: Rewrite final output in simple friendly language
    final_prompt = f"""
Rewrite this in **simple everyday language**.
Speak like you're explaining to a friend.
Keep all details.
Use bullet points.

TEXT:
{combined}

ANSWER:
"""

    final_answer = hf_pipeline(final_prompt, max_new_tokens=300)[0]["generated_text"].strip()

    return {"answer": final_answer}
