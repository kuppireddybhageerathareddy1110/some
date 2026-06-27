# RAG Hub Skills

RAG Hub includes a lightweight skills layer inspired by agent systems such as Claude Code and Codex. Skills are human-readable operating instructions in `skills/` and runtime tools in `artifacts/rag-api/services/tools.py`.

## Included Skills

| Skill | File | Runtime tool |
| --- | --- | --- |
| Document Analyst | `skills/document-analyst.md` | ChromaDB retrieval |
| Web Researcher | `skills/web-researcher.md` | `web_search` |
| Math Engine | `skills/math-engine.md` | `calculate` |
| Deployment Operator | `skills/deployment-operator.md` | CLI, Docker, Kubernetes commands |

## Runtime Tools

- `calculate(expression)`: safe AST-based math evaluation.
- `web_search(query)`: optional DuckDuckGo Instant Answer search. Disable with `WEB_SEARCH_ENABLED=false`.
- `system_skills()`: returns available skills and tool bridges.

## Adding A Skill

1. Add a Markdown file under `skills/`.
2. Add a corresponding runtime tool in `artifacts/rag-api/services/tools.py` only when code execution is required.
3. Add the tool to `ALL_TOOLS`.
4. Document the skill in this file and the README.
