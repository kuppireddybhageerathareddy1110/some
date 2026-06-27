# Implementation Plan - Modernizing RAG Hub (UI, LLM Providers, Docker/K8s & Agentic Skills)

This plan details how to transform RAG Hub into a premium, state-of-the-art open-source project. We will correct code errors, make the UI beautiful with CSS 3D elements and interactive themes (Apple Glassmorphism, Claude Warm Cream, and Nothing CMF Neo-Industrial), support multi-provider LLMs (Gemini, Groq, Ollama, OpenAI) out of the box, add a fully agentic LangGraph execution loop with tool-calling capabilities ("skills" just like Claude), dockerize/kubernetize the services, and update the CLI & MCP server with detailed documentation.

## User Review Required

> [!IMPORTANT]
> **API Keys & Setup:** To leverage Groq and Gemini, you will need to add `GROQ_API_KEY` or `GEMINI_API_KEY` to your `.env` file. We will configure default fallback options so it works out-of-the-box using local Ollama if no keys are provided.
> **Docker/Kubernetes:** We will expose ports `8080` (FastAPI) and `5173` (Vite) in our docker setup.

## Open Questions

> [!NOTE]
> None. The user approved the initial proposal and wants to proceed with the entire feature set.

## Proposed Changes

We will restructure both the frontend and backend, adding direct support for agent tools, custom themes, and multi-stage containerization.

---

### [Component 1] Backend (FastAPI + LangGraph)
We will modify the LLM configuration to natively support Gemini, Groq, and Ollama using standard OpenAI-compatible interfaces, and update the LangGraph service to support agent tools (skills) like Web Search and Math Calculation.

#### [MODIFY] [rag_service.py](file:///c:/Users/k%20bhageeratha%20reddy/Downloads/Code/Projects/new-rag/artifacts/rag-api/services/rag_service.py)
- Refactor `_llm_config()` to support `gemini`, `groq`, `ollama`, and `openai-compatible` providers.
- Implement an agentic LangGraph workflow. Instead of a simple retrieval-only response path, the service binds runtime tools such as safe calculation, web search, and system skill listing.
- Update `rag_stream` to yield tool execution states (`tool_start`, `tool_end`) to SSE clients.

#### [NEW] [tools.py](file:///c:/Users/k%20bhageeratha%20reddy/Downloads/Code/Projects/new-rag/artifacts/rag-api/services/tools.py)
- Define reusable LangChain tools that the LLM can call:
  - `web_search`: Search public engines for info not in the documents.
  - `calculate`: Evaluate mathematical operations.
  - `list_system_skills`: Describe agent abilities.

---

### [Component 2] Frontend UI (React + CSS 3D + Multi-Theme)
We will revamp the CSS variables in `index.css` and the components in `layout.tsx` and `chat.tsx` to support three beautiful themes (Claude Warm, Apple Glassmorphism, and Nothing dot-matrix CMF) with a modern theme toggle, 3D animated CSS elements, and tool-call rendering.

#### [MODIFY] [index.css](file:///c:/Users/k%20bhageeratha%20reddy/Downloads/Code/Projects/new-rag/artifacts/rag-chatbot/src/index.css)
- Implement CSS classes for three distinct design systems:
  - **Claude (Warm Amber / Charcoal / Garamond heading style)**
  - **Apple Glassmorphism (Vibrant gradients, backdrop-blur-md, sleek shadows, rounded-2xl)**
  - **Nothing CMF (Dot matrix backgrounds, red pixel highlights, black-and-white grid lines)**
- Define smooth keyframe micro-animations (`float-3d`, `glow-pulse`, `slide-in-3d`).

#### [MODIFY] [layout.tsx](file:///c:/Users/k%20bhageeratha%20reddy/Downloads/Code/Projects/new-rag/artifacts/rag-chatbot/src/components/layout.tsx)
- Integrate a premium Theme Switcher dropdown/toggle in the bottom sidebar.
- Add CSS 3D card layout and floating effects.

#### [MODIFY] [chat.tsx](file:///c:/Users/k%20bhageeratha%20reddy/Downloads/Code/Projects/new-rag/artifacts/rag-chatbot/src/pages/chat.tsx)
- Render beautiful 3D tool badges with micro-animations when the backend runs skills.
- Redesign the chat input bar and welcome panel to feel premium.

---

### [Component 3] Containerization & Kubernetes
We will create a multi-stage Docker file, compose stack, and Kubernetes manifests so the project can be run anywhere.

#### [NEW] [Dockerfile](file:///c:/Users/k%20bhageeratha%20reddy/Downloads/Code/Projects/new-rag/Dockerfile)
- A multi-stage production Docker build that bundles the Vite React app (via Nginx or served statically) and the FastAPI backend.

#### [NEW] [docker-compose.yml](file:///c:/Users/k%20bhageeratha%20reddy/Downloads/Code/Projects/new-rag/docker-compose.yml)
- Compose configuration mounting databases and standardizing environment variables.

#### [NEW] [k8s Manifests](file:///c:/Users/k%20bhageeratha%20reddy/Downloads/Code/Projects/new-rag/k8s)
- Create deployment and service YAML manifests for deployment onto Kubernetes clusters.

---

### [Component 4] Documentation & CLI Update
We will update the repository's docs and CLI descriptions to demonstrate the state-of-the-art multi-provider LLM support and MCP server options.

#### [MODIFY] [README.md](file:///c:/Users/k%20bhageeratha%20reddy/Downloads/Code/Projects/new-rag/README.md)
- Complete overhaul of descriptions, commands, architectures, and running guidelines.

---

## Verification Plan

### Automated Tests
- Run backend and UI servers locally.
- Use `pnpm typecheck` or `npm run typecheck:libs` to verify TypeScript builds without errors.

### Manual Verification
- Test switching themes (Apple, Claude, Nothing) in the UI.
- Trigger agent tools (e.g., ask the bot "Calculate 492 * 129 + 15" or "Search the web for...") and verify the beautiful tool execution indicators appear.
- Start the MCP server and test integration.
