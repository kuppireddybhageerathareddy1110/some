import { spawn } from "node:child_process";

const commands = [
  {
    name: "api",
    command: "python",
    args: [
      "-m",
      "uvicorn",
      "main:app",
      "--app-dir",
      "artifacts/rag-api",
      "--host",
      "0.0.0.0",
      "--port",
      process.env.API_PORT ?? "8080",
      "--reload",
    ],
  },
  {
    name: "ui",
    command: "npm",
    args: ["--workspace", "@workspace/rag-chatbot", "run", "dev"],
    env: {
      PORT: process.env.UI_PORT ?? process.env.PORT ?? "5173",
      BASE_PATH: process.env.BASE_PATH ?? "/",
      API_PROXY_TARGET:
        process.env.API_PROXY_TARGET ??
        `http://localhost:${process.env.API_PORT ?? "8080"}`,
    },
  },
];

const children = commands.map(({ name, command, args, env }) => {
  const child = spawn(command, args, {
    env: { ...process.env, ...env },
    stdio: ["ignore", "pipe", "pipe"],
    shell: process.platform === "win32",
  });

  child.stdout.on("data", (chunk) => {
    process.stdout.write(`[${name}] ${chunk}`);
  });
  child.stderr.on("data", (chunk) => {
    process.stderr.write(`[${name}] ${chunk}`);
  });
  child.on("exit", (code) => {
    if (code && !shuttingDown) {
      console.error(`[${name}] exited with code ${code}`);
      shutdown(code);
    }
  });

  return child;
});

let shuttingDown = false;

function shutdown(code = 0) {
  shuttingDown = true;
  for (const child of children) {
    if (!child.killed) child.kill();
  }
  process.exit(code);
}

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));

