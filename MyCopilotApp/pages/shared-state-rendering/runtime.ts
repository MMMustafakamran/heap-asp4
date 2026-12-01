// CHANGED: the page shows no Copilot Runtime of its own. This is the quickstart server.ts runtime with
// its BuiltInAgent swapped for the LangGraph page's Agent Spec agent (backend/page_langgraph/app.py, mounted at :8333/langgraph/): this page shows no Agent Spec backend of its own. Served by runtime/pages-server.ts at /api/shared-state-rendering/copilotkit (:8332).
import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: {
    // CHANGED: "default" because the page's chat uses the default agent id
    default: new HttpAgent({ url: "http://localhost:8333/langgraph/" }),
  },
});

export default runtime;
