from langgraph.graph import StateGraph
from typing import TypedDict
from retriever import get_retriever
from chains import answer_chain, explain_chain, verify_chain

retriever = get_retriever()

class TutorState(TypedDict):
    question: str
    context: str
    answer: str
    explanation: str
    verification: str
    confidence: float

def retrieve_node(state):
    docs = retriever.get_relevant_documents(state["question"])
    context = " ".join(d.page_content for d in docs)
    return {"context": context}

def answer_node(state):
    response = answer_chain.invoke({
        "context": state["context"],
        "question": state["question"]
    })
    return {"answer": response.content}

def explain_node(state):
    response = explain_chain.invoke({
        "answer": state["answer"]
    })
    return {"explanation": response.content}

def verify_node(state):
    response = verify_chain.invoke({
        "answer": state["answer"],
        "context": state["context"]
    })
    return {"verification": response.content}

def confidence_node(state):
    overlap = len(set(state["answer"].split()) & set(state["context"].split()))
    return {"confidence": round(min(0.95, overlap / 10), 2)}

builder = StateGraph(TutorState)

builder.add_node("retrieve", retrieve_node)
builder.add_node("answer", answer_node)
builder.add_node("explain", explain_node)
builder.add_node("verify", verify_node)
builder.add_node("confidence", confidence_node)

builder.set_entry_point("retrieve")
builder.add_edge("retrieve", "answer")
builder.add_edge("answer", "explain")
builder.add_edge("explain", "verify")
builder.add_edge("verify", "confidence")

graph = builder.compile()
