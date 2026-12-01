// HARNESS: page id -> the page's root component (deep link copilotqa://page/<id>).
import type { ComponentType } from "react";
import QuickstartApp from "../App";
import AgentReadonlyPage from "./agent-readonly/App";
import FrontendToolsPage from "./frontend-tools/App";
import GovernedActionsPage from "./governed-actions/App";
import HeadlessUiPage from "./headless-ui/App";
import HitlPage from "./hitl/App";
import MarkdownPage from "./markdown/App";
import MultimodalAttachmentsPage from "./multimodal-attachments/App";
import PrebuiltComponentsPage from "./prebuilt-components/App";
import SharedStatePage from "./shared-state/App";
import SharedStateRenderingPage from "./shared-state-rendering/App";
import StateRenderingPage from "./state-rendering/App";
import StateStreamingPage from "./state-streaming/App";
import ToolBasedPage from "./tool-based/App";
import ToolRenderingPage from "./tool-rendering/App";
import UseInterruptPage from "./use-interrupt/App";
import LanggraphPage from "./langgraph/App";
import WayflowPage from "./wayflow/App";

export const PAGES: Record<string, ComponentType> = {
  quickstart: QuickstartApp,
  "agent-readonly": AgentReadonlyPage,
  "frontend-tools": FrontendToolsPage,
  "governed-actions": GovernedActionsPage,
  "headless-ui": HeadlessUiPage,
  "hitl": HitlPage,
  "markdown": MarkdownPage,
  "multimodal-attachments": MultimodalAttachmentsPage,
  "prebuilt-components": PrebuiltComponentsPage,
  "shared-state": SharedStatePage,
  "shared-state-rendering": SharedStateRenderingPage,
  "state-rendering": StateRenderingPage,
  "state-streaming": StateStreamingPage,
  "tool-based": ToolBasedPage,
  "tool-rendering": ToolRenderingPage,
  "use-interrupt": UseInterruptPage,
  "langgraph": LanggraphPage,
  "wayflow": WayflowPage,
};
