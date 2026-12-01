// ADDED: the page's App.tsx imports MeetingChat from ./src/MeetingChat, but the page never shows
// that file (and no Agent Spec agent that interrupts). Stand-in: the page's ApprovalPanel + the prebuilt chat.
import { View } from "react-native";
import { CopilotChat } from "@copilotkit/react-native/components";
import { ApprovalPanel } from "./ApprovalPanel";

export function MeetingChat() {
  return (
    <View style={{ flex: 1 }}>
      <ApprovalPanel />
      <CopilotChat />
    </View>
  );
}
