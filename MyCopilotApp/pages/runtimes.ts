// HARNESS: page id -> that page's CopilotRuntime (pages/<id>/runtime.ts), served by runtime/pages-server.ts on :8332.
import type { CopilotRuntime } from "@copilotkit/runtime/v2";
import AgentReadonlyRuntime from "./agent-readonly/runtime";
import FrontendToolsRuntime from "./frontend-tools/runtime";
import GovernedActionsRuntime from "./governed-actions/runtime";
import HeadlessUiRuntime from "./headless-ui/runtime";
import HitlRuntime from "./hitl/runtime";
import MarkdownRuntime from "./markdown/runtime";
import MultimodalAttachmentsRuntime from "./multimodal-attachments/runtime";
import PrebuiltComponentsRuntime from "./prebuilt-components/runtime";
import SharedStateRuntime from "./shared-state/runtime";
import SharedStateRenderingRuntime from "./shared-state-rendering/runtime";
import StateRenderingRuntime from "./state-rendering/runtime";
import StateStreamingRuntime from "./state-streaming/runtime";
import ToolBasedRuntime from "./tool-based/runtime";
import ToolRenderingRuntime from "./tool-rendering/runtime";
import UseInterruptRuntime from "./use-interrupt/runtime";
import LanggraphRuntime from "./langgraph/runtime";
import WayflowRuntime from "./wayflow/runtime";

export const RUNTIMES: Record<string, CopilotRuntime> = {
  "agent-readonly": AgentReadonlyRuntime,
  "frontend-tools": FrontendToolsRuntime,
  "governed-actions": GovernedActionsRuntime,
  "headless-ui": HeadlessUiRuntime,
  "hitl": HitlRuntime,
  "markdown": MarkdownRuntime,
  "multimodal-attachments": MultimodalAttachmentsRuntime,
  "prebuilt-components": PrebuiltComponentsRuntime,
  "shared-state": SharedStateRuntime,
  "shared-state-rendering": SharedStateRenderingRuntime,
  "state-rendering": StateRenderingRuntime,
  "state-streaming": StateStreamingRuntime,
  "tool-based": ToolBasedRuntime,
  "tool-rendering": ToolRenderingRuntime,
  "use-interrupt": UseInterruptRuntime,
  "langgraph": LanggraphRuntime,
  "wayflow": WayflowRuntime,
};
