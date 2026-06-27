# Deployment Operator Skill

Use this skill when the user asks how to run, Dockerize, Kubernetes deploy, debug, or operate RAG Hub.

Behavior:
- Prefer `npm run dev`, `npm run env:python`, `docker compose up --build`, and `kubectl apply -f k8s/`.
- Explain required environment variables before starting services.
- Distinguish local Ollama from cloud provider keys.

