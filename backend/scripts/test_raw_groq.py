import os
import traceback
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

def test_raw_groq():
    key = os.getenv("GROQ_API_KEY")
    client = Groq(api_key=key)
    print(f"Testing with key: {key[:10]}...")
    try:
        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "user", "content": "Hello"}
            ],
            temperature=1,
            max_tokens=10,
            top_p=1,
            stream=False,
            stop=None,
        )
        print(f"RAW SUCCESS: {completion.choices[0].message.content}")
    except Exception as e:
        print(f"RAW FAILURE: {e}")
        traceback.print_exc()

if __name__ == "__main__":
    test_raw_groq()
