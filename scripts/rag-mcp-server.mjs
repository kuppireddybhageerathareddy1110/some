#!/usr/bin/env node

const apiBase = (process.env.RAG_API_URL ?? "http://localhost:8080").replace(/\/$/, "");

const tools = [
  {
    name: "rag_list_documents",
    description: "List documents indexed in the local RAG Hub API.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "rag_list_sessions",
    description: "List chat sessions in the local RAG Hub API.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "rag_chat",
    description: "Ask a question against uploaded documents. Creates a session when one is not supplied.",
    inputSchema: {
      type: "object",
      properties: {
        question: { type: "string" },
        sessionId: { type: "string" },
      },
      required: ["question"],
    },
  },
];

let input = Buffer.alloc(0);

process.stdin.on("data", (chunk) => {
  input = Buffer.concat([input, chunk]);
  readMessages();
});

function readMessages() {
  while (true) {
    const headerEnd = input.indexOf("\r\n\r\n");
    if (headerEnd === -1) return;

    const header = input.slice(0, headerEnd).toString("utf8");
    const match = /content-length:\s*(\d+)/i.exec(header);
    if (!match) {
      input = input.slice(headerEnd + 4);
      continue;
    }

    const length = Number(match[1]);
    const bodyStart = headerEnd + 4;
    const bodyEnd = bodyStart + length;
    if (input.length < bodyEnd) return;

    const body = input.slice(bodyStart, bodyEnd).toString("utf8");
    input = input.slice(bodyEnd);
    const message = JSON.parse(body);
    handleMessage(message).catch((error) => {
      if (message.id !== undefined) sendError(message.id, -32603, error.message);
    });
  }
}

function send(payload) {
  const body = JSON.stringify(payload);
  process.stdout.write(`Content-Length: ${Buffer.byteLength(body)}\r\n\r\n${body}`);
}

function sendResult(id, result) {
  send({ jsonrpc: "2.0", id, result });
}

function sendError(id, code, message) {
  send({ jsonrpc: "2.0", id, error: { code, message } });
}

async function handleMessage(message) {
  if (message.id === undefined) return;

  if (message.method === "initialize") {
    sendResult(message.id, {
      protocolVersion: "2024-11-05",
      capabilities: { tools: {} },
      serverInfo: { name: "rag-hub", version: "0.1.0" },
    });
    return;
  }

  if (message.method === "tools/list") {
    sendResult(message.id, { tools });
    return;
  }

  if (message.method === "tools/call") {
    const result = await callTool(message.params?.name, message.params?.arguments ?? {});
    sendResult(message.id, {
      content: [{ type: "text", text: typeof result === "string" ? result : JSON.stringify(result, null, 2) }],
    });
    return;
  }

  sendError(message.id, -32601, `Unknown method: ${message.method}`);
}

async function jsonFetch(url, options) {
  const response = await fetch(`${apiBase}${url}`, options);
  if (!response.ok) throw new Error(`HTTP ${response.status}: ${await response.text()}`);
  if (response.status === 204) return null;
  return response.json();
}

async function ensureSession(sessionId, question) {
  if (sessionId) return sessionId;
  const session = await jsonFetch("/api/sessions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: question.slice(0, 48) || "MCP chat" }),
  });
  return session.id;
}

async function collectChat(question, sessionId) {
  const targetSessionId = await ensureSession(sessionId, question);
  const response = await fetch(`${apiBase}/api/sessions/${targetSessionId}/messages`, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "text/event-stream" },
    body: JSON.stringify({ content: question }),
  });
  if (!response.ok || !response.body) throw new Error(`HTTP ${response.status}: ${await response.text()}`);

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let answer = "";
  let sources = [];

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const events = buffer.split("\n\n");
    buffer = events.pop() ?? "";
    for (const event of events) {
      const line = event.split("\n").find((item) => item.startsWith("data: "));
      if (!line) continue;
      const payload = JSON.parse(line.slice(6));
      if (payload.content) answer += payload.content;
      if (payload.done) sources = payload.sources ?? [];
    }
  }

  return { sessionId: targetSessionId, answer, sources };
}

async function callTool(name, args) {
  if (name === "rag_list_documents") return jsonFetch("/api/documents");
  if (name === "rag_list_sessions") return jsonFetch("/api/sessions");
  if (name === "rag_chat") return collectChat(args.question, args.sessionId);
  throw new Error(`Unknown tool: ${name}`);
}
