# FINDINGS: Agent Spec, React Native

Open doc defects on the React Native section of the Agent Spec docs (Android emulator; iOS not testable on Windows). Built 2026-12-01 without a local probe: every entry is from the doc and the published adapter source, to be confirmed by the first CI run.

Stack: @copilotkit/react-native 1.89.0, @copilotkit/runtime 1.89.0, react-native 0.88.1, zod 3.25.76, expo-file-system 58.0.14 · ag-ui-agent-spec 0.2.0, pyagentspec 26.3.1, langgraph 1.2.24, wayflowcore 26.1.2 (backend/uv.lock, 2026-12-01) · Node 26.7.0, npm 11 · Windows 11 Pro, Android emulator API 36 x86_64 · docs https://docs.copilotkit.ai/react-native/agent-spec, snapshot 2026-12-01

### [React Native (Quickstart)](https://docs.copilotkit.ai/react-native/agent-spec)

**Minor notes**
- #1 The quickstart only registers a `BuiltInAgent` (`model: "openai:gpt-6-luna"`); the Agent Spec agent server is on the LangGraph / WayFlow pages, which the quickstart never links.

### [Multimodal Attachments](https://docs.copilotkit.ai/react-native/agent-spec/multimodal-attachments)

**Dev blockers**

**#2 Attached files never reach the Agent Spec agent.**
- **Doc:** "You have a working chat and want users to attach files (images, PDFs, audio, video) that the agent can see and respond to."
- **Result (expected):** the file uploads, but the agent answers as if there were no attachment. `ag_ui_agentspec/message_content.py` (`content_to_text`) keeps only text parts: "Every other part (image, audio, video, document ...) is skipped with a warning, because neither runtime can take it." The page has no Agent Spec note.

### [Frontend Tools](https://docs.copilotkit.ai/react-native/agent-spec/frontend-tools) · [Components as Tools](https://docs.copilotkit.ai/react-native/agent-spec/generative-ui/tool-based)

**Dev blockers**

**#3 Tools registered in the app never reach the Agent Spec agent.**
- **Doc:** "The agent can then call it like any other tool, and your app runs it on the device." / "When the agent calls the tool, CopilotKit renders your component in the chat ..."
- **Result (expected):** the agent replies in text; `filter_tasks` / `render_bar_chart` are never called. The HITL Overview page says an Agent Spec frontend tool must be declared as a `ClientTool` in the Agent Spec config; these pages give no Agent Spec agent or `ClientTool` for their tools.

### [State Rendering](https://docs.copilotkit.ai/react-native/agent-spec/generative-ui/state-rendering) · [Shared State](https://docs.copilotkit.ai/react-native/agent-spec/shared-state) · [Render agent state in your app](https://docs.copilotkit.ai/react-native/agent-spec/shared-state/rendering-in-app) · [State Streaming](https://docs.copilotkit.ai/react-native/agent-spec/shared-state/streaming)

**Dev blockers**

**#4 Render agent state in your app: the agent does not act on the state the app writes.** State Rendering, Shared State and State Streaming are N/A: those pages say shared state is not available for Agent Spec (not tested, no clip).
- **Doc:** "It has no shared-state sync, so the useAgent state patterns on this page are not available for Agent Spec." (State Rendering, Shared State); "Not available for agent-spec yet" (State Streaming). Render agent state in your app has no such note: "the agent reads it on its next turn".
- **Result (expected):** the UI renders, but agent state never updates (progress stays "Idle", notes card and document stay empty), and the agent does not act on state the app writes. State Rendering also needs a `researcher` agent the page never shows.

### [Agent Read-Only Context](https://docs.copilotkit.ai/react-native/agent-spec/shared-state/agent-readonly)

**Dev blockers**

**#5 `useAgentContext` values never reach the Agent Spec agent.**
- **Doc:** "Sent to the agent with every run. ... The setup above shows the code for your framework." There is no setup for Agent Spec on the page.
- **Result (expected):** asked "What is my name?", the agent does not know it. The adapter forwards no `RunAgentInput.context` to the Agent Spec runtimes.

### [HITL Overview](https://docs.copilotkit.ai/react-native/agent-spec/human-in-the-loop)

**Minor notes**
- #6 The Agent Spec step's frontend snippet (`page.tsx`) is React web code: `@copilotkit/react-core/v2`, `<div>`, `<button onClick>`. It cannot run in a React Native app; the page's Pattern 1 (`src/MeetingApproval.tsx`) is the React Native version. The page also never shows the `Agent` the `ClientTool` is added to.

### [Pausing the Agent for Input](https://docs.copilotkit.ai/react-native/agent-spec/human-in-the-loop/useInterrupt)

**Dev blockers**

**#7 Missing code: `App.tsx` imports `./src/MeetingChat`, which the page never shows, and Agent Spec has no interrupts.**
- **Doc:** `import { MeetingChat } from "./src/MeetingChat";` (App.tsx). The HITL Overview says "Agent Spec agents have no interrupts, so `useInterrupt` does not apply."
- **Result (expected):** with a stand-in `MeetingChat` (page's `ApprovalPanel` + `CopilotChat`, `ADDED:`), the approval panel never shows.

### [Governed Action Approval UI](https://docs.copilotkit.ai/react-native/agent-spec/human-in-the-loop/governed-actions)

**Dev blockers**

**#8 Only LangChain Python backend code for the approval.**
- **Doc:** "In a LangChain Python agent, the tool calls interrupt() with the action and checks the resume value:" (said "LangGraph" until the 2026-12-04 doc rename) followed by a `langchain_core.tools` agent. No Agent Spec agent and no `ClientTool` for `approve_governed_action`.
- **Result (expected):** no approval card shows on Agent Spec.

### [Agent Spec LangGraph Integration with AG-UI](https://docs.copilotkit.ai/react-native/agent-spec/langgraph) · [Agent Spec WayFlow Integration with AG-UI](https://docs.copilotkit.ai/react-native/agent-spec/wayflow)

**Minor notes**
- #9 `backend/app.py` reads `agent.json`, which neither page gives (harness: `backend/make_agent_json.py`, `ADDED:`); the UI step is Next.js only ("open http://localhost:3000", `pnpm dev`) on a React Native page.
