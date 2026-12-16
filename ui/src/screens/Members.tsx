import { useState } from "react";
import type { Osdk } from "@osdk/client";
import { addMember, deleteMember, leaveSpace, updateMember, type Space } from "@yoro/osdk";
import { newId, nowIso, useAction, useAwai, useFunction, useOpenApp } from "../awai-osdk/osdk.js";
import { openFailureText } from "../awai-osdk/host.js";
import { ConsentDialog, Dialog, Field, type ConsentGrant } from "../awai-osdk/ui.js";
import { tierOf } from "../consent-tier.js";
import { AUDIENCE_JA, NOTIFY_JA, ROLE_JA, STATE_JA, type MemberAudience } from "../lib.js";
import { MY_PERSON_ID } from "../runtime.js";
import type { YoroData } from "../App.js";

type SpaceObj = Osdk.Instance<Space>;

export function MembersDialog(props: { space: SpaceObj; data: YoroData; labels: Map<string, string>; onClose: () => void }) {
  const { me, host, notify } = useAwai();
  const openApp = useOpenApp();
  const id = props.space.spaceId as string;
  const list = useFunction<Array<{ $primaryKey: string }>>("spaceMembers", { spaceId: id });
  const byId = new Map(props.data.members.map((m) => [m.memberId as string, m]));
  const live = (list.data ?? []).map((r) => byId.get(r.$primaryKey)).filter((m) => m !== undefined);
  const left = props.data.members.filter((m) => m.spaceId === id && m.state === "left");
  const mine = props.data.mine.get(id);
  const iManage = mine?.role === "manager";
  const [audience, setAudience] = useState<MemberAudience>("owned-org");
  const [person, setPerson] = useState<{ personId: string; label: string } | null>(null);
  const add = useAction(addMember);
  const update = useAction(updateMember);
  const leave = useAction(leaveSpace);
  const del = useAction(deleteMember);
  const tier = tierOf(audience);

  async function pick() {
    const r = await host.pickPerson();
    if ("error" in r) {
      if (r.error !== "cancelled") notify(openFailureText("renrakusaki", r.error));
      return;
    }
    setPerson(r);
  }
  async function consented(grant: ConsentGrant) {
    const p = person!;
    setPerson(null);
    await add.run(
      {
        memberId: newId("member"),
        spaceId: id,
        memberKind: "human",
        personId: p.personId,
        role: "member",
        state: audience === "owned-org" ? "joined" : "invited",
        audience,
        actorKind: "human",
        ownerConfirmed: grant.ownerConfirmed,
        ...(tier === "explicit-per-operation" || tier === "owner-only" ? { consentRecordDigest: grant.consentRecordDigest, consentExpiresAt: grant.consentExpiresAt } : {}),
        invitedByHandle: me,
        createdAt: nowIso(),
      },
      audience === "owned-org" ? `${p.label || "選んだ人"}をメンバーに入れました。` : `${p.label || "選んだ人"}への招待を記録しました。届けるのは Awai の共有機能です。`,
    );
  }

  const row = (m: (typeof live)[number]) => {
    const label = props.labels.get(m.memberId as string) ?? "メンバー";
    const isMe = m.personId === MY_PERSON_ID;
    return (
      <li key={m.memberId} className="kit-row">
        <span className="kit-grow">
          {label}
          <span className="awai-caption awai-muted">
            {" "}
            {ROLE_JA[m.role as keyof typeof ROLE_JA]}・{STATE_JA[m.state as keyof typeof STATE_JA]}
            {m.audience !== "owned-org" ? "・外部" : ""}
          </span>
        </span>
        {m.personId && !isMe ? (
          <button type="button" className="awai-button awai-button--text" aria-label={`${label}を連絡先アプリで見る`} onClick={() => void openApp({ app: "renrakusaki", objectType: "Person", primaryKey: m.personId as string })}>
            連絡先
          </button>
        ) : null}
        {iManage && !isMe && m.state !== "left" && m.memberKind === "human" ? (
          <button type="button" className="awai-button awai-button--text" aria-label={`${label}を${m.role === "manager" ? "メンバー" : "管理者"}にする`} onClick={() => void update.run({ objectToModifyParameter: m.memberId, role: m.role === "manager" ? "member" : "manager", updatedAt: nowIso() }, "役割を変えました。")}>
            {m.role === "manager" ? "メンバーにする" : "管理者にする"}
          </button>
        ) : null}
        {(iManage || isMe) && m.state !== "left" ? (
          <button type="button" className="awai-button awai-button--text" aria-label={isMe ? "このスペースを抜ける" : `${label}を外す`} onClick={() => void leave.run({ objectToModifyParameter: m.memberId, state: "left", updatedAt: nowIso() }, isMe ? "スペースを抜けました。" : `${label}を外しました。`)}>
            {isMe ? "抜ける" : "外す"}
          </button>
        ) : null}
      </li>
    );
  };

  return (
    <Dialog title="メンバー" onClose={props.onClose}>
      <ul className="kit-list" aria-label="メンバーの一覧">
        {live.map(row)}
      </ul>
      {mine && mine.state === "joined" ? (
        <Field label="わたしへの通知">
          {(fid) => (
            <select id={fid} value={(mine.notificationLevel as string) ?? "all"} onChange={(e) => void update.run({ objectToModifyParameter: mine.memberId, notificationLevel: e.target.value, updatedAt: nowIso() }, "通知の設定を変えました。")}>
              {Object.entries(NOTIFY_JA).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          )}
        </Field>
      ) : null}
      {mine?.state === "joined" && props.space.state === "active" ? (
        <div className="kit-row">
          <Field label="入れる人の範囲">
            {(fid) => (
              <select id={fid} value={audience} onChange={(e) => setAudience(e.target.value as MemberAudience)}>
                {(Object.keys(AUDIENCE_JA) as MemberAudience[]).map((a) => (
                  <option key={a} value={a} disabled={a !== "owned-org" && props.space.externalMembersAllowed !== true}>
                    {AUDIENCE_JA[a]}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <button type="button" className="awai-button awai-button--tonal" onClick={() => void pick()}>
            連絡先から入れる
          </button>
        </div>
      ) : null}
      {left.length ? (
        <>
          <h3 className="awai-caption">抜けた人</h3>
          <ul className="kit-list">
            {left.map((m) => (
              <li key={m.memberId} className="kit-row">
                <span className="kit-grow awai-muted">{props.labels.get(m.memberId as string)}</span>
                <button type="button" className="awai-button awai-button--text" aria-label={`${props.labels.get(m.memberId as string)}の記録を削除`} onClick={() => void del.run({ objectToDeleteParameter: m.memberId }, "メンバーの記録を削除しました。")}>
                  記録を削除
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      {person ? (
        <ConsentDialog
          title={audience === "owned-org" ? "メンバーに入れる" : "外部の人を招待する"}
          tier={tier}
          recipient={person.label || "選んだ人"}
          what={`スペース「${(props.space.displayName as string | undefined) || "チャット"}」のメッセージを読み書きできるようになります。`}
          subject={{ action: "add-member", audience, target: id }}
          onCancel={() => setPerson(null)}
          onConsent={consented}
        />
      ) : null}
    </Dialog>
  );
}
