"""
Document processing: extract text from PDFs and plain-text files,
then split into overlapping chunks for vector store ingestion.
"""

import io
import logging
from pathlib import Path
from typing import List, Dict, Any

logger = logging.getLogger(__name__)

CHUNK_SIZE = 800
CHUNK_OVERLAP = 150


def _chunk_text(text: str, chunk_size: int = CHUNK_SIZE, overlap: int = CHUNK_OVERLAP) -> List[str]:
    """Split text into overlapping chunks."""
    if not text.strip():
        return []
    chunks = []
    start = 0
    while start < len(text):
        end = start + chunk_size
        chunk = text[start:end].strip()
        if chunk:
            chunks.append(chunk)
        start += chunk_size - overlap
    return chunks


def process_pdf(content: bytes) -> List[Dict[str, Any]]:
    """Extract text from a PDF and return chunked text with page numbers."""
    try:
        from pypdf import PdfReader
        reader = PdfReader(io.BytesIO(content))
        chunks = []
        for page_num, page in enumerate(reader.pages, 1):
            text = page.extract_text() or ""
            if not text.strip():
                continue
            page_chunks = _chunk_text(text)
            for chunk in page_chunks:
                chunks.append({"content": chunk, "page_number": page_num})
        logger.info(f"Extracted {len(chunks)} chunks from PDF ({len(reader.pages)} pages)")
        return chunks
    except Exception as e:
        logger.error(f"PDF processing error: {e}")
        raise ValueError(f"Could not process PDF: {e}")


def process_text(content: bytes) -> List[Dict[str, Any]]:
    """Extract text from a plain-text file and return chunks."""
    try:
        text = content.decode("utf-8", errors="replace")
        raw_chunks = _chunk_text(text)
        chunks = [{"content": c, "page_number": None} for c in raw_chunks]
        logger.info(f"Extracted {len(chunks)} chunks from text file")
        return chunks
    except Exception as e:
        logger.error(f"Text processing error: {e}")
        raise ValueError(f"Could not process text file: {e}")


def process_document(filename: str, content: bytes) -> List[Dict[str, Any]]:
    """Dispatch to the correct processor based on file extension."""
    ext = Path(filename).suffix.lower()
    if ext == ".pdf":
        return process_pdf(content)
    elif ext in (".txt", ".md", ".rst", ".csv"):
        return process_text(content)
    else:
        # Attempt to treat unknown types as text
        return process_text(content)
