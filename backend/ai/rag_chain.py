from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
import os

from .vector_store import get_retriever


def get_llm():
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        raise RuntimeError("GROQ_API_KEY is not configured. Add it before asking RAG questions.")

    return ChatGroq(
        model="llama-3.1-8b-instant",
        temperature=0,
        api_key=api_key
    )


# -------------------------
# Prompt
# -------------------------
prompt = ChatPromptTemplate.from_template(
    """You are a helpful assistant.
Use ONLY the following context to answer the question.
If the answer is not in the context, say "I don't know."

Context:
{context}

Question:
{question}
"""
)


# -------------------------
# RAG Execution
# -------------------------
def run_rag(question: str) -> str:
    llm = get_llm()
    retriever = get_retriever()

    docs = retriever.invoke(question)

    if not docs:
        return "I don't know."

    context = "\n\n".join(doc.page_content for doc in docs)

    chain = prompt | llm | StrOutputParser()

    return chain.invoke({
        "context": context,
        "question": question
    })
