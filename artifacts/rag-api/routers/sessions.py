import uuid
from datetime import datetime, timezone
from typing import List

import aiosqlite
from fastapi import APIRouter, HTTPException

from database import DB_PATH
from models import Session, SessionInput

router = APIRouter(prefix="/sessions", tags=["sessions"])


def _row_to_session(row: aiosqlite.Row, message_count: int = 0) -> Session:
    return Session(
        id=row["id"],
        title=row["title"],
        createdAt=datetime.fromisoformat(row["created_at"]),
        updatedAt=datetime.fromisoformat(row["updated_at"]),
        messageCount=message_count,
    )


@router.get("", response_model=List[Session])
async def list_sessions():
    async with aiosqlite.connect(DB_PATH) as db:
        db.row_factory = aiosqlite.Row
        async with db.execute(
            """
            SELECT s.*, COUNT(m.id) as message_count
            FROM sessions s
            LEFT JOIN messages m ON m.session_id = s.id
            GROUP BY s.id
            ORDER BY s.updated_at DESC
            """
        ) as cursor:
            rows = await cursor.fetchall()
    return [
        Session(
            id=row["id"],
            title=row["title"],
            createdAt=datetime.fromisoformat(row["created_at"]),
            updatedAt=datetime.fromisoformat(row["updated_at"]),
            messageCount=row["message_count"],
        )
        for row in rows
    ]


@router.post("", response_model=Session, status_code=201)
async def create_session(body: SessionInput):
    session_id = str(uuid.uuid4())
    now = datetime.now(timezone.utc).isoformat()
    title = (body.title or "New Chat").strip() or "New Chat"
    async with aiosqlite.connect(DB_PATH) as db:
        await db.execute(
            "INSERT INTO sessions (id, title, created_at, updated_at) VALUES (?, ?, ?, ?)",
            (session_id, title, now, now),
        )
        await db.commit()
    return Session(
        id=session_id,
        title=title,
        createdAt=datetime.fromisoformat(now),
        updatedAt=datetime.fromisoformat(now),
        messageCount=0,
    )


@router.patch("/{session_id}", response_model=Session)
async def update_session(session_id: str, body: SessionInput):
    now = datetime.now(timezone.utc).isoformat()
    async with aiosqlite.connect(DB_PATH) as db:
        db.row_factory = aiosqlite.Row
        async with db.execute(
            "SELECT * FROM sessions WHERE id = ?", (session_id,)
        ) as cursor:
            row = await cursor.fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Session not found")
        title = (body.title or row["title"]).strip() or row["title"]
        await db.execute(
            "UPDATE sessions SET title = ?, updated_at = ? WHERE id = ?",
            (title, now, session_id),
        )
        await db.commit()
        async with db.execute(
            "SELECT COUNT(*) as cnt FROM messages WHERE session_id = ?",
            (session_id,),
        ) as cursor:
            count_row = await cursor.fetchone()
    return Session(
        id=session_id,
        title=title,
        createdAt=datetime.fromisoformat(row["created_at"]),
        updatedAt=datetime.fromisoformat(now),
        messageCount=count_row["cnt"] if count_row else 0,
    )


@router.delete("/{session_id}", status_code=204)
async def delete_session(session_id: str):
    async with aiosqlite.connect(DB_PATH) as db:
        db.row_factory = aiosqlite.Row
        async with db.execute(
            "SELECT id FROM sessions WHERE id = ?", (session_id,)
        ) as cursor:
            row = await cursor.fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Session not found")
        await db.execute("PRAGMA foreign_keys = ON")
        await db.execute("DELETE FROM sessions WHERE id = ?", (session_id,))
        await db.commit()
