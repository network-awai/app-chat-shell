// Query types (Functions) for Yoro: the questions the Google Chat-style UI asks of the store.
// "Me" is a renrakusaki Person id; a person has one Member record per space.
import { defineQuery, ms, type QueryType, type Row, type StoreView } from "./ontology-runtime.mts";

const listOf = <T,>(of: T) => ({ type: "list", of }) as const;
const MESSAGE = { type: "object", objectType: "Message" } as const;
const chrono = (a: Row, b: Row) => ms(a.createdAt) - ms(b.createdAt) || String(a.messageId).localeCompare(String(b.messageId));
const myMemberships = (v: StoreView, personId: string) => v.list("Member").filter((m) => m.personId === personId && m.state === "joined");

export const unreadSpaces = defineQuery({
  apiName: "unreadSpaces",
  displayName: "Unread spaces",
  description: "Active spaces where others posted after my read position, with the unread count; most recent activity first. Muted spaces count only mentions.",
  parameters: { personId: { dataType: { type: "string" }, required: true } },
  output: listOf({ type: "struct", fields: { space: { type: "object", objectType: "Space" }, unread: { type: "integer" }, lastMessageAt: { type: "timestamp" } } }),
  run(v, p: { personId: string }) {
    const out: Array<{ space: Row; unread: number; lastMessageAt: string }> = [];
    for (const me of myMemberships(v, p.personId)) {
      const space = v.get("Space", String(me.spaceId));
      if (!space || space.state !== "active") continue;
      const readAt = me.lastReadAt === undefined ? Number.NEGATIVE_INFINITY : ms(me.lastReadAt);
      let fresh = v.list("Message").filter((m) => m.spaceId === me.spaceId && m.senderMemberId !== me.memberId && ms(m.createdAt) > readAt);
      if (me.notificationLevel === "off" || me.notificationLevel === "mentions") {
        const mentioned = new Set(
          v.list("Mention").filter((x) => x.mentionKind === "all" || x.mentionedMemberId === me.memberId).map((x) => x.messageId),
        );
        fresh = fresh.filter((m) => me.notificationLevel === "mentions" && mentioned.has(m.messageId));
      }
      if (!fresh.length) continue;
      const last = fresh.sort(chrono)[fresh.length - 1];
      out.push({ space, unread: fresh.length, lastMessageAt: String(last.createdAt) });
    }
    return out.sort((a, b) => ms(b.lastMessageAt) - ms(a.lastMessageAt) || String(a.space.spaceId).localeCompare(String(b.space.spaceId)));
  },
});

export const threadMessages = defineQuery({
  apiName: "threadMessages",
  displayName: "Thread messages",
  description: "The root message and the replies of a thread, oldest first.",
  parameters: { threadId: { dataType: { type: "string" }, required: true } },
  output: listOf(MESSAGE),
  run(v, p: { threadId: string }) {
    const t = v.get("Thread", p.threadId);
    if (!t) return [];
    const root = v.get("Message", String(t.rootMessageId));
    const replies = v.list("Message").filter((m) => m.threadId === p.threadId).sort(chrono);
    return root ? [root, ...replies] : replies;
  },
});

export const mentionsOfMe = defineQuery({
  apiName: "mentionsOfMe",
  displayName: "Mentions of me",
  description: "Messages in my spaces that @mention me or @all, newest first; optionally only after `since`.",
  parameters: {
    personId: { dataType: { type: "string" }, required: true },
    since: { dataType: { type: "timestamp" }, required: false },
  },
  output: listOf(MESSAGE),
  run(v, p: { personId: string; since?: string }) {
    const mine = new Map(myMemberships(v, p.personId).map((m) => [m.memberId, m]));
    const spaces = new Set([...mine.values()].map((m) => m.spaceId));
    const ids = new Set<unknown>();
    for (const x of v.list("Mention")) {
      const msg = v.get("Message", String(x.messageId));
      if (!msg || !spaces.has(msg.spaceId) || mine.has(msg.senderMemberId)) continue;
      if (x.mentionKind === "all" || mine.has(x.mentionedMemberId)) ids.add(x.messageId);
    }
    const since = p.since === undefined ? Number.NEGATIVE_INFINITY : ms(p.since);
    return [...ids]
      .map((id) => v.get("Message", String(id))!)
      .filter((m) => ms(m.createdAt) > since)
      .sort((a, b) => chrono(b, a));
  },
});

export const spaceMembersOf = defineQuery({
  apiName: "spaceMembers",
  displayName: "Members of a space",
  description: "Joined and invited members of a space: managers first, then people, then agents.",
  parameters: { spaceId: { dataType: { type: "string" }, required: true } },
  output: listOf({ type: "object", objectType: "Member" }),
  run(v, p: { spaceId: string }) {
    const rank = (m: Row) => (m.role === "manager" ? 0 : m.memberKind === "human" ? 1 : 2);
    return v
      .list("Member")
      .filter((m) => m.spaceId === p.spaceId && m.state !== "left")
      .sort((a, b) => rank(a) - rank(b) || String(a.memberId).localeCompare(String(b.memberId)));
  },
});

export const searchMessages = defineQuery({
  apiName: "searchMessages",
  displayName: "Search messages",
  description: "Case-insensitive search over the text of messages in my spaces, newest first.",
  parameters: {
    personId: { dataType: { type: "string" }, required: true },
    text: { dataType: { type: "string" }, required: true },
  },
  output: listOf(MESSAGE),
  run(v, p: { personId: string; text: string }) {
    const q = p.text.trim().toLowerCase();
    if (!q) return [];
    const spaces = new Set(myMemberships(v, p.personId).map((m) => m.spaceId));
    return v
      .list("Message")
      .filter((m) => spaces.has(m.spaceId) && String(m.text).toLowerCase().includes(q))
      .sort((a, b) => chrono(b, a));
  },
});

export const QUERY_TYPES: Record<string, QueryType<any, any>> = {
  unreadSpaces,
  threadMessages,
  mentionsOfMe,
  spaceMembers: spaceMembersOf,
  searchMessages,
};
