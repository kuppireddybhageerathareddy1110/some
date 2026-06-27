import uuid
import logging
from datetime import datetime, timezone
from typing import List
from pathlib import Path

import aiosqlite
from fastapi import APIRouter, HTTPException, UploadFile, File, BackgroundTasks

from database import DB_PATH
from models import Document
from services.vector_store import get_vector_store
from services.document_processor import process_document

router = APIRouter(prefix="/documents", tags=["documents"])
logger = logging.getLogger(__name__)

MAX_FILE_SIZE = 20 * 1024 * 1024  # 20 MB
ALLOWED_TYPES = {
    "application/pdf",
    "text/plain",
    "text/markdown",
    "text/x-markdown",
    "text/csv",
    "application/octet-stream",
}


def _row_to_document(row: aiosqlite.Row) -> Document:
    return Document(
        id=row["id"],
        filename=row["filename"],
        fileType=row["file_type"],
        status=row["status"],
        chunkCount=row["chunk_count"],
        uploadedAt=datetime.fromisoformat(row["uploaded_at"]),
    )


async def _process_and_index(
    document_id: str,
    filename: str,
    content: bytes,
) -> None:
    """Background task: process document and add to vector store."""
    try:
        chunks = process_document(filename, content)
        vector_store = get_vector_store()
        vector_store.add_chunks(chunks, document_id, filename)
        # Update status and chunk count
        async with aiosqlite.connect(DB_PATH) as db:
            await db.execute(
                "UPDATE documents SET status = 'ready', chunk_count = ? WHERE id = ?",
                (len(chunks), document_id),
            )
            await db.commit()
        logger.info(f"Document {document_id} indexed with {len(chunks)} chunks")
    except Exception as e:
        logger.error(f"Error processing document {document_id}: {e}")
        async with aiosqlite.connect(DB_PATH) as db:
            await db.execute(
                "UPDATE documents SET status = 'error' WHERE id = ?",
                (document_id,),
            )
            await db.commit()


@router.get("", response_model=List[Document])
async def list_documents():
    async with aiosqlite.connect(DB_PATH) as db:
        db.row_factory = aiosqlite.Row
        async with db.execute(
            "SELECT * FROM documents ORDER BY uploaded_at DESC"
        ) as cursor:
            rows = await cursor.fetchall()
    return [_row_to_document(r) for r in rows]


@router.post("", response_model=Document, status_code=201)
async def upload_document(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
):
    content = await file.read()
    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(status_code=413, detail="File too large (max 20 MB)")
    if len(content) == 0:
        raise HTTPException(status_code=400, detail="Empty file")

    doc_id = str(uuid.uuid4())
    now = datetime.now(timezone.utc).isoformat()
    filename = file.filename or "upload"
    file_type = file.content_type or "application/octet-stream"

    async with aiosqlite.connect(DB_PATH) as db:
        await db.execute(
            "INSERT INTO documents (id, filename, file_type, status, chunk_count, uploaded_at) VALUES (?, ?, ?, 'processing', NULL, ?)",
            (doc_id, filename, file_type, now),
        )
        await db.commit()

    background_tasks.add_task(_process_and_index, doc_id, filename, content)

    return Document(
        id=doc_id,
        filename=filename,
        fileType=file_type,
        status="processing",
        chunkCount=None,
        uploadedAt=datetime.fromisoformat(now),
    )


@router.delete("/{document_id}", status_code=204)
async def delete_document(document_id: str):
    async with aiosqlite.connect(DB_PATH) as db:
        db.row_factory = aiosqlite.Row
        async with db.execute(
            "SELECT id FROM documents WHERE id = ?", (document_id,)
        ) as cursor:
            row = await cursor.fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Document not found")
        await db.execute("DELETE FROM documents WHERE id = ?", (document_id,))
        await db.commit()

    try:
        vector_store = get_vector_store()
        vector_store.delete_document(document_id)
    except Exception as e:
        logger.error(f"Error deleting document chunks: {e}")
