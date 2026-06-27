# Detailed Architecture

## Runtime Components

| Component | Path | Responsibility |
| --- | --- | --- |
| Web UI | `artifacts/rag-chatbot` | Chat, document library, session navigation, SSE rendering |
| API | `artifacts/rag-api` | FastAPI routing, upload handling, SSE message streaming |
| Retrieval graph | `artifacts/rag-api/services/rag_service.py` | LangGraph retrieval node, tool loop, and LLM streaming |
| Skills/tools | `artifacts/rag-api/services/tools.py` and `skills/` | Safe math, optional web search, documented agent behaviors |
| Vector store | `artifacts/rag-api/services/vector_store.py` | ChromaDB persistence when available, fallback lexical retrieval otherwise |
| Document processor | `artifacts/rag-api/services/document_processor.py` | PDF/text parsing and chunk creation |
| Metadata DB | `artifacts/rag-api/database.py` | SQLite schema and connection helper |
| CLI | `scripts/rag-cli.mjs` | Terminal access to sessions, documents, upload, chat |
| MCP server | `scripts/rag-mcp-server.mjs` | Agent tool access over stdio MCP |

## Request Flow

1. A user uploads a document from the UI or CLI.
2. FastAPI stores a `processing` document row in SQLite.
3. The background task chunks the file.
4. Chunks are indexed in ChromaDB when available, or in the built-in persistent fallback index.
5. Chunk metadata is stored with the selected vector backend.
6. A user asks a chat question from UI, CLI, or MCP.
7. FastAPI stores the user message.
8. LangGraph runs the retrieval node.
9. Retrieved chunks are formatted into the system context.
10. The model may call runtime tools such as `calculate`, `web_search`, or `system_skills`.
11. `ChatOpenAI` calls Ollama, Gemini, Groq, OpenAI, or another OpenAI-compatible endpoint.
12. Tool events and answer tokens stream back as Server-Sent Events.
13. The assistant response and sources are stored in SQLite.

## Provider Strategy

The backend uses `langchain-openai` because both OpenAI and Ollama can expose an OpenAI-compatible chat API.

| Provider | Required env |
| --- | --- |
| Ollama | `LLM_PROVIDER=ollama`, `OLLAMA_BASE_URL`, `OLLAMA_MODEL` |
| Gemini | `LLM_PROVIDER=gemini`, `GEMINI_API_KEY`, `GEMINI_MODEL` |
| Groq | `LLM_PROVIDER=groq`, `GROQ_API_KEY`, `GROQ_MODEL` |
| OpenAI | `LLM_PROVIDER=openai-compatible`, `OPENAI_API_KEY`, `OPENAI_MODEL` |
| OpenAI-compatible | `LLM_API_KEY` or `OPENAI_API_KEY`, `LLM_BASE_URL` or `OPENAI_BASE_URL`, `LLM_MODEL` |
| Replit fallback | `AI_INTEGRATIONS_OPENAI_API_KEY`, `AI_INTEGRATIONS_OPENAI_BASE_URL` |

## Data Ownership

- SQLite owns sessions, messages, document status, and source JSON.
- ChromaDB owns chunk embeddings and retrieval metadata.
- Uploaded source bytes are not persisted by default after indexing.
- Runtime data is local and ignored by Git under `artifacts/rag-api/data/`.

## Commands

```bash
npm run dev
npm run dev:api
npm run dev:ui
npm run env:python
npm run cli -- chat "question"
npm run mcp
npm run build
npm --workspace @workspace/rag-chatbot run build
```

```bash
corepack pnpm dev
corepack pnpm cli -- documents
corepack pnpm --filter @workspace/rag-chatbot build
```

## Deployment

Docker:

```bash
docker compose up --build
```

Kubernetes:

```bash
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/secrets.example.yaml
kubectl apply -f k8s/ollama.yaml
kubectl apply -f k8s/pvc.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml
```
