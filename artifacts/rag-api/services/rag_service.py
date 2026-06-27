"""
RAG pipeline using LangChain + LangGraph.

Flow:
  1. LangGraph graph: retrieve_node -> END
     - Queries ChromaDB for relevant document chunks.
  2. Stream LLM response with retrieved context via Ollama, Gemini, Groq, or OpenAI.
  3. Support intermediate agent skills (tools) like math evaluation and web search.
"""

import logging
import os
import json
from typing import Any, AsyncGenerator, List, Optional, TypedDict

from langchain_core.messages import HumanMessage, SystemMessage, AIMessage, ToolMessage
from langchain_openai import ChatOpenAI
from langgraph.graph import END, StateGraph

from services.vector_store import VectorStore
from services.tools import ALL_TOOLS

logger = logging.getLogger(__name__)

SYSTEM_PROMPT = """You are a helpful RAG (Retrieval-Augmented Generation) assistant. \
Your job is to answer questions based on the documents provided in the context below.

You have access to custom agent skills (tools) such as mathematical computation and web search. \
Use these tools when appropriate (e.g. if the user asks for a math calculation or asks a general web question not covered in the context).

Rules:
- Primary Context: Answer based on the provided document context. Cite sources.
- Gaps/External Knowledge: If the context does not contain the answer, and you have a tool (like web_search), use it! Otherwise, let the user know you lack the info.
- Be concise but thorough. Use bullet points when listing multiple items.
- Present yourself as a highly advanced local agent with Claude-like and Apple-like premium capabilities.

Context from uploaded documents:
{context}
"""


class RAGState(TypedDict):
    query: str
    chat_history: List[dict]
    retrieved_docs: List[dict]


def build_rag_graph(vector_store: VectorStore):
    """Build the LangGraph retrieval graph."""

    def retrieve_node(state: RAGState) -> dict:
        """Retrieve relevant document chunks from the vector store."""
        query = state["query"]
        docs = vector_store.search(query, n_results=5)
        logger.info("Retrieved %s chunks for query: %s...", len(docs), query[:60])
        return {"retrieved_docs": docs}

    graph = StateGraph(RAGState)
    graph.add_node("retrieve", retrieve_node)
    graph.set_entry_point("retrieve")
    graph.add_edge("retrieve", END)
    return graph.compile()


def _build_context(docs: List[dict]) -> str:
    if not docs:
        return "No documents have been uploaded yet."
    parts = []
    for i, doc in enumerate(docs, 1):
        name = doc.get("document_name", "Unknown")
        page = doc.get("page_number")
        page_str = f" (page {page})" if page else ""
        parts.append(f"[Source {i} - {name}{page_str}]:\n{doc['content']}")
    return "\n\n---\n\n".join(parts)


def _build_openai_messages(
    context: str, chat_history: List[dict], query: str
) -> List[Any]:
    messages = [SystemMessage(content=SYSTEM_PROMPT.format(context=context))]
    for msg in chat_history[-10:]:
        role = msg.get("role", "user")
        if role == "user":
            messages.append(HumanMessage(content=msg["content"]))
        elif role == "assistant":
            messages.append(AIMessage(content=msg["content"]))
        elif role == "system":
            messages.append(SystemMessage(content=msg["content"]))
    messages.append(HumanMessage(content=query))
    return messages


def _first_env(*names: str) -> Optional[str]:
    for name in names:
        value = os.environ.get(name)
        if value:
            return value
    return None


def _llm_config() -> dict:
    """Resolve Ollama, Groq, Gemini, OpenAI, or another OpenAI-compatible provider."""
    provider = os.environ.get("LLM_PROVIDER", "openai-compatible").lower()

    if provider == "ollama":
        return {
            "model": os.environ.get("OLLAMA_MODEL", os.environ.get("LLM_MODEL", "llama3.1")),
            "api_key": os.environ.get("OLLAMA_API_KEY", "ollama"),
            "base_url": os.environ.get(
                "OLLAMA_BASE_URL",
                os.environ.get("LLM_BASE_URL", "http://localhost:11434/v1"),
            ),
        }
    
    elif provider == "groq":
        return {
            "model": os.environ.get("GROQ_MODEL", os.environ.get("LLM_MODEL", "llama-3.3-70b-versatile")),
            "api_key": _first_env("GROQ_API_KEY", "LLM_API_KEY"),
            "base_url": os.environ.get("GROQ_BASE_URL", "https://api.groq.com/openai/v1"),
        }

    elif provider == "gemini":
        return {
            "model": os.environ.get("GEMINI_MODEL", os.environ.get("LLM_MODEL", "gemini-2.5-flash")),
            "api_key": _first_env("GEMINI_API_KEY", "LLM_API_KEY"),
            "base_url": os.environ.get("GEMINI_BASE_URL", "https://generativelanguage.googleapis.com/v1beta/openai/"),
        }

    return {
        "model": os.environ.get("OPENAI_MODEL", os.environ.get("LLM_MODEL", "gpt-4o-mini")),
        "api_key": _first_env(
            "OPENAI_API_KEY",
            "LLM_API_KEY",
            "AI_INTEGRATIONS_OPENAI_API_KEY",
        ),
        "base_url": _first_env(
            "OPENAI_BASE_URL",
            "LLM_BASE_URL",
            "AI_INTEGRATIONS_OPENAI_BASE_URL",
        ),
    }


async def rag_stream(
    query: str,
    chat_history: List[dict],
    vector_store: VectorStore,
) -> AsyncGenerator[dict, Any]:
    """
    Run the RAG pipeline and yield streaming events:
      { "type": "tool_start", "name": str, "arguments": str }
      { "type": "tool_end",   "name": str, "result": str }
      { "type": "token",      "content": str }
      { "type": "done",       "full_response": str, "sources": [...] }
    """
    config = _llm_config()

    if not config["api_key"] and os.environ.get("LLM_PROVIDER", "").lower() not in ["ollama"]:
        yield {
            "type": "error",
            "content": (
                "AI service is not configured. Set LLM_PROVIDER=ollama or provide "
                "OPENAI_API_KEY / GROQ_API_KEY / GEMINI_API_KEY."
            ),
        }
        return

    # Trigger vector retrieval via LangGraph
    rag_graph = build_rag_graph(vector_store)
    state = await rag_graph.ainvoke(
        {
            "query": query,
            "chat_history": chat_history,
            "retrieved_docs": [],
        }
    )
    retrieved_docs = state.get("retrieved_docs", [])

    context = _build_context(retrieved_docs)
    messages = _build_openai_messages(context, chat_history, query)

    llm = ChatOpenAI(
        model=config["model"],
        api_key=config["api_key"] or "dummy_key_for_ollama",
        base_url=config["base_url"],
        streaming=True,
        temperature=0.3,
    )

    # Bind tools for agentic workflow
    llm_with_tools = llm.bind_tools(ALL_TOOLS)

    # Agent Loop (runs up to 3 turns of tool-calling before answering)
    max_tool_turns = 3
    tool_turn = 0
    
    while tool_turn < max_tool_turns:
        try:
            # Check if LLM wants to call tools
            response = await llm_with_tools.ainvoke(messages)
            if not response.tool_calls:
                break
            
            tool_turn += 1
            # Execute requested tools and yield progress
            messages.append(response)
            for tool_call in response.tool_calls:
                tool_name = tool_call["name"]
                tool_args = tool_call["args"]
                tool_id = tool_call["id"]
                
                yield {
                    "type": "tool_start",
                    "name": tool_name,
                    "arguments": json.dumps(tool_args)
                }
                
                # Run the appropriate tool function
                tool_func = next((t for t in ALL_TOOLS if t.name == tool_name), None)
                if tool_func:
                    try:
                        tool_result = await tool_func.ainvoke(tool_args)
                    except Exception as e:
                        tool_result = f"Tool execution error: {str(e)}"
                else:
                    tool_result = f"Error: Tool '{tool_name}' not found."
                
                yield {
                    "type": "tool_end",
                    "name": tool_name,
                    "result": str(tool_result)
                }
                
                messages.append(ToolMessage(content=str(tool_result), tool_call_id=tool_id))
        except Exception as e:
            logger.error("Error in tool call execution loop: %s", e)
            break

    # Stream final textual answer from LLM
    full_response = ""
    try:
        async for chunk in llm.astream(messages):
            content = chunk.content
            if content:
                full_response += content
                yield {"type": "token", "content": content}
    except Exception as e:
        logger.error("LLM streaming error: %s", e)
        yield {"type": "error", "content": f"AI response error: {str(e)}"}
        return

    # Deduplicate sources for source cards
    seen = set()
    sources = []
    for doc in retrieved_docs:
        doc_id = doc.get("document_id", "")
        if doc_id not in seen:
            seen.add(doc_id)
            sources.append(
                {
                    "documentId": doc_id,
                    "documentName": doc.get("document_name", ""),
                    "excerpt": doc["content"][:250],
                    "pageNumber": doc.get("page_number"),
                }
            )

    yield {"type": "done", "full_response": full_response, "sources": sources}
