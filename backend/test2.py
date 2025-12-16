import google.generativeai as genai

genai.configure(api_key="AIzaSyBoZhyABOiO4j-tQke3SA_vsBv5th4kPcE")

for model in genai.list_models():
    # Print model name and what generation methods it supports
    print(model.name, model.supported_generation_methods)
