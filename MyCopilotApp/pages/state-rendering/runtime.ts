// CHANGED: the page shows no Copilot Runtime and no "researcher" agent. This is the quickstart server.ts
// runtime with its BuiltInAgent swapped for the LangGraph page's Agent Spec agent (backend/page_langgraph/app.py,
// :8333/langgraph/), registered under the page's agent id "researcher". Served by runtime/pages-server.ts.
import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: {
    // CHANGED: the page's useAgent / CopilotChat use agentId "researcher"
    researcher: new HttpAgent({ url: "http://localhost:8333/langgraph/" }),
  },
});

export default runtime;
