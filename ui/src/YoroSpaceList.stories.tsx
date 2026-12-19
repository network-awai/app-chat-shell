import { Card, Heading } from "@awai/ui/react";
import type { ScreenState } from "./YoroScreen.js";

const meta = { title: "Yoro/YoroSpaceList", component: Card, parameters: { layout: "padded" } };
export default meta;
const states: ScreenState[] = ["loading", "empty", "denied", "error", "stale", "unknown"];

export const LightAndDark = {
  render: () => (
    <div>
      {(["light", "dark"] as const).flatMap((theme) =>
        states.map((state) => (
          <div key={`${theme}-${state}`} data-awai-theme={theme} data-state={state}>
            <Card><Heading level={2}>スペースとチャット</Heading><p>{state}</p></Card>
          </div>
        )),
      )}
    </div>
  ),
};
