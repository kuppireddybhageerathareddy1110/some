import requests
import os

API_KEY = os.getenv("LLM_API_KEY")  # or paste directly
MODEL = "models/gemini-2.0-flash"

url = f"https://generativelanguage.googleapis.com/v1/{MODEL}:generateContent?key={API_KEY}"

payload = {
    "contents": [
        {
            "parts": [
                {"text": "Say hello in one sentence."}
            ]
        }
    ]
}

res = requests.post(url, json=payload)
print(res.status_code)
print(res.text)
