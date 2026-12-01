// Doc: https://docs.copilotkit.ai/react-native/agent-spec/generative-ui/state-rendering (App.tsx, verbatim except runtimeUrl)
import { View } from "react-native";
import { CopilotKitProvider } from "@copilotkit/react-native/headless";
import { CopilotChat } from "@copilotkit/react-native/components";
import { ResearchProgress } from "./src/ResearchProgress";

// CHANGED: doc has "http://localhost:8200/api/copilotkit"; per-page runtime on :8332 via the emulator alias.
const runtimeUrl = "http://10.0.2.2:8332/api/state-rendering/copilotkit";

export default function App() {
  return (
    <CopilotKitProvider runtimeUrl={runtimeUrl}>
      <View style={{ flex: 1 }}>
        <ResearchProgress />
        <CopilotChat agentName="researcher" />
      </View>
    </CopilotKitProvider>
  );
}
