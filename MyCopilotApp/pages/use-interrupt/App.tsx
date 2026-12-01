// Doc: https://docs.copilotkit.ai/react-native/agent-spec/human-in-the-loop/useInterrupt (App.tsx, verbatim except runtimeUrl)
import { CopilotKitProvider } from "@copilotkit/react-native/headless";
import { MeetingChat } from "./src/MeetingChat";

// CHANGED: doc has "http://localhost:8200/api/copilotkit"; per-page runtime on :8332 via the emulator alias.
const runtimeUrl = "http://10.0.2.2:8332/api/use-interrupt/copilotkit";

export default function App() {
  return (
    <CopilotKitProvider runtimeUrl={runtimeUrl}>
      <MeetingChat />
    </CopilotKitProvider>
  );
}
