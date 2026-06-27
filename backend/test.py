from groq import Groq
from dotenv import load_dotenv
import os

load_dotenv()

print("Loaded key:", os.getenv("GROQ_API_KEY"))

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

chat = client.chat.completions.create(
    messages=[{"role": "user", "content": "hello"}],
    model="llama-3.1-8b-instant"
)

print(chat.choices[0].message.content)