import { useMemo, useState } from "react";
import { useOsdkObjects } from "@osdk/react";
import { Member, Mention, Message, Reaction, Space, Thread, addMember, createSpace } from "@yoro/osdk";
import { newId, nowIso, useAction, useFunction, useIncoming, useAwai } from "./awai-osdk/osdk.js";
import { AppBar, BottomNav, Dialog, Empty, Field, formatDate, type NavItem } from "./awai-osdk/ui.js";
import { SPACE_TYPE_JA, type SpaceType } from "./lib.js";
import { MY_PERSON_ID } from "./runtime.js";
import { SpaceView } from "./screens/SpaceView.js";
import { SampleDataButton } from "./screens/SampleData.js";

type Tab = "chats" | "mentions" | "search";
interface Ref {
  $primaryKey: string;
}

/** Lists every screen reads; the observable client shares one cached copy of each. */
export function useYoroObjects() {
  const spaces = useOsdkObjects(Space, { pageSize: 1000 });
  const members = useOsdkObjects(Member, { pageSize: 10000 });
  const threads = useOsdkObjects(Thread, { pageSize: 10000 });
  const messages = useOsdkObjects(Message, { pageSize: 20000 });
  const reactions = useOsdkObjects(Reaction, { pageSize: 20000 });
  const mentions = useOsdkObjects(Mention, { pageSize: 20000 });
  return useMemo(() => {
    const all = members.data ?? [];
    const mine = new Map(all.filter((m) => m.personId === MY_PERSON_ID && m.state !== "left").map((m) => [m.spaceId as string, m]));
    return {
      spaces: spaces.data ?? [],
      spaceById: new Map((spaces.data ?? []).map((s) => [s.spaceId as string, s])),
      members: all,
      mine,
      threads: threads.data ?? [],
      messages: messages.data ?? [],
      messageById: new Map((messages.data ?? []).map((m) => [m.messageId as string, m])),
      reactions: reactions.data ?? [],
      mentions: mentions.data ?? [],
      loading: spaces.isLoading && !spaces.data,
    };
  }, [spaces.data, spaces.isLoading, members.data, threads.data, messages.data, reactions.data, mentions.data]);
}
export type YoroData = ReturnType<typeof useYoroObjects>;

/** How members are shown: わたし, then people numbered in the order they joined; agents by handle. */
export function memberLabels(data: YoroData, spaceId: string): Map<string, string> {
  const m = new Map<string, string>();
  let n = 0;
  for (const x of data.members.filter((y) => y.spaceId === spaceId).sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)))) {
    m.set(x.memberId as string, x.personId === MY_PERSON_ID ? "わたし" : x.memberKind === "agent" ? `エージェント ${x.agentHandle}` : `メンバー ${++n}`);
  }
  return m;
}

export function App() {
  const { me, notify } = useAwai();
  const data = useYoroObjects();
  const [tab, setTab] = useState<Tab>("chats");
  const [open, setOpen] = useState<{ spaceId: string; threadId?: string } | null>(null);
  const [creating, setCreating] = useState(false);
  const [q, setQ] = useState("");
  const unread = useFunction<Array<{ space: Ref; unread: number; lastMessageAt: string }>>("unreadSpaces", { personId: MY_PERSON_ID });
  const mentioned = useFunction<Ref[]>("mentionsOfMe", { personId: MY_PERSON_ID }, tab === "mentions");
  const found = useFunction<Ref[]>("searchMessages", { personId: MY_PERSON_ID, text: q.trim() }, tab === "search" && q.trim().length > 0);

  useIncoming((ref) => {
    if (ref.objectType === "Space") setOpen({ spaceId: ref.primaryKey });
    else if (ref.objectType === "Message") {
      const m = data.messageById.get(ref.primaryKey);
      if (m) setOpen({ spaceId: m.spaceId as string, threadId: m.threadId as string | undefined });
      else notify("開こうとしたメッセージが見つかりません。");
    } else notify("この内容はよろでは開けません。");
  });

  const space = open ? data.spaceById.get(open.spaceId) : undefined;
  if (open && space) return <SpaceView space={space} data={data} threadId={open.threadId} onThread={(threadId) => setOpen({ spaceId: open.spaceId, threadId })} onBack={() => setOpen(open.threadId ? { spaceId: open.spaceId } : null)} />;

  const unreadBy = new Map((unread.data ?? []).map((u) => [u.space.$primaryKey, u.unread]));
  const lastAt = (id: string) => data.messages.filter((m) => m.spaceId === id).reduce((a, m) => (String(m.createdAt) > a ? String(m.createdAt) : a), "");
  const mySpaces = data.spaces.filter((s) => data.mine.has(s.spaceId as string)).sort((a, b) => lastAt(b.spaceId as string).localeCompare(lastAt(a.spaceId as string)));
  const totalUnread = [...unreadBy.values()].reduce((a, b) => a + b, 0);
  const nav: NavItem<Tab>[] = [
    { id: "chats", label: "チャット", badge: totalUnread || undefined },
    { id: "mentions", label: "メンション" },
    { id: "search", label: "検索" },
  ];
  const spaceName = (s: (typeof mySpaces)[number]) => (s.displayName as string | undefined) || SPACE_TYPE_JA[s.spaceType as SpaceType];
  const messageRow = (r: Ref) => {
    const m = data.messageById.get(r.$primaryKey);
    const s = m ? data.spaceById.get(m.spaceId as string) : undefined;
    if (!m || !s) return null;
    return (
      <li key={r.$primaryKey}>
        <button type="button" className="awai-card kit-item" onClick={() => setOpen({ spaceId: s.spaceId as string, threadId: m.threadId as string | undefined })}>
          <span className="kit-item-main">
            <strong>{spaceName(s)}</strong>
            <span>{m.text}</span>
            <span className="awai-caption awai-muted">{formatDate(m.createdAt as string)}</span>
          </span>
        </button>
      </li>
    );
  };

  return (
    <div className="kit-root">
      <AppBar title="よろ" />
      <main className="kit-main">
        {tab === "chats" ? (
          <>
            <h2 className="kit-section-title">スペースとチャット</h2>
            {!data.loading && mySpaces.length === 0 ? (
              <Empty title="まだチャットはありません">
                <p className="awai-muted">右下の「新しいチャット」から始められます。</p>
                <SampleDataButton />
              </Empty>
            ) : null}
            <ul className="kit-list" aria-label="スペースとチャット">
              {mySpaces.map((s) => {
                const n = unreadBy.get(s.spaceId as string) ?? 0;
                const invited = data.mine.get(s.spaceId as string)?.state === "invited";
                return (
                  <li key={s.spaceId}>
                    <button type="button" className={`awai-card kit-item${n ? " yoro-unread" : ""}`} onClick={() => setOpen({ spaceId: s.spaceId as string })} aria-label={`${spaceName(s)}${n ? `、未読 ${n} 件` : ""}${invited ? "、招待されています" : ""}${s.state === "archived" ? "、アーカイブ済み" : ""}`}>
                      <span className="kit-item-main">
                        <strong>{spaceName(s)}</strong>
                        <span className="awai-caption awai-muted">
                          {SPACE_TYPE_JA[s.spaceType as SpaceType]}
                          {s.state === "archived" ? "・アーカイブ済み" : ""}
                          {invited ? "・招待されています" : ""}
                        </span>
                      </span>
                      {n ? <span className="kit-badge">{n}</span> : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        ) : null}
        {tab === "mentions" ? (
          <>
            <h2 className="kit-section-title">あなたへのメンション</h2>
            {(mentioned.data ?? []).length === 0 ? <p className="awai-muted">メンションはありません。</p> : <ul className="kit-list">{(mentioned.data ?? []).map(messageRow)}</ul>}
          </>
        ) : null}
        {tab === "search" ? (
          <>
            <Field label="メッセージを検索">{(id) => <input id={id} type="search" value={q} onChange={(e) => setQ(e.target.value)} />}</Field>
            {q.trim() ? <ul className="kit-list" aria-label="検索結果">{(found.data ?? []).map(messageRow)}</ul> : null}
          </>
        ) : null}
      </main>
      {tab === "chats" ? (
        <button type="button" className="awai-button awai-button--primary kit-fab" onClick={() => setCreating(true)}>
          ＋ 新しいチャット
        </button>
      ) : null}
      <BottomNav items={nav} current={tab} onSelect={setTab} label="画面の切り替え" />
      {creating ? (
        <NewSpace
          me={me}
          onClose={() => setCreating(false)}
          onCreated={(spaceId) => {
            setCreating(false);
            setOpen({ spaceId });
          }}
        />
      ) : null}
    </div>
  );
}

function NewSpace(props: { me: string; onClose: () => void; onCreated: (spaceId: string) => void }) {
  const [type, setType] = useState<Exclude<SpaceType, "agent-chat">>("space");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [threaded, setThreaded] = useState(true);
  const [outside, setOutside] = useState(false);
  const create = useAction(createSpace);
  const join = useAction(addMember);
  async function save() {
    const spaceId = newId("space");
    const t = nowIso();
    const ok = await create.run({
      spaceId,
      spaceType: type,
      ...(name.trim() ? { displayName: name } : {}),
      ...(description.trim() ? { description } : {}),
      threaded: type === "direct-message" ? false : threaded,
      externalMembersAllowed: outside,
      createdByHandle: props.me,
      createdAt: t,
    });
    if (!ok) return;
    // The person who makes a space manages it.
    if (await join.run({ memberId: newId("member"), spaceId, memberKind: "human", personId: MY_PERSON_ID, role: "manager", state: "joined", audience: "owned-org", actorKind: "human", ownerConfirmed: false, invitedByHandle: props.me, createdAt: t }, "作りました。")) props.onCreated(spaceId);
  }
  return (
    <Dialog
      title="新しいチャット"
      onClose={props.onClose}
      footer={
        <>
          <button type="button" className="awai-button awai-button--text" onClick={props.onClose}>
            やめる
          </button>
          <button type="button" className="awai-button awai-button--primary" disabled={create.isPending} onClick={() => void save()}>
            作る
          </button>
        </>
      }
    >
      <Field label="種類">
        {(id) => (
          <select id={id} value={type} onChange={(e) => setType(e.target.value as typeof type)}>
            <option value="space">{SPACE_TYPE_JA.space}</option>
            <option value="group-chat">{SPACE_TYPE_JA["group-chat"]}</option>
            <option value="direct-message">{SPACE_TYPE_JA["direct-message"]}</option>
          </select>
        )}
      </Field>
      <Field label={type === "space" ? "名前" : "名前（なくてもかまいません）"}>{(id) => <input id={id} value={name} maxLength={120} onChange={(e) => setName(e.target.value)} />}</Field>
      {type === "space" ? <Field label="説明">{(id) => <textarea id={id} rows={2} value={description} onChange={(e) => setDescription(e.target.value)} />}</Field> : null}
      {type !== "direct-message" ? (
        <label>
          <input type="checkbox" aria-label="スレッドで話す" checked={threaded} onChange={(e) => setThreaded(e.target.checked)} />
          スレッドで話す
        </label>
      ) : null}
      <label>
        <input type="checkbox" aria-label="外部の人も入れられるようにする" checked={outside} onChange={(e) => setOutside(e.target.checked)} />
        外部の人も入れられるようにする
      </label>
    </Dialog>
  );
}
