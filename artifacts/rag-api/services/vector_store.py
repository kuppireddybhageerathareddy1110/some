import json
import logging
import math
import os
import re
from collections import Counter
from pathlib import Path
from typing import Any, Dict, List

logger = logging.getLogger(__name__)

BASE_DATA_DIR = Path(os.environ.get("RAG_DATA_DIR", Path(__file__).parent.parent / "data"))
CHROMA_DIR = BASE_DATA_DIR / "chroma"
FALLBACK_INDEX_PATH = BASE_DATA_DIR / "fallback-vector-index.json"


def _tokens(text: str) -> Counter:
    words = re.findall(r"[a-zA-Z0-9_]+", text.lower())
    return Counter(words)


def _cosine(a: Counter, b: Counter) -> float:
    if not a or not b:
        return 0.0
    common = set(a) & set(b)
    numerator = sum(a[word] * b[word] for word in common)
    a_norm = math.sqrt(sum(value * value for value in a.values()))
    b_norm = math.sqrt(sum(value * value for value in b.values()))
    if not a_norm or not b_norm:
        return 0.0
    return numerator / (a_norm * b_norm)


class FallbackVectorBackend:
    """Small persistent lexical index for environments without ChromaDB."""

    def __init__(self):
        BASE_DATA_DIR.mkdir(parents=True, exist_ok=True)
        self.records = self._load()

    def _load(self) -> List[Dict[str, Any]]:
        if not FALLBACK_INDEX_PATH.exists():
            return []
        try:
            return json.loads(FALLBACK_INDEX_PATH.read_text(encoding="utf-8"))
        except Exception as exc:
            logger.warning("Could not read fallback vector index: %s", exc)
            return []

    def _save(self) -> None:
        FALLBACK_INDEX_PATH.write_text(
            json.dumps(self.records, ensure_ascii=True, indent=2),
            encoding="utf-8",
        )

    def add_chunks(
        self,
        chunks: List[Dict[str, Any]],
        document_id: str,
        document_name: str,
    ) -> None:
        self.records = [
            record for record in self.records if record["document_id"] != document_id
        ]
        for i, chunk in enumerate(chunks):
            self.records.append(
                {
                    "id": f"{document_id}_chunk_{i}",
                    "content": chunk["content"],
                    "document_id": document_id,
                    "document_name": document_name,
                    "page_number": chunk.get("page_number", 0),
                }
            )
        self._save()

    def search(self, query: str, n_results: int = 5) -> List[Dict[str, Any]]:
        query_vector = _tokens(query)
        scored = []
        for record in self.records:
            score = _cosine(query_vector, _tokens(record["content"]))
            if score > 0:
                scored.append((score, record))
        scored.sort(key=lambda item: item[0], reverse=True)
        return [record for _, record in scored[:n_results]]

    def delete_document(self, document_id: str) -> None:
        before = len(self.records)
        self.records = [
            record for record in self.records if record["document_id"] != document_id
        ]
        if len(self.records) != before:
            self._save()


class ChromaVectorBackend:
    def __init__(self):
        import chromadb
        from chromadb.utils.embedding_functions import DefaultEmbeddingFunction

        CHROMA_DIR.mkdir(parents=True, exist_ok=True)
        self.client = chromadb.PersistentClient(path=str(CHROMA_DIR))
        self.embedding_fn = DefaultEmbeddingFunction()
        self.collection = self.client.get_or_create_collection(
            name="rag_documents",
            embedding_function=self.embedding_fn,
        )

    def add_chunks(
        self,
        chunks: List[Dict[str, Any]],
        document_id: str,
        document_name: str,
    ) -> None:
        if not chunks:
            return
        ids = [f"{document_id}_chunk_{i}" for i in range(len(chunks))]
        documents = [chunk["content"] for chunk in chunks]
        metadatas = [
            {
                "document_id": document_id,
                "document_name": document_name,
                "page_number": chunk.get("page_number", 0),
            }
            for chunk in chunks
        ]
        for i in range(0, len(ids), 100):
            self.collection.add(
                ids=ids[i : i + 100],
                documents=documents[i : i + 100],
                metadatas=metadatas[i : i + 100],
            )

    def search(self, query: str, n_results: int = 5) -> List[Dict[str, Any]]:
        count = self.collection.count()
        if count == 0:
            return []
        results = self.collection.query(
            query_texts=[query],
            n_results=min(n_results, count),
        )
        docs = []
        if results["documents"] and results["documents"][0]:
            for doc, metadata in zip(results["documents"][0], results["metadatas"][0]):
                docs.append(
                    {
                        "content": doc,
                        "document_id": metadata.get("document_id", ""),
                        "document_name": metadata.get("document_name", ""),
                        "page_number": metadata.get("page_number"),
                    }
                )
        return docs

    def delete_document(self, document_id: str) -> None:
        results = self.collection.get(where={"document_id": document_id})
        if results["ids"]:
            self.collection.delete(ids=results["ids"])


class VectorStore:
    def __init__(self):
        backend = os.environ.get("VECTOR_BACKEND", "auto").lower()
        if backend == "fallback":
            self.backend = FallbackVectorBackend()
            logger.info("Using fallback lexical vector backend")
            return

        try:
            self.backend = ChromaVectorBackend()
            logger.info("Using ChromaDB vector backend")
        except Exception as exc:
            if backend == "chroma":
                raise
            logger.warning("ChromaDB unavailable, using fallback vector backend: %s", exc)
            self.backend = FallbackVectorBackend()

    def add_chunks(
        self,
        chunks: List[Dict[str, Any]],
        document_id: str,
        document_name: str,
    ) -> None:
        self.backend.add_chunks(chunks, document_id, document_name)
        logger.info("Added %s chunks for document %s", len(chunks), document_id)

    def search(self, query: str, n_results: int = 5) -> List[Dict[str, Any]]:
        try:
            return self.backend.search(query, n_results)
        except Exception as exc:
            logger.error("Vector search error: %s", exc)
            return []

    def delete_document(self, document_id: str) -> None:
        try:
            self.backend.delete_document(document_id)
        except Exception as exc:
            logger.error("Error deleting document chunks: %s", exc)


_vector_store: VectorStore | None = None


def get_vector_store() -> VectorStore:
    global _vector_store
    if _vector_store is None:
        _vector_store = VectorStore()
    return _vector_store
