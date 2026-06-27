# RAG Hub

A full-stack Retrieval-Augmented Generation (RAG) chatbot — upload documents, ask questions, get streamed AI answers with source citations. Built as a portfolio project demonstrating LangChain + LangGraph + ChromaDB + FastAPI.

## Run & Operate

- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec (run after any changes to `lib/api-spec/openapi.yaml`)
- API server runs via the `artifacts/api-server` workflow (FastAPI + uvicorn on port 8080)
- Frontend runs via the `artifacts/rag-chatbot` workflow (Vite on port 24454)
- Python packages installed at `.pythonlibs/` via uv

## Stack

### Frontend
- React + Vite, TypeScript, Tailwind CSS v4, shadcn/ui
- TanStack Query (React Query) for data fetching
- Wouter for routing
- Orval-generated hooks from OpenAPI spec (`@workspace/api-client-react`)
- SSE streaming via native `fetch` for chat messages

### Backend
- **FastAPI** (Python) — REST + SSE streaming
- **LangGraph** — retrieval state graph (retrieve → END)
- **LangChain + LangChain-OpenAI** — LLM integration
- **ChromaDB** — persistent vector store at `artifacts/rag-api/data/chroma/`
- **sentence-transformers** (`all-MiniLM-L6-v2`) — local embeddings, no API key needed
- **SQLite + aiosqlite** — sessions, messages, documents at `artifacts/rag-api/data/chatbot.db`
- **pypdf** — PDF text extraction

### AI
- LLM: OpenAI `gpt-5.1` via Replit AI Integrations proxy
- Embeddings: local `all-MiniLM-L6-v2` (downloaded on first start from HuggingFace)

## Where things live

| Path | Purpose |
|------|---------|
| `artifacts/rag-chatbot/src/pages/chat.tsx` | Main chat page with SSE streaming |
| `artifacts/rag-chatbot/src/pages/documents.tsx` | Document library with drag-and-drop upload |
| `artifacts/rag-api/main.py` | FastAPI app entrypoint |
| `artifacts/rag-api/routers/` | `sessions`, `messages`, `documents`, `stats` routers |
| `artifacts/rag-api/services/rag_service.py` | LangGraph + LLM streaming pipeline |
| `artifacts/rag-api/services/vector_store.py` | ChromaDB wrapper |
| `artifacts/rag-api/services/document_processor.py` | PDF/text chunker |
| `lib/api-spec/openapi.yaml` | Source of truth for all API contracts |
| `lib/api-client-react/src/generated/api.ts` | Generated React Query hooks |

## Architecture decisions

- **Python FastAPI replaces Node.js api-server** — the `artifacts/api-server` artifact's workflow now runs uvicorn from `artifacts/rag-api/`. The Node.js api-server package is unused.
- **LangGraph for retrieval orchestration** — a minimal graph (retrieve → END) shows LangGraph usage while keeping streaming straightforward. Generation is streamed directly from the LLM outside the graph so tokens reach the client in real-time.
- **Local embeddings** — sentence-transformers runs locally (no API key, no cost) and downloads the model on first start (~90MB). Subsequent starts use the cached model.
- **SSE not WebSockets** — the chat endpoint returns `text/event-stream`; this is simpler for RAG where each response is a single stream.
- **uv pip install** was used (not `uv add`) because Replit's `pyproject.toml` has `[tool.uv.sources]` entries that redirect `sentence-transformers` to the PyTorch CPU wheel index on Linux where it doesn't exist. `uv pip install` bypasses these source overrides.

## Product

- **Chat page** (`/`) — session sidebar, streaming chat with source citation cards, new session button, typing indicator
- **Document library** (`/documents`) — drag-and-drop file upload (PDF, TXT, MD), status badges (processing/ready/error), chunk count, delete

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- **Python packages**: Always use `uv pip install --python .pythonlibs/bin/python <packages>` — do NOT use `uv add` or `installLanguagePackages()` because `pyproject.toml` has source overrides that break ML packages like `sentence-transformers`.
- **`requires-python`** in `pyproject.toml` must be `">=3.12,<3.13"` — `>=3.12` (without upper bound) causes resolution failures for packages not yet on Python 3.13.
- **Artifact TOML paths must be absolute** for the workflow `run` command — relative paths like `cd artifacts/rag-api` fail because the workflow may not start from the workspace root.
- The embedding model downloads from HuggingFace on first start (~30s). After that it's cached at `.pythonlibs/lib/python3.12/site-packages/...` or the HF cache.
- **@import in CSS must precede all other statements** — Google Fonts `@import url(...)` must be at the top of `index.css`, right after `@import "tailwindcss"`, not after `@theme inline {}` blocks.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
