import { useState } from "react";
import { useObservableClient, useOsdkObjects } from "@osdk/react";
import { Space } from "@yoro/osdk";
import { actionErrorText, useAwai } from "../awai-osdk/osdk.js";
import { SAMPLE_SPACE_ID, sampleSteps } from "../seed.js";

/** Fill Yoro with synthetic sample data, through the same OSDK actions as the screens. */
export function SampleDataButton() {
  const client = useObservableClient();
  const { me, notify } = useAwai();
  const sample = useOsdkObjects(Space, { where: { spaceId: SAMPLE_SPACE_ID } });
  const [busy, setBusy] = useState(false);
  if ((sample.isLoading && !sample.data) || (sample.data?.length ?? 0) > 0) return null;
  return (
    <button
      type="button"
      className="awai-button awai-button--tonal"
      disabled={busy}
      aria-busy={busy}
      onClick={async () => {
        setBusy(true);
        try {
          for (const [def, params] of sampleSteps(me)) await client.applyAction(def as never, params as never);
          notify("例のチャットを入れました。");
        } catch (err) {
          notify(actionErrorText(err));
        } finally {
          setBusy(false);
        }
      }}
    >
      例のチャットを入れて試す
    </button>
  );
}
