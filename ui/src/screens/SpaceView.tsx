import { useEffect, useState } from "react";
import type { Osdk } from "@osdk/client";
import {
  addMention,
  addReaction,
  deleteMessage,
  deleteThread,
  editMessage,
  markSpaceRead,
  postMessage,
  removeMention,
  removeReaction,
  revokeMessage,
  startThread,
  updateMember,
  type Space,
} from "@yoro/osdk";
import { newId, nowIso, useAction, useFunction } from "../awai-osdk/osdk.js";
import { AppBar, formatDate } from "../awai-osdk/ui.js";
import { REACTIONS, SPACE_TYPE_JA, type SpaceType } from "../lib.js";
import { memberLabels, type YoroData } from "../App.js";
import { MembersDialog } from "./Members.js";
import { SettingsDialog } from "./SpaceSettings.js";

type SpaceObj = Osdk.Instance<Space>;
type Msg = YoroData["messages"][number];

export function SpaceView(props: { space: SpaceObj; data: YoroData; threadId?: string; onThread: (threadId: string) => void; onBack: () => void }) {
  const s = props.space;
  const id = s.spaceId as string;
  const me = props.data.mine.get(id);
  const labels = memberLabels(props.data, id);
  const [panel, setPanel] = useState<"members" | "settings" | null>(null);
  const read = useAction(markSpaceRead);
  const join = useAction(updateMember);
  const title = (s.displayName as string | undefined) || SPACE_TYPE_JA[s.spaceType as SpaceType];
  const thread = props.threadId ? props.data.threads.find((t) => t.threadId === props.threadId) : undefined;

  // Opening a space moves my read position to now when others wrote something new.
  const newest = props.data.messages.filter((m) => m.spaceId === id && m.senderMemberId !== me?.memberId).reduce((a, m) => (String(m.createdAt) > a ? String(m.createdAt) : a), "");
  useEffect(() => {
    if (me?.state === "joined" && newest && (!me.lastReadAt || newest > String(me.lastReadAt))) void read.run({ objectToModifyParameter: me.memberId, lastReadAt: nowIso() });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [me?.memberId, me?.state, newest]);

  return (
    <div className="kit-root">
      <AppBar
        title={thread ? `スレッド：${title}` : title}
        onBack={props.onBack}
        actions={
          <>
            <button type="button" className="awai-button awai-button--text" onClick={() => setPanel("members")}>
              メンバー
            </button>
            <button type="button" className="awai-button awai-button--text" onClick={() => setPanel("settings")}>
              設定
            </button>
          </>
        }
      />
      <main className="kit-main yoro-main">
        {s.state === "archived" ? <p className="awai-status">アーカイブしたスペースです。読むことだけできます。</p> : null}
        {me?.state === "invited" ? (
          <div className="awai-status kit-row">
            <span className="kit-grow">このスペースに招待されています。</span>
            <button type="button" className="awai-button awai-button--primary" onClick={() => void join.run({ objectToModifyParameter: me.memberId, state: "joined", updatedAt: nowIso() }, "参加しました。")}>
              参加する
            </button>
          </div>
        ) : null}
        {thread ? <ThreadMessages threadId={thread.threadId as string} data={props.data} labels={labels} meId={me?.memberId as string | undefined} /> : <TopMessages space={s} data={props.data} labels={labels} meId={me?.memberId as string | undefined} onThread={props.onThread} />}
      </main>
      {me?.state === "joined" && s.state === "active" ? <Composer space={s} data={props.data} labels={labels} meId={me.memberId as string} threadId={thread?.threadId as string | undefined} /> : null}
      {panel === "members" ? <MembersDialog space={s} data={props.data} labels={labels} onClose={() => setPanel(null)} /> : null}
      {panel === "settings" ? <SettingsDialog space={s} data={props.data} onClose={() => setPanel(null)} onDeleted={props.onBack} /> : null}
    </div>
  );
}

function TopMessages(props: { space: SpaceObj; data: YoroData; labels: Map<string, string>; meId?: string; onThread: (id: string) => void }) {
  const id = props.space.spaceId as string;
  const list = props.data.messages.filter((m) => m.spaceId === id && !m.threadId).sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
  if (!list.length) return <p className="awai-muted">まだメッセージはありません。最初のひとことをどうぞ。</p>;
  return (
    <ol className="kit-list yoro-messages" aria-label="メッセージ">
      {list.map((m) => (
        <MessageItem key={m.messageId} m={m} space={props.space} data={props.data} labels={props.labels} meId={props.meId} onThread={props.onThread} />
      ))}
    </ol>
  );
}

function ThreadMessages(props: { threadId: string; data: YoroData; labels: Map<string, string>; meId?: string }) {
  const msgs = useFunction<Array<{ $primaryKey: string }>>("threadMessages", { threadId: props.threadId });
  const del = useAction(deleteThread);
  const list = (msgs.data ?? []).map((r) => props.data.messageById.get(r.$primaryKey)).filter((m) => m !== undefined);
  const space = list[0] ? props.data.spaceById.get(list[0].spaceId as string) : undefined;
  return (
    <>
      <ol className="kit-list yoro-messages" aria-label="スレッドのメッセージ">
        {space ? list.map((m, i) => <MessageItem key={m.messageId} m={m} space={space} data={props.data} labels={props.labels} meId={props.meId} root={i === 0} />) : null}
      </ol>
      {list.length === 1 ? (
        <button type="button" className="awai-button awai-button--text" onClick={() => void del.run({ objectToDeleteParameter: props.threadId }, "スレッドを削除しました。")}>
          返信のないスレッドを削除
        </button>
      ) : null}
    </>
  );
}

function MessageItem(props: { m: Msg; space: SpaceObj; data: YoroData; labels: Map<string, string>; meId?: string; onThread?: (id: string) => void; root?: boolean }) {
  const m = props.m;
  const mid = m.messageId as string;
  const mine = m.senderMemberId === props.meId;
  const revoked = m.state === "revoked";
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(String(m.text ?? ""));
  const [picking, setPicking] = useState(false);
  const react = useAction(addReaction);
  const unreact = useAction(removeReaction);
  const edit = useAction(editMessage);
  const revoke = useAction(revokeMessage);
  const del = useAction(deleteMessage);
  const start = useAction(startThread);
  const unmention = useAction(removeMention);
  const reactions = props.data.reactions.filter((r) => r.messageId === mid);
  const mentions = props.data.mentions.filter((x) => x.messageId === mid);
  const thread = props.data.threads.find((t) => t.rootMessageId === mid);
  const replies = thread ? props.data.messages.filter((x) => x.threadId === thread.threadId).length : 0;
  const sender = props.labels.get(m.senderMemberId as string) ?? "だれか";
  const active = props.space.state === "active" && !!props.meId;
  const byEmoji = new Map<string, typeof reactions>();
  for (const r of reactions) byEmoji.set(r.emoji as string, [...(byEmoji.get(r.emoji as string) ?? []), r]);

  async function toggle(emoji: string) {
    setPicking(false);
    const own = reactions.find((r) => r.emoji === emoji && r.memberId === props.meId);
    if (own) await unreact.run({ objectToDeleteParameter: own.reactionId });
    else await react.run({ reactionId: newId("react"), messageId: mid, memberId: props.meId, emoji, createdAt: nowIso() });
  }
  async function openThread() {
    if (thread) return props.onThread?.(thread.threadId as string);
    const threadId = newId("thread");
    if (await start.run({ threadId, spaceId: props.space.spaceId, rootMessageId: mid, startedByMemberId: props.meId, createdAt: nowIso() })) props.onThread?.(threadId);
  }

  return (
    <li className={`yoro-message${mine ? " yoro-mine" : ""}`}>
      <div className="kit-row">
        <strong>{sender}</strong>
        <span className="awai-caption awai-muted">
          {formatDate(m.createdAt as string)}
          {m.state === "edited" ? "（編集済み）" : ""}
        </span>
      </div>
      {editing ? (
        <div className="kit-row">
          <label className="kit-grow">
            <span className="awai-sr-only">メッセージを直す</span>
            <textarea rows={2} value={text} onChange={(e) => setText(e.target.value)} />
          </label>
          <button type="button" className="awai-button awai-button--primary" onClick={async () => (await edit.run({ objectToModifyParameter: mid, text, updatedAt: nowIso() }, "メッセージを直しました。")) && setEditing(false)}>
            保存
          </button>
          <button type="button" className="awai-button awai-button--text" onClick={() => setEditing(false)}>
            やめる
          </button>
        </div>
      ) : (
        <p className={revoked ? "awai-muted" : "yoro-text"}>{revoked ? "このメッセージは取り消されました。" : m.text}</p>
      )}
      {mentions.length ? (
        <div className="kit-row">
          {mentions.map((x) => {
            const who = x.mentionKind === "all" ? "@全員" : `@${props.labels.get(x.mentionedMemberId as string) ?? "メンバー"}`;
            return mine && active ? (
              <button key={x.mentionId} type="button" className="kit-chip" aria-label={`${who}のメンションを外す`} onClick={() => void unmention.run({ objectToDeleteParameter: x.mentionId })}>
                {who} ×
              </button>
            ) : (
              <span key={x.mentionId} className="kit-chip">
                {who}
              </span>
            );
          })}
        </div>
      ) : null}
      {byEmoji.size ? (
        <div className="kit-row" role="group" aria-label="リアクション">
          {[...byEmoji].map(([emoji, rs]) => (
            <button key={emoji} type="button" className="kit-chip" disabled={!active} aria-pressed={rs.some((r) => r.memberId === props.meId)} aria-label={`${emoji} ${rs.length} 人`} onClick={() => void toggle(emoji)}>
              {emoji} {rs.length}
            </button>
          ))}
        </div>
      ) : null}
      {picking ? (
        <div className="kit-row" role="group" aria-label="リアクションを選ぶ">
          {REACTIONS.map((e) => (
            <button key={e} type="button" className="kit-chip" aria-label={`${e}で反応`} onClick={() => void toggle(e)}>
              {e}
            </button>
          ))}
        </div>
      ) : null}
      {active && !revoked ? (
        <div className="kit-row yoro-actions">
          <button type="button" className="awai-button awai-button--text" aria-label={`${sender}のメッセージに反応`} onClick={() => setPicking(!picking)}>
            反応
          </button>
          {props.space.threaded && !props.root && !m.threadId ? (
            <button type="button" className="awai-button awai-button--text" onClick={() => void openThread()}>
              {replies ? `返信 ${replies} 件` : "スレッドで返信"}
            </button>
          ) : null}
          {mine && m.role === "user" ? (
            <>
              <button type="button" className="awai-button awai-button--text" onClick={() => setEditing(true)}>
                直す
              </button>
              <button type="button" className="awai-button awai-button--text" onClick={() => void revoke.run({ objectToModifyParameter: mid, state: "revoked", revokedAt: nowIso() }, "メッセージを取り消しました。")}>
                取り消す
              </button>
            </>
          ) : null}
        </div>
      ) : null}
      {revoked && mine && !reactions.length && !mentions.length && !thread ? (
        <button type="button" className="awai-button awai-button--text" onClick={() => void del.run({ objectToDeleteParameter: mid }, "メッセージを削除しました。")}>
          記録から削除
        </button>
      ) : null}
    </li>
  );
}

function Composer(props: { space: SpaceObj; data: YoroData; labels: Map<string, string>; meId: string; threadId?: string }) {
  const [text, setText] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const post = useAction(postMessage);
  const mention = useAction(addMention);
  const others = props.data.members.filter((m) => m.spaceId === props.space.spaceId && m.state !== "left" && m.memberId !== props.meId);
  const toggle = (k: string) => setPicked(picked.includes(k) ? picked.filter((x) => x !== k) : [...picked, k]);
  async function send() {
    const messageId = newId("msg");
    const t = nowIso();
    if (!(await post.run({ messageId, spaceId: props.space.spaceId, ...(props.threadId ? { threadId: props.threadId } : {}), senderMemberId: props.meId, role: "user", text, createdAt: t }))) return;
    for (const k of picked) await mention.run(k === "all" ? { mentionId: newId("mention"), messageId, mentionKind: "all", createdAt: t } : { mentionId: newId("mention"), messageId, mentionKind: "member", mentionedMemberId: k, createdAt: t });
    setText("");
    setPicked([]);
  }
  return (
    <form
      className="yoro-composer"
      aria-label="メッセージを書く"
      onSubmit={(e) => {
        e.preventDefault();
        if (text.trim()) void send();
      }}
    >
      {others.length ? (
        <div className="kit-row" role="group" aria-label="メンションする相手">
          <button type="button" className="kit-chip" aria-pressed={picked.includes("all")} onClick={() => toggle("all")}>
            @全員
          </button>
          {others.map((m) => (
            <button key={m.memberId} type="button" className="kit-chip" aria-pressed={picked.includes(m.memberId as string)} onClick={() => toggle(m.memberId as string)}>
              @{props.labels.get(m.memberId as string)}
            </button>
          ))}
        </div>
      ) : null}
      <div className="kit-row">
        <label className="kit-grow">
          <span className="awai-sr-only">{props.threadId ? "スレッドに返信" : "メッセージ"}</span>
          <textarea rows={2} value={text} placeholder={props.threadId ? "スレッドに返信" : "メッセージ"} onChange={(e) => setText(e.target.value)} />
        </label>
        <button type="submit" className="awai-button awai-button--primary" disabled={!text.trim() || post.isPending}>
          送る
        </button>
      </div>
    </form>
  );
}
