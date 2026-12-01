// Doc: https://docs.copilotkit.ai/react-native/agent-spec/human-in-the-loop, step "Create a frontend
// human-in-the-loop tool" (page.tsx, verbatim). It is React web code (@copilotkit/react-core/v2, <div>,
// <button>), so it cannot run in the React Native app and is not mounted; the app uses the page's
// React Native Pattern 1 (src/MeetingApproval.tsx) instead.
// @ts-nocheck -- CHANGED: web-only package, not installed in the React Native app
import { useHumanInTheLoop } from "@copilotkit/react-core/v2"
import { z } from "zod"

export function Page() {
  // ...

  useHumanInTheLoop({
    name: "offerOptions",
    description: "Give the user a choice between two options and have them select one.",
    parameters: z.object({
      option_1: z.string().describe("The first option"),
      option_2: z.string().describe("The second option"),
    }),
    render: ({ args, respond }) => {
      if (!respond) return <></>;
      return (
        <div>
          <button onClick={() => respond(`${args.option_1} was selected`)}>{args.option_1}</button>
          <button onClick={() => respond(`${args.option_2} was selected`)}>{args.option_2}</button>
        </div>
      );
    },
  });

  // ...
}
