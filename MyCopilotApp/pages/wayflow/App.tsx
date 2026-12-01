// CHANGED: the WayFlow page's UI step is "npx copilotkit@latest create" / the Next.js starter and says to follow
// the quickstart. For React Native that is the quickstart app (App.tsx + src/ChatScreen.tsx), pointed at this
// page's backend/app.py instead of the quickstart's built-in agent.
import { CopilotKitProvider } from "@copilotkit/react-native/headless";
import { ChatScreen } from "../../src/ChatScreen";

// CHANGED: per-page runtime on :8332 via the emulator alias (quickstart runtime -> WayFlow agent on :8333/wayflow/).
const runtimeUrl = "http://10.0.2.2:8332/api/wayflow/copilotkit";

export default function App() {
  return (
    <CopilotKitProvider runtimeUrl={runtimeUrl}>
      <ChatScreen />
    </CopilotKitProvider>
  );
}
