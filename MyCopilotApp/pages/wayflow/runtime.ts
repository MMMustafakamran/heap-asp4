// CHANGED: the quickstart server.ts runtime with its BuiltInAgent swapped for the WayFlow page's backend/app.py
// (backend/page_wayflow/app.py, mounted at :8333/wayflow/). The page says "set AGENT_URL to the agent URL" (starter).
// Served by runtime/pages-server.ts at /api/wayflow/copilotkit (:8332).
import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: {
    default: new HttpAgent({ url: "http://localhost:8333/wayflow/" }),
  },
});

export default runtime;
