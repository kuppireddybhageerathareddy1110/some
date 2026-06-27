import aiosqlite
from fastapi import APIRouter

from database import DB_PATH
from models import Stats

router = APIRouter(prefix="/stats", tags=["stats"])


@router.get("", response_model=Stats)
async def get_stats():
    async with aiosqlite.connect(DB_PATH) as db:
        db.row_factory = aiosqlite.Row
        async with db.execute("SELECT COUNT(*) as cnt FROM documents") as cursor:
            total_docs = (await cursor.fetchone())["cnt"]
        async with db.execute(
            "SELECT COUNT(*) as cnt FROM documents WHERE status = 'ready'"
        ) as cursor:
            docs_ready = (await cursor.fetchone())["cnt"]
        async with db.execute("SELECT COUNT(*) as cnt FROM sessions") as cursor:
            total_sessions = (await cursor.fetchone())["cnt"]
        async with db.execute("SELECT COUNT(*) as cnt FROM messages") as cursor:
            total_messages = (await cursor.fetchone())["cnt"]

    return Stats(
        totalDocuments=total_docs,
        totalSessions=total_sessions,
        totalMessages=total_messages,
        documentsReady=docs_ready,
    )
