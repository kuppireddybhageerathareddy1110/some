import os
from langchain_community.vectorstores import FAISS
from .embeddings import get_embeddings

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VECTOR_DB_PATH = os.path.join(BASE_DIR, "vector_db")

_vector_db = None


def build_vector_store(documents):
    """
    Build and persist FAISS vector DB
    """
    global _vector_db

    _vector_db = FAISS.from_documents(documents, get_embeddings())

    # Persist to disk
    os.makedirs(VECTOR_DB_PATH, exist_ok=True)
    _vector_db.save_local(VECTOR_DB_PATH)


def get_retriever():
    """
    Load FAISS DB if not already loaded
    """
    global _vector_db

    if _vector_db is None:
        if not os.path.exists(VECTOR_DB_PATH):
            raise ValueError("Vector DB not initialized. Upload a PDF first.")

        _vector_db = FAISS.load_local(
            VECTOR_DB_PATH,
            get_embeddings(),
            allow_dangerous_deserialization=True
        )

    return _vector_db.as_retriever()
