# MCP Client Setup

Run the API first:

```bash
npm run dev:api
```

Use this MCP server command in any MCP-capable client:

```bash
node scripts/rag-mcp-server.mjs
```

## JSON Config

Replace the path if your clone lives somewhere else.

```json
{
  "mcpServers": {
    "rag-hub": {
      "command": "node",
      "args": ["C:\\Users\\k bhageeratha reddy\\Downloads\\Code\\Projects\\new-rag\\scripts\\rag-mcp-server.mjs"],
      "env": {
        "RAG_API_URL": "http://localhost:8080"
      }
    }
  }
}
```

## Tools Exposed

| Tool | Input | Output |
| --- | --- | --- |
| `rag_list_documents` | none | Indexed document list |
| `rag_list_sessions` | none | Chat session list |
| `rag_chat` | `question`, optional `sessionId` | Answer, session id, sources |

## Client Notes

- Claude Code: add the server as a local stdio MCP server.
- Codex: add the same stdio MCP command to the Codex MCP configuration.
- OpenCode: add the same command under the client MCP server list.
- Pi and Manus-style clients: use the same command/args/env fields if they support MCP stdio servers.
- Ollama is the model provider, not an MCP client. Keep Ollama running separately with `ollama serve`.

