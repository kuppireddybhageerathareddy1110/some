from fastapi import FastAPI
from pydantic import BaseModel
from graph import graph
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

class Question(BaseModel):
    question: str

@app.post("/ask")
def ask(q: Question):
    return graph.invoke({"question": q.question})
