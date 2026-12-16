// Validation rules for every Yoro action. Declared parameter types, required flags and allowed
// values are enforced from ontology.json by ontology-runtime.mts; these rules add the checks that
// need the current state (fail-closed, one RuleError code per reason).
import { assertConsent } from "./consent.mts";
import { assertNoContactData, fail, ms, type DomainRule, type Row, type StoreView } from "./ontology-runtime.mts";

export const MAX_DM_MEMBERS = 2;

const get = (v: StoreView, type: string, id: unknown, code: string): Row => v.get(type, String(id)) ?? fail(code);
const activeSpace = (v: StoreView, id: unknown) => {
  const s = get(v, "Space", id, "SPACE_NOT_FOUND");
  if (s.state !== "active") fail("SPACE_ARCHIVED");
  return s;
};
const joined = (v: StoreView, memberId: unknown, spaceId?: unknown) => {
  const m = get(v, "Member", memberId, "MEMBER_NOT_FOUND");
  if (m.state !== "joined") fail("MEMBER_NOT_JOINED");
  if (spaceId !== undefined && m.spaceId !== spaceId) fail("MEMBER_OF_OTHER_SPACE");
  return m;
};
const live = (v: StoreView, spaceId: unknown) => v.list("Member").filter((m) => m.spaceId === spaceId && m.state !== "left");
const hasOutsiders = (v: StoreView, spaceId: unknown) => live(v, spaceId).some((m) => m.audience !== "owned-org");
const notBefore = (later: unknown, earlier: unknown) => {
  if (earlier !== undefined && ms(later) < ms(earlier)) fail("TIME_BEFORE_CREATION");
};

export const RULES: Record<string, DomainRule> = {
  "create-space": (p) => {
    const named = p.spaceType === "space";
    if (named && !String(p.displayName ?? "").trim()) fail("SPACE_NAME_REQUIRED");
    if (p.spaceType === "agent-chat" ? !p.agentModelId : p.agentModelId !== undefined) fail("AGENT_MODEL_ONLY_FOR_AGENT_CHAT");
    if (p.spaceType === "direct-message" && p.threaded === true) fail("DM_NOT_THREADED");
    assertNoContactData(p.displayName);
    assertNoContactData(p.description);
    return { state: "active", updatedAt: p.createdAt };
  },
  "update-space": (p, v, { target }) => {
    if (target!.state !== "active") fail("SPACE_ARCHIVED");
    if (p.displayName === undefined && p.description === undefined && p.externalMembersAllowed === undefined) fail("NOTHING_TO_UPDATE");
    if (target!.spaceType === "space" && p.displayName !== undefined && !String(p.displayName).trim()) fail("SPACE_NAME_REQUIRED");
    if (p.externalMembersAllowed === false && hasOutsiders(v, target!.spaceId)) fail("REMOVE_OUTSIDE_MEMBERS_FIRST");
    assertNoContactData(p.displayName);
    assertNoContactData(p.description);
  },
  "archive-space": (p, _v, { target }) => {
    if (p.state === target!.state) fail("STATE_UNCHANGED");
    if (p.state === "archived" && p.archivedAt === undefined) fail("ARCHIVED_AT_REQUIRED");
    notBefore(p.updatedAt, target!.createdAt);
    return p.state === "active" ? { archivedAt: undefined } : undefined;
  },
  "delete-space": (_p, v, { target }) => {
    if (target!.state !== "archived") fail("ARCHIVE_BEFORE_DELETE");
    for (const t of ["Member", "Thread", "Message"]) if (v.list(t).some((x) => x.spaceId === target!.spaceId)) fail(`SPACE_HAS_${t.toUpperCase()}S`);
  },

  "add-member": (p, v, { now }) => {
    const s = activeSpace(v, p.spaceId);
    if (p.memberKind === "human" ? !p.personId || p.agentHandle !== undefined : !p.agentHandle || p.personId !== undefined) fail("MEMBER_IDENTITY_MISMATCH");
    if (p.memberKind === "agent" && p.audience !== "owned-org") fail("AGENT_MEMBERS_ARE_OWNED");
    const others = live(v, p.spaceId);
    if (others.some((m) => (p.personId !== undefined && m.personId === p.personId) || (p.agentHandle !== undefined && m.agentHandle === p.agentHandle))) fail("ALREADY_MEMBER");
    if (s.spaceType === "direct-message" && others.length >= MAX_DM_MEMBERS) fail("DM_FULL");
    if (p.audience !== "owned-org" && s.externalMembersAllowed !== true) fail("SPACE_DISALLOWS_OUTSIDE_MEMBERS");
    if (p.memberKind === "human" && p.audience !== "owned-org" && p.state !== "invited") fail("OUTSIDE_PEOPLE_ARE_INVITED");
    // Inviting someone is external transmission whenever it leaves the owned org (KOTOBA-164).
    const consentScope = assertConsent(
      { audience: p.audience, actorKind: p.actorKind, humanConfirmed: p.ownerConfirmed, consentRecordDigest: p.consentRecordDigest, consentExpiresAt: p.consentExpiresAt },
      now,
    );
    return { consentScope, notificationLevel: "all", lastReadAt: p.createdAt, updatedAt: p.createdAt };
  },
  "update-member": (p, v, { target }) => {
    activeSpace(v, target!.spaceId);
    if (target!.state === "left") fail("MEMBER_LEFT");
    if (p.state === undefined && p.role === undefined && p.notificationLevel === undefined) fail("NOTHING_TO_UPDATE");
    if (p.state === "joined" && target!.state !== "invited") fail("NOT_INVITED");
    if (p.role !== undefined && target!.memberKind === "agent" && p.role === "manager") fail("AGENT_CANNOT_MANAGE");
    if (p.role === "member" && target!.role === "manager" && !live(v, target!.spaceId).some((m) => m.role === "manager" && m.memberId !== target!.memberId))
      fail("LAST_MANAGER");
  },
  "mark-space-read": (p, _v, { target }) => {
    if (target!.state !== "joined") fail("MEMBER_NOT_JOINED");
    if (target!.lastReadAt !== undefined && ms(p.lastReadAt) < ms(target!.lastReadAt)) fail("READ_POSITION_BACKWARDS");
  },
  "leave-space": (p, v, { target }) => {
    if (target!.state === "left") fail("MEMBER_LEFT");
    if (target!.role === "manager" && !live(v, target!.spaceId).some((m) => m.role === "manager" && m.memberId !== target!.memberId) && live(v, target!.spaceId).length > 1)
      fail("LAST_MANAGER");
    notBefore(p.updatedAt, target!.createdAt);
  },
  "delete-member": (_p, v, { target }) => {
    if (target!.state !== "left") fail("LEAVE_BEFORE_DELETE");
    if (v.list("Message").some((m) => m.senderMemberId === target!.memberId)) fail("MEMBER_HAS_MESSAGES");
    if (v.list("Reaction").some((r) => r.memberId === target!.memberId)) fail("MEMBER_HAS_REACTIONS");
    if (v.list("Mention").some((r) => r.mentionedMemberId === target!.memberId)) fail("MEMBER_HAS_MENTIONS");
  },

  "start-thread": (p, v) => {
    const s = activeSpace(v, p.spaceId);
    if (s.threaded !== true) fail("SPACE_NOT_THREADED");
    joined(v, p.startedByMemberId, p.spaceId);
    const root = get(v, "Message", p.rootMessageId, "MESSAGE_NOT_FOUND");
    if (root.spaceId !== p.spaceId) fail("MESSAGE_OF_OTHER_SPACE");
    if (root.threadId !== undefined) fail("ROOT_IS_A_REPLY");
    if (v.list("Thread").some((t) => t.rootMessageId === p.rootMessageId)) fail("THREAD_EXISTS");
  },
  "delete-thread": (_p, v, { target }) => {
    if (v.list("Message").some((m) => m.threadId === target!.threadId)) fail("THREAD_HAS_REPLIES");
  },

  "post-message": (p, v) => {
    activeSpace(v, p.spaceId);
    const sender = joined(v, p.senderMemberId, p.spaceId);
    if ((sender.memberKind === "agent") !== (p.role === "agent")) fail("ROLE_SENDER_MISMATCH");
    if (p.role === "system") fail("SYSTEM_MESSAGES_ARE_HOST_ONLY");
    if (p.role === "agent" && hasOutsiders(v, p.spaceId)) fail("AGENT_EXTERNAL_SEND_BLOCKED");
    if (p.threadId !== undefined) {
      const t = get(v, "Thread", p.threadId, "THREAD_NOT_FOUND");
      if (t.spaceId !== p.spaceId) fail("THREAD_OF_OTHER_SPACE");
    }
    return { state: "sent", updatedAt: p.createdAt };
  },
  "edit-message": (p, v, { target }) => {
    activeSpace(v, target!.spaceId);
    if (target!.state === "revoked") fail("MESSAGE_REVOKED");
    if (target!.role !== "user") fail("ONLY_USER_MESSAGES_ARE_EDITABLE");
    joined(v, target!.senderMemberId);
    notBefore(p.updatedAt, target!.createdAt);
    return { state: "edited" };
  },
  "revoke-message": (p, v, { target }) => {
    activeSpace(v, target!.spaceId);
    if (target!.state === "revoked") fail("MESSAGE_REVOKED");
    if (target!.role !== "user") fail("ONLY_USER_MESSAGES_ARE_REVOCABLE");
    joined(v, target!.senderMemberId);
    notBefore(p.revokedAt, target!.createdAt);
    return { text: "", updatedAt: p.revokedAt };
  },
  "delete-message": (_p, v, { target }) => {
    const id = target!.messageId;
    if (v.list("Reaction").some((r) => r.messageId === id)) fail("MESSAGE_HAS_REACTIONS");
    if (v.list("Mention").some((r) => r.messageId === id)) fail("MESSAGE_HAS_MENTIONS");
    if (v.list("Thread").some((t) => t.rootMessageId === id)) fail("MESSAGE_STARTS_A_THREAD");
  },

  "add-reaction": (p, v) => {
    const m = get(v, "Message", p.messageId, "MESSAGE_NOT_FOUND");
    activeSpace(v, m.spaceId);
    if (m.state === "revoked") fail("MESSAGE_REVOKED");
    joined(v, p.memberId, m.spaceId);
    if (v.list("Reaction").some((r) => r.messageId === p.messageId && r.memberId === p.memberId && r.emoji === p.emoji)) fail("ALREADY_REACTED");
  },
  "remove-reaction": () => {},

  "add-mention": (p, v) => {
    const m = get(v, "Message", p.messageId, "MESSAGE_NOT_FOUND");
    if (p.mentionKind === "all") {
      if (p.mentionedMemberId !== undefined) fail("MENTION_ALL_HAS_NO_MEMBER");
      if (v.list("Mention").some((x) => x.messageId === p.messageId && x.mentionKind === "all")) fail("ALREADY_MENTIONED");
    } else {
      const who = get(v, "Member", p.mentionedMemberId, "MEMBER_NOT_FOUND");
      if (who.spaceId !== m.spaceId) fail("MEMBER_OF_OTHER_SPACE");
      if (who.state === "left") fail("MEMBER_LEFT");
      if (v.list("Mention").some((x) => x.messageId === p.messageId && x.mentionedMemberId === p.mentionedMemberId)) fail("ALREADY_MENTIONED");
    }
  },
  "remove-mention": () => {},
};
