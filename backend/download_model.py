# from transformers import AutoTokenizer, AutoModelForSeq2SeqLM

# model_name = "google/long-t5-tglobal-base"

# # Download model and tokenizer
# model = AutoModelForSeq2SeqLM.from_pretrained(model_name)
# tokenizer = AutoTokenizer.from_pretrained(model_name)

# # Save locally
# model.save_pretrained("./models/flan-t5-base")
# tokenizer.save_pretrained("./models/flan-t5-base")

# print("Model downloaded and saved to ./models/flan-t5-base")



from transformers import AutoTokenizer, AutoModelForSeq2SeqLM, pipeline

MODEL_NAME = "google/long-t5-tglobal-base"
tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
model = AutoModelForSeq2SeqLM.from_pretrained(MODEL_NAME)
hf_pipeline = pipeline("text2text-generation", model=model, tokenizer=tokenizer)
