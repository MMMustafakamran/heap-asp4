// HARNESS: not from the docs. One Node server on :8332 that hosts a separate Copilot Runtime per
// doc page at /api/<page-id>/copilotkit, built from each page's pages/<id>/runtime.ts
// (default export: a CopilotRuntime pointing at that page's Agent Spec agent on :8333).
// The quickstart keeps the doc's own server.ts on :8331.
// Page apps reach it at http://10.0.2.2:8332/api/<page-id>/copilotkit (Android emulator).
import { createServer } from "node:http";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { RUNTIMES } from "../pages/runtimes";

const listeners = Object.fromEntries(
  Object.entries(RUNTIMES).map(([id, runtime]) => [
    id,
    createCopilotNodeListener({ runtime, basePath: `/api/${id}/copilotkit`, cors: true }),
  ]),
);

const port = Number(process.env.PORT ?? 8332);
createServer((req, res) => {
  if (req.url === "/") { res.writeHead(200).end(`page runtimes: ${Object.keys(listeners).join(", ")}`); return; } // health
  const id = req.url?.match(/^\/api\/([\w-]+)\/copilotkit/)?.[1];
  const l = id ? listeners[id] : undefined;
  if (!l) { res.writeHead(404).end(`HARNESS: no runtime for ${req.url}`); return; }
  return l(req, res);
}).listen(port, () => console.log(`page runtimes on :${port}: ${Object.keys(listeners).join(", ") || "(none)"}`));
