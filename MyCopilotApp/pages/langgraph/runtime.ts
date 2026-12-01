// CHANGED: the quickstart server.ts runtime with its BuiltInAgent swapped for the LangGraph page's backend/app.py
// (backend/page_langgraph/app.py, mounted at :8333/langgraph/). The page says "set AGENT_URL to the agent URL" (starter).
// Served by runtime/pages-server.ts at /api/langgraph/copilotkit (:8332).
import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: {
    default: new HttpAgent({ url: "http://localhost:8333/langgraph/" }),
  },
});

export default runtime;
