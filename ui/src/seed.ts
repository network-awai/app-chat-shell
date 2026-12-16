// Synthetic sample data (no real people, places or contact data), applied through the same OSDK
// actions as the screens. Others' messages arrive after my read position, so they show as unread.
import { addMember, addMention, addReaction, createSpace, postMessage, startThread } from "@yoro/osdk";
import { MY_PERSON_ID } from "./runtime.js";

export type SeedStep = readonly [definition: unknown, params: Record<string, unknown>];
export const SAMPLE_SPACE_ID = "space-sample-dokusho";

export function sampleSteps(me: string, now = new Date()): SeedStep[] {
  const at = (minAgo: number) => new Date(now.getTime() - minAgo * 60_000).toISOString();
  const s: SeedStep[] = [];
  const space = (spaceId: string, spaceType: string, displayName: string | undefined, threaded: boolean) =>
    s.push([createSpace, { spaceId, spaceType, ...(displayName ? { displayName } : {}), threaded, externalMembersAllowed: false, createdByHandle: me, createdAt: at(180) }]);
  const member = (spaceId: string, memberId: string, personId: string, role: string) =>
    s.push([addMember, { memberId, spaceId, memberKind: "human", personId, role, state: "joined", audience: "owned-org", actorKind: "human", ownerConfirmed: false, invitedByHandle: me, createdAt: at(170) }]);
  const msg = (spaceId: string, messageId: string, senderMemberId: string, text: string, minAgo: number, threadId?: string) =>
    s.push([postMessage, { messageId, spaceId, ...(threadId ? { threadId } : {}), senderMemberId, role: "user", text, createdAt: at(minAgo) }]);

  const d = SAMPLE_SPACE_ID;
  space(d, "space", "読書会", true);
  member(d, "member-sample-me", MY_PERSON_ID, "manager");
  member(d, "member-sample-aoi", "person-sample-aoi", "member");
  member(d, "member-sample-kaede", "person-sample-kaede", "member");
  msg(d, "msg-sample-1", "member-sample-me", "来月の本を決めましょう。候補があれば教えてください。", 150);
  msg(d, "msg-sample-2", "member-sample-aoi", "「星の地図」はどうでしょう？", 60);
  s.push([startThread, { threadId: "thread-sample-1", spaceId: d, rootMessageId: "msg-sample-2", startedByMemberId: "member-sample-kaede", createdAt: at(50) }]);
  msg(d, "msg-sample-3", "member-sample-kaede", "いいですね、読んでみたかったです。", 50, "thread-sample-1");
  msg(d, "msg-sample-4", "member-sample-kaede", "次回は土曜の午後で大丈夫ですか？", 20);
  s.push([addMention, { mentionId: "mention-sample-1", messageId: "msg-sample-4", mentionKind: "member", mentionedMemberId: "member-sample-me", createdAt: at(20) }]);
  s.push([addReaction, { reactionId: "react-sample-1", messageId: "msg-sample-2", memberId: "member-sample-kaede", emoji: "👍", createdAt: at(55) }]);

  const f = "space-sample-kazoku";
  space(f, "group-chat", "家族", false);
  member(f, "member-sample-me2", MY_PERSON_ID, "manager");
  member(f, "member-sample-hikari", "person-sample-hikari", "member");
  msg(f, "msg-sample-5", "member-sample-hikari", "今日の夕ごはんはカレーです。", 10);
  return s;
}
