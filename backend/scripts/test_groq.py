import os
import asyncio
from dotenv import load_dotenv
from langchain_groq import ChatGroq

load_dotenv()

async def test_chat():
    key = os.getenv("GROQ_API_KEY")
    print(f"Using API Key: {key[:5]}...{key[-5:] if key else 'None'}")
    
    # Testing multiple models to see what works
    models = ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "mixtral-8x7b-32768"]
    
    for model in models:
        print(f"\n--- Testing Model: {model} ---")
        try:
            llm = ChatGroq(
                temperature=0.3, 
                model_name=model, 
                groq_api_key=key
            )
            response = llm.invoke("Hi, tell me a 5 word medical fact.")
            print(f"Response: {response.content}")
            print(f"SUCCESS with {model}")
            return # Stop if one works
        except Exception as e:
            print(f"FAILURE with {model}: {e}")

if __name__ == "__main__":
    asyncio.run(test_chat())
