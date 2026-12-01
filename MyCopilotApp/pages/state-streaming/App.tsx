// CHANGED: the page shows src/DocumentView.tsx only and says the app side "is the same as any other
// shared-state subscription". This root (provider + DocumentView + the prebuilt chat) is the tester's
// wiring, same shape as the Shared State page's App.tsx.
import { View } from "react-native";
import { CopilotKitProvider } from "@copilotkit/react-native/headless";
import { CopilotChat } from "@copilotkit/react-native/components";
import { DocumentView } from "./src/DocumentView";

// CHANGED: per-page runtime on :8332 via the emulator alias.
const runtimeUrl = "http://10.0.2.2:8332/api/state-streaming/copilotkit";

export default function App() {
  return (
    <CopilotKitProvider runtimeUrl={runtimeUrl}>
      <View style={{ flex: 1 }}>
        <DocumentView />
        <CopilotChat />
      </View>
    </CopilotKitProvider>
  );
}
