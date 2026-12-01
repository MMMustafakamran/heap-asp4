// CHANGED: the page shows no Copilot Runtime of its own. This is the quickstart server.ts runtime with
// its BuiltInAgent swapped for the page's ClientTool agent (backend/page_hitl/agent.py, mounted at :8333/hitl/). Served by runtime/pages-server.ts at /api/hitl/copilotkit (:8332).
import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: {
    // CHANGED: "default" because the page's chat uses the default agent id
    default: new HttpAgent({ url: "http://localhost:8333/hitl/" }),
  },
});

export default runtime;
