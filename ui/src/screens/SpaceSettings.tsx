import { useState } from "react";
import type { Osdk } from "@osdk/client";
import { archiveSpace, deleteSpace, updateSpace, type Space } from "@yoro/osdk";
import { nowIso, useAction } from "../awai-osdk/osdk.js";
import { Dialog, Field } from "../awai-osdk/ui.js";
import type { YoroData } from "../App.js";

type SpaceObj = Osdk.Instance<Space>;

export function SettingsDialog(props: { space: SpaceObj; data: YoroData; onClose: () => void; onDeleted: () => void }) {
  const s = props.space;
  const [name, setName] = useState(String(s.displayName ?? ""));
  const [description, setDescription] = useState(String(s.description ?? ""));
  const update = useAction(updateSpace);
  const archive = useAction(archiveSpace);
  const del = useAction(deleteSpace);
  const active = s.state === "active";
  async function save() {
    const changes: Record<string, unknown> = {};
    if (name !== String(s.displayName ?? "")) changes.displayName = name;
    if (description !== String(s.description ?? "")) changes.description = description;
    if (await update.run({ objectToModifyParameter: s.spaceId, ...changes, updatedAt: nowIso() }, "設定を保存しました。")) props.onClose();
  }
  return (
    <Dialog
      title="スペースの設定"
      onClose={props.onClose}
      footer={
        active ? (
          <button type="button" className="awai-button awai-button--primary" onClick={() => void save()}>
            保存
          </button>
        ) : undefined
      }
    >
      <Field label="名前">{(id) => <input id={id} value={name} disabled={!active} maxLength={120} onChange={(e) => setName(e.target.value)} />}</Field>
      <Field label="説明">{(id) => <textarea id={id} rows={2} value={description} disabled={!active} onChange={(e) => setDescription(e.target.value)} />}</Field>
      <label>
        <input
          type="checkbox"
          aria-label="外部の人も入れられる"
          checked={s.externalMembersAllowed === true}
          disabled={!active}
          onChange={(e) => void update.run({ objectToModifyParameter: s.spaceId, externalMembersAllowed: e.target.checked, updatedAt: nowIso() }, e.target.checked ? "外部の人も入れられるようにしました。" : "外部の人を入れない設定にしました。")}
        />
        外部の人も入れられる
      </label>
      <div className="kit-row">
        {active ? (
          <button type="button" className="awai-button awai-button--text" onClick={() => void archive.run({ objectToModifyParameter: s.spaceId, state: "archived", updatedAt: nowIso(), archivedAt: nowIso() }, "アーカイブしました。")}>
            アーカイブする
          </button>
        ) : (
          <>
            <button type="button" className="awai-button awai-button--text" onClick={() => void archive.run({ objectToModifyParameter: s.spaceId, state: "active", updatedAt: nowIso() }, "アーカイブから戻しました。")}>
              アーカイブから戻す
            </button>
            <button type="button" className="awai-button awai-button--text" onClick={async () => (await del.run({ objectToDeleteParameter: s.spaceId }, "スペースを削除しました。")) && props.onDeleted()}>
              スペースを削除
            </button>
          </>
        )}
      </div>
    </Dialog>
  );
}
