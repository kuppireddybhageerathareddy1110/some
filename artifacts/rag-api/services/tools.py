import ast
import json
import logging
import math
import os
from typing import Any
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from langchain_core.tools import tool

logger = logging.getLogger(__name__)

SAFE_MATH_NAMES = {
    "acos": math.acos,
    "asin": math.asin,
    "atan": math.atan,
    "ceil": math.ceil,
    "cos": math.cos,
    "e": math.e,
    "exp": math.exp,
    "floor": math.floor,
    "log": math.log,
    "log10": math.log10,
    "pi": math.pi,
    "pow": pow,
    "round": round,
    "sin": math.sin,
    "sqrt": math.sqrt,
    "tan": math.tan,
}

ALLOWED_AST_NODES = (
    ast.Expression,
    ast.BinOp,
    ast.UnaryOp,
    ast.Call,
    ast.Load,
    ast.Name,
    ast.Constant,
    ast.Add,
    ast.Sub,
    ast.Mult,
    ast.Div,
    ast.FloorDiv,
    ast.Mod,
    ast.Pow,
    ast.USub,
    ast.UAdd,
)


def _safe_eval_math(expression: str) -> Any:
    tree = ast.parse(expression, mode="eval")
    for node in ast.walk(tree):
        if not isinstance(node, ALLOWED_AST_NODES):
            raise ValueError(f"Unsupported expression element: {type(node).__name__}")
        if isinstance(node, ast.Call):
            if not isinstance(node.func, ast.Name) or node.func.id not in SAFE_MATH_NAMES:
                raise ValueError("Only approved math functions are allowed.")
        if isinstance(node, ast.Name) and node.id not in SAFE_MATH_NAMES:
            raise ValueError(f"Unknown math symbol: {node.id}")
    return eval(compile(tree, "<math>", "eval"), {"__builtins__": {}}, SAFE_MATH_NAMES)


@tool
def calculate(expression: str) -> str:
    """Evaluate a safe arithmetic or math expression."""
    logger.info("Executing calculate tool for: %s", expression)
    try:
        result = _safe_eval_math(expression)
        return f"{expression} = {result}"
    except Exception as e:
        return f"Could not evaluate expression: {str(e)}"


def _duckduckgo_search(query: str) -> str:
    params = urlencode(
        {
            "q": query,
            "format": "json",
            "no_html": "1",
            "skip_disambig": "1",
        }
    )
    request = Request(
        f"https://api.duckduckgo.com/?{params}",
        headers={"User-Agent": "rag-hub/1.0"},
    )
    with urlopen(request, timeout=8) as response:
        payload = json.loads(response.read().decode("utf-8"))

    parts = []
    if payload.get("AbstractText"):
        parts.append(payload["AbstractText"])
    for item in payload.get("RelatedTopics", [])[:5]:
        if isinstance(item, dict) and item.get("Text"):
            parts.append(item["Text"])
    if not parts:
        return "No concise search result was returned by DuckDuckGo."
    return "\n".join(f"- {part}" for part in parts[:5])


@tool
def web_search(query: str) -> str:
    """Search the public web for information not found in uploaded documents."""
    logger.info("Executing web_search tool for query: %s", query)
    if os.environ.get("WEB_SEARCH_ENABLED", "true").lower() not in {"1", "true", "yes"}:
        return "Web search is disabled. Set WEB_SEARCH_ENABLED=true to enable it."
    try:
        return _duckduckgo_search(query)
    except Exception as e:
        return f"Web search failed: {str(e)}"


@tool
def system_skills() -> str:
    """List active agent skills."""
    return (
        "Active RAG Hub skills:\n"
        "- document_retrieval: ChromaDB + SQLite context retrieval from uploaded files.\n"
        "- calculate: safe arithmetic and math function evaluation.\n"
        "- web_search: optional DuckDuckGo Instant Answer search for external context.\n"
        "- mcp_bridge: exposes sessions, documents, and chat to MCP clients.\n"
        "- cli_bridge: exposes sessions, documents, upload, and chat from the terminal."
    )


ALL_TOOLS = [calculate, web_search, system_skills]
