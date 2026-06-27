import uuid
import json
import logging
from datetime import datetime, timezone
from typing import List

import aiosqlite
from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse

from database import DB_PATH
from models import Message, MessageInput, Source
from services.rag_service import rag_stream
from services.vector_store import get_vector_store

router = APIRouter(tags=["messages"])
logger = logging.getLogger(__name__)


def _row_to_message(row: aiosqlite.Row) -> Message:
    sources = None
    if row["sources_json"]:
        try:
            raw = json.loads(row["sources_json"])
            sources = [Source(**s) for s in raw]
        except Exception:
            sources = None
    return Message(
        id=row["id"],
        sessionId=row["session_id"],
        role=row["role"],
        content=row["content"],
        sources=sources,
        createdAt=datetime.fromisoformat(row["created_at"]),
    )


@router.get("/sessions/{session_id}/messages", response_model=List[Message])
async def list_messages(session_id: str):
    async with aiosqlite.connect(DB_PATH) as db:
        db.row_factory = aiosqlite.Row
        async with db.execute(
            "SELECT id FROM sessions WHERE id = ?", (session_id,)
        ) as cursor:
            if not await cursor.fetchone():
                raise HTTPException(status_code=404, detail="Session not found")
        async with db.execute(
            "SELECT * FROM messages WHERE session_id = ? ORDER BY created_at ASC",
            (session_id,),
        ) as cursor:
            rows = await cursor.fetchall()
    return [_row_to_message(r) for r in rows]


@router.post("/sessions/{session_id}/messages")
async def send_message(session_id: str, body: MessageInput):
    async with aiosqlite.connect(DB_PATH) as db:
        db.row_factory = aiosqlite.Row
        async with db.execute(
            "SELECT id FROM sessions WHERE id = ?", (session_id,)
        ) as cursor:
            if not await cursor.fetchone():
                raise HTTPException(status_code=404, detail="Session not found")

    # Save user message
    user_msg_id = str(uuid.uuid4())
    now = datetime.now(timezone.utc).isoformat()
    async with aiosqlite.connect(DB_PATH) as db:
        await db.execute(
            "INSERT INTO messages (id, session_id, role, content, sources_json, created_at) VALUES (?, ?, ?, ?, ?, ?)",
            (user_msg_id, session_id, "user", body.content, None, now),
        )
        # Load chat history for context
        async with db.execute(
            "SELECT role, content FROM messages WHERE session_id = ? ORDER BY created_at ASC",
            (session_id,),
        ) as cursor:
            history_rows = await cursor.fetchall()
        await db.commit()

    chat_history = [
        {"role": r[0], "content": r[1]} for r in history_rows
    ]

    vector_store = get_vector_store()

    async def event_generator():
        full_response = ""
        sources = []
        assistant_msg_id = str(uuid.uuid4())
        assistant_now = datetime.now(timezone.utc).isoformat()

        try:
            async for event in rag_stream(body.content, chat_history, vector_store):
                if event["type"] == "token":
                    full_response += event["content"]
                    yield f"data: {json.dumps({'content': event['content']})}\n\n"
                elif event["type"] == "tool_start":
                    yield f"data: {json.dumps({'tool_start': event['name'], 'arguments': event['arguments']})}\n\n"
                elif event["type"] == "tool_end":
                    yield f"data: {json.dumps({'tool_end': event['name'], 'result': event['result']})}\n\n"
                elif event["type"] == "done":
                    full_response = event.get("full_response", full_response)
                    sources = event.get("sources", [])
                    yield f"data: {json.dumps({'done': True, 'sources': sources})}\n\n"
                elif event["type"] == "error":
                    full_response = event.get("content", "An error occurred.")
                    yield f"data: {json.dumps({'content': full_response})}\n\n"
                    yield f"data: {json.dumps({'done': True, 'sources': []})}\n\n"
        except Exception as e:
            logger.error(f"Streaming error: {e}")
            full_response = "I encountered an error processing your request."
            yield f"data: {json.dumps({'content': full_response})}\n\n"
            yield f"data: {json.dumps({'done': True, 'sources': []})}\n\n"

        # Persist assistant message and update session timestamp
        try:
            sources_json = json.dumps(sources) if sources else None
            ts = datetime.now(timezone.utc).isoformat()
            async with aiosqlite.connect(DB_PATH) as db:
                await db.execute(
                    "INSERT INTO messages (id, session_id, role, content, sources_json, created_at) VALUES (?, ?, ?, ?, ?, ?)",
                    (assistant_msg_id, session_id, "assistant", full_response, sources_json, ts),
                )
                await db.execute(
                    "UPDATE sessions SET updated_at = ? WHERE id = ?",
                    (ts, session_id),
                )
                await db.commit()
        except Exception as e:
            logger.error(f"Error saving assistant message: {e}")

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )
