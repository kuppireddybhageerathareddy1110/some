"""
RAG Chatbot FastAPI Backend

LangChain + LangGraph RAG pipeline:
- ChromaDB vector store with sentence-transformers embeddings (local, no API key)
- OpenAI LLM via Replit AI Integrations proxy
- LangGraph for retrieval state management
- SSE streaming for real-time responses
"""

import logging
import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import init_db
from routers import sessions, messages, documents, stats

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(name)s: %(message)s",
)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Initializing database...")
    await init_db()
    logger.info("Database ready")
    # Pre-load vector store (downloads embedding model on first run)
    try:
        from services.vector_store import get_vector_store
        get_vector_store()
        logger.info("Vector store ready")
    except Exception as e:
        logger.warning(f"Vector store init warning: {e}")
    yield
    logger.info("Shutting down")


app = FastAPI(
    title="RAG Chatbot API",
    description="LangChain + LangGraph Retrieval-Augmented Generation chatbot",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount all routers under /api
app.include_router(sessions.router, prefix="/api")
app.include_router(messages.router, prefix="/api")
app.include_router(documents.router, prefix="/api")
app.include_router(stats.router, prefix="/api")


@app.get("/api/healthz")
async def healthz():
    return {"status": "ok"}


# Serve built frontend static files in production if static dir exists
static_dir = os.path.join(os.path.dirname(__file__), "static")
if os.path.exists(static_dir):
    from fastapi.staticfiles import StaticFiles
    app.mount("/", StaticFiles(directory=static_dir, html=True), name="static")


if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8080))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
