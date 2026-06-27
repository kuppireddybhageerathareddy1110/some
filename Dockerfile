# syntax=docker/dockerfile:1.7

FROM node:20-alpine AS frontend-builder
WORKDIR /app

COPY package.json package-lock.json tsconfig.json tsconfig.base.json ./
COPY artifacts/rag-chatbot/package.json ./artifacts/rag-chatbot/package.json
COPY artifacts/mockup-sandbox/package.json ./artifacts/mockup-sandbox/package.json
COPY artifacts/api-server/package.json ./artifacts/api-server/package.json
COPY lib/api-client-react/package.json ./lib/api-client-react/package.json
COPY lib/api-zod/package.json ./lib/api-zod/package.json
COPY lib/db/package.json ./lib/db/package.json
COPY lib/api-spec/package.json ./lib/api-spec/package.json
COPY scripts/package.json ./scripts/package.json

RUN npm ci --legacy-peer-deps --ignore-scripts --no-audit --no-fund

COPY lib ./lib
COPY artifacts/rag-chatbot ./artifacts/rag-chatbot

RUN npm run typecheck:libs && npm --workspace @workspace/rag-chatbot run build

FROM python:3.12-slim AS runtime
WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PORT=8080 \
    HOST=0.0.0.0 \
    RAG_DATA_DIR=/app/data \
    LLM_PROVIDER=ollama \
    OLLAMA_BASE_URL=http://host.docker.internal:11434/v1 \
    OLLAMA_MODEL=llama3.1

RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    curl \
    && rm -rf /var/lib/apt/lists/*

COPY artifacts/rag-api/requirements.txt ./requirements.txt
COPY artifacts/rag-api/requirements-vector.txt ./requirements-vector.txt
RUN pip install --no-cache-dir -r requirements.txt
RUN pip install --no-cache-dir -r requirements-vector.txt

COPY artifacts/rag-api/ ./
COPY --from=frontend-builder /app/artifacts/rag-chatbot/dist/public ./static

RUN mkdir -p /app/data
VOLUME ["/app/data"]
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
    CMD curl -fsS http://localhost:8080/api/healthz || exit 1

CMD ["python", "main.py"]
