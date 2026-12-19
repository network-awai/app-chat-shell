import { YoroScreen, type ScreenState } from "./YoroScreen.js";

const meta = {
  title: "Yoro/YoroScreen",
  component: YoroScreen,
  args: { forcedState: "empty" as ScreenState },
  parameters: { layout: "fullscreen" },
};
export default meta;

const states: ScreenState[] = ["loading", "empty", "denied", "error", "stale", "unknown"];

export const AllStates = {
  render: () => (
    <div>
      {states.map((state) => (
        <div key={state} data-awai-theme="light" data-state={state}>
          <YoroScreen forcedState={state} />
        </div>
      ))}
    </div>
  ),
};

export const LightAndDark = {
  render: () => (
    <div>
      {(["light", "dark"] as const).flatMap((theme) =>
        states.map((state) => (
          <div key={`${theme}-${state}`} data-awai-theme={theme} data-state={state}>
            <YoroScreen forcedState={state} />
          </div>
        )),
      )}
    </div>
  ),
};
