#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import path from "node:path";

const apiBase = (process.env.RAG_API_URL ?? "http://localhost:8080").replace(/\/$/, "");
const [command, ...args] = process.argv.slice(2);

function usage() {
  console.log(`RAG Hub CLI

Usage:
  npm run cli -- sessions
  npm run cli -- documents
  npm run cli -- upload ./file.pdf
  npm run cli -- chat "question" [sessionId]

Environment:
  RAG_API_URL=http://localhost:8080
`);
}

async function jsonFetch(url, options) {
  const response = await fetch(`${apiBase}${url}`, options);
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`HTTP ${response.status}: ${text}`);
  }
  if (response.status === 204) return null;
  return response.json();
}

async function ensureSession(sessionId, question) {
  if (sessionId) return sessionId;
  const session = await jsonFetch("/api/sessions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: question.slice(0, 48) || "CLI chat" }),
  });
  return session.id;
}

async function streamChat(question, sessionId) {
  const targetSessionId = await ensureSession(sessionId, question);
  const response = await fetch(`${apiBase}/api/sessions/${targetSessionId}/messages`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "text/event-stream",
    },
    body: JSON.stringify({ content: question }),
  });

  if (!response.ok || !response.body) {
    throw new Error(`HTTP ${response.status}: ${await response.text()}`);
  }

  process.stdout.write(`session: ${targetSessionId}\n\n`);
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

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
      if (payload.content) process.stdout.write(payload.content);
      if (payload.done) {
        process.stdout.write("\n");
        if (payload.sources?.length) {
          process.stdout.write(`\nsources:\n${JSON.stringify(payload.sources, null, 2)}\n`);
        }
      }
    }
  }
}

async function upload(filePath) {
  if (!filePath) throw new Error("Missing file path.");
  const absolute = path.resolve(filePath);
  const file = await readFile(absolute);
  const form = new FormData();
  form.append("file", new Blob([file]), path.basename(absolute));
  const response = await fetch(`${apiBase}/api/documents`, {
    method: "POST",
    body: form,
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}: ${await response.text()}`);
  console.log(JSON.stringify(await response.json(), null, 2));
}

try {
  if (!command || command === "help" || command === "--help") {
    usage();
  } else if (command === "sessions") {
    console.log(JSON.stringify(await jsonFetch("/api/sessions"), null, 2));
  } else if (command === "documents") {
    console.log(JSON.stringify(await jsonFetch("/api/documents"), null, 2));
  } else if (command === "upload") {
    await upload(args[0]);
  } else if (command === "chat") {
    await streamChat(args[0] ?? "", args[1]);
  } else {
    throw new Error(`Unknown command: ${command}`);
  }
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

