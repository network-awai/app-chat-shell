// Every Yoro action: one accepted case and at least one rejected case. The last check fails when
// an action declared in ontology.json has no accepted case here. Fixtures are synthetic and PII-free.
import assert from "node:assert/strict";
import { after, describe, it } from "node:test";
import type { Params } from "./ontology-runtime.mts";
import { createDomainOsdkRuntime, readIr } from "./runtime.mts";

const NOW = new Date("2026-12-16T09:00:00.000Z");
const T0 = "2026-12-16T08:00:00.000Z";
const T1 = "2026-12-16T08:30:00.000Z";
const T2 = "2026-12-16T08:45:00.000Z";
const CONSENT = { consentRecordDigest: "c".repeat(64), consentExpiresAt: "2026-12-17T00:00:00.000Z" };

const covered = new Set<string>();
type Rt = ReturnType<typeof createDomainOsdkRuntime>;
function ok(rt: Rt, action: string, params: Params) {
  const r = rt.execute(action, params, NOW);
  assert.equal(r.ok, true, `${action}: ${r.ok ? "" : r.code}`);
  covered.add(action);
  return r;
}
function rejects(rt: Rt, action: string, params: Params, code: string) {
  assert.deepEqual(rt.execute(action, params, NOW), { ok: false, code }, action);
}
const person = (memberId: string, personId: string, extra: Params = {}) => ({
  memberId, spaceId: "sp1", memberKind: "human", personId, role: "member", state: "joined", audience: "owned-org",
  actorKind: "human", ownerConfirmed: false, invitedByHandle: "owner-a1", createdAt: T0, ...extra,
});

/** A threaded space with a manager (m1), a member (m2) and one top-level message. */
function world(): Rt {
  const rt = createDomainOsdkRuntime();
  ok(rt, "create-space", { spaceId: "sp1", displayName: "Team", spaceType: "space", threaded: true, externalMembersAllowed: true, createdByHandle: "owner-a1", createdAt: T0 });
  ok(rt, "add-member", person("m1", "person-a1", { role: "manager" }));
  ok(rt, "add-member", person("m2", "person-b2"));
  ok(rt, "post-message", { messageId: "g1", spaceId: "sp1", senderMemberId: "m1", role: "user", text: "Kickoff at ten", createdAt: T1 });
  return rt;
}

describe("Yoro actions", () => {
  it("spaces: create / update / archive / delete", () => {
    const rt = world();
    rejects(rt, "create-space", { spaceId: "sp2", spaceType: "space", threaded: true, externalMembersAllowed: false, createdByHandle: "owner-a1", createdAt: T0 }, "SPACE_NAME_REQUIRED");
    rejects(rt, "create-space", { spaceId: "sp2", spaceType: "direct-message", threaded: true, externalMembersAllowed: false, createdByHandle: "owner-a1", createdAt: T0 }, "DM_NOT_THREADED");
    rejects(rt, "create-space", { spaceId: "sp2", spaceType: "agent-chat", threaded: false, externalMembersAllowed: false, createdByHandle: "owner-a1", createdAt: T0 }, "AGENT_MODEL_ONLY_FOR_AGENT_CHAT");
    ok(rt, "create-space", { spaceId: "sp2", spaceType: "agent-chat", threaded: false, externalMembersAllowed: false, agentModelId: "model-local-1", createdByHandle: "owner-a1", createdAt: T0 });
    ok(rt, "update-space", { objectToModifyParameter: "sp1", description: "Weekly team room", updatedAt: T1 });
    rejects(rt, "update-space", { objectToModifyParameter: "sp1", updatedAt: T1 }, "NOTHING_TO_UPDATE");
    rejects(rt, "delete-space", { objectToDeleteParameter: "sp2" }, "ARCHIVE_BEFORE_DELETE");
    ok(rt, "archive-space", { objectToModifyParameter: "sp2", state: "archived", archivedAt: T1, updatedAt: T1 });
    rejects(rt, "archive-space", { objectToModifyParameter: "sp2", state: "archived", archivedAt: T1, updatedAt: T1 }, "STATE_UNCHANGED");
    ok(rt, "delete-space", { objectToDeleteParameter: "sp2" });
    ok(rt, "archive-space", { objectToModifyParameter: "sp1", state: "archived", archivedAt: T1, updatedAt: T1 });
    rejects(rt, "delete-space", { objectToDeleteParameter: "sp1" }, "SPACE_HAS_MEMBERS");
    rejects(rt, "post-message", { messageId: "g9", spaceId: "sp1", senderMemberId: "m1", role: "user", text: "x", createdAt: T1 }, "SPACE_ARCHIVED");
  });
  it("members: add (KOTOBA-164 for outsiders) / update / read / leave / delete", () => {
    const rt = world();
    rejects(rt, "add-member", person("m2b", "person-b2"), "ALREADY_MEMBER");
    rejects(rt, "add-member", person("m3", "person-c3", { agentHandle: "agent-x1" }), "MEMBER_IDENTITY_MISMATCH");
    rejects(rt, "add-member", person("m3", "person-c3", { actorKind: "agent" }), "CONSENT_HUMAN_ONLY");
    // Outside people: invited only, with a consent record; an irreversible external send needs the owner's own confirmation.
    rejects(rt, "add-member", person("m3", "person-c3", { audience: "external-link", state: "invited" }), "CONSENT_RECORD_MISSING");
    rejects(rt, "add-member", person("m3", "person-c3", { audience: "external-link", ...CONSENT }), "OUTSIDE_PEOPLE_ARE_INVITED");
    ok(rt, "add-member", person("m3", "person-c3", { audience: "external-link", state: "invited", ...CONSENT }));
    assert.equal(rt.view.get("Member", "m3")?.consentScope, "explicit-per-operation");
    rejects(rt, "add-member", person("m4", "person-d4", { audience: "external-send", state: "invited", ...CONSENT }), "CONSENT_OWNER_CONFIRMATION_REQUIRED");
    ok(rt, "add-member", person("m4", "person-d4", { audience: "external-send", state: "invited", ...CONSENT, ownerConfirmed: true }));
    rejects(rt, "update-space", { objectToModifyParameter: "sp1", externalMembersAllowed: false, updatedAt: T1 }, "REMOVE_OUTSIDE_MEMBERS_FIRST");
    ok(rt, "update-member", { objectToModifyParameter: "m3", state: "joined", updatedAt: T1 });
    rejects(rt, "update-member", { objectToModifyParameter: "m3", state: "joined", updatedAt: T1 }, "NOT_INVITED");
    rejects(rt, "update-member", { objectToModifyParameter: "m1", role: "member", updatedAt: T1 }, "LAST_MANAGER");
    ok(rt, "update-member", { objectToModifyParameter: "m2", notificationLevel: "mentions", updatedAt: T1 });
    ok(rt, "mark-space-read", { objectToModifyParameter: "m2", lastReadAt: T2 });
    rejects(rt, "mark-space-read", { objectToModifyParameter: "m2", lastReadAt: T1 }, "READ_POSITION_BACKWARDS");
    rejects(rt, "delete-member", { objectToDeleteParameter: "m2" }, "LEAVE_BEFORE_DELETE");
    ok(rt, "leave-space", { objectToModifyParameter: "m2", state: "left", updatedAt: T1 });
    rejects(rt, "leave-space", { objectToModifyParameter: "m2", state: "left", updatedAt: T1 }, "MEMBER_LEFT");
    rejects(rt, "leave-space", { objectToModifyParameter: "m1", state: "left", updatedAt: T1 }, "LAST_MANAGER");
    ok(rt, "delete-member", { objectToDeleteParameter: "m2" });
    rejects(rt, "delete-member", { objectToDeleteParameter: "m1" }, "LEAVE_BEFORE_DELETE");
  });
  it("threads: start / delete", () => {
    const rt = world();
    ok(rt, "start-thread", { threadId: "th1", spaceId: "sp1", rootMessageId: "g1", startedByMemberId: "m2", createdAt: T1 });
    rejects(rt, "start-thread", { threadId: "th2", spaceId: "sp1", rootMessageId: "g1", startedByMemberId: "m2", createdAt: T1 }, "THREAD_EXISTS");
    ok(rt, "post-message", { messageId: "r1", spaceId: "sp1", threadId: "th1", senderMemberId: "m2", role: "user", text: "Works for me", createdAt: T2 });
    rejects(rt, "start-thread", { threadId: "th3", spaceId: "sp1", rootMessageId: "r1", startedByMemberId: "m2", createdAt: T2 }, "ROOT_IS_A_REPLY");
    rejects(rt, "delete-thread", { objectToDeleteParameter: "th1" }, "THREAD_HAS_REPLIES");
    ok(rt, "delete-message", { objectToDeleteParameter: "r1" });
    ok(rt, "delete-thread", { objectToDeleteParameter: "th1" });
    ok(rt, "create-space", { spaceId: "dm1", spaceType: "direct-message", threaded: false, externalMembersAllowed: false, createdByHandle: "owner-a1", createdAt: T0 });
    ok(rt, "add-member", { ...person("d1", "person-a1"), spaceId: "dm1" });
    ok(rt, "post-message", { messageId: "dmg1", spaceId: "dm1", senderMemberId: "d1", role: "user", text: "hi", createdAt: T1 });
    rejects(rt, "start-thread", { threadId: "th4", spaceId: "dm1", rootMessageId: "dmg1", startedByMemberId: "d1", createdAt: T1 }, "SPACE_NOT_THREADED");
  });
  it("messages: post / edit / delete; agents never post to outside people", () => {
    const rt = world();
    rejects(rt, "post-message", { messageId: "g2", spaceId: "sp1", senderMemberId: "m1", role: "agent", text: "x", createdAt: T1 }, "ROLE_SENDER_MISMATCH");
    rejects(rt, "post-message", { messageId: "g2", spaceId: "sp1", senderMemberId: "m1", role: "user", text: "", createdAt: T1 }, "PARAM_REQUIRED:text");
    ok(rt, "edit-message", { objectToModifyParameter: "g1", text: "Kickoff at eleven", updatedAt: T2 });
    assert.equal(rt.view.get("Message", "g1")?.state, "edited");
    ok(rt, "add-member", { ...person("a1", "unused"), personId: undefined, memberKind: "agent", agentHandle: "agent-helper", role: "member" });
    ok(rt, "post-message", { messageId: "g3", spaceId: "sp1", senderMemberId: "a1", role: "agent", text: "Summary: kickoff moved", createdAt: T2 });
    rejects(rt, "edit-message", { objectToModifyParameter: "g3", text: "x", updatedAt: T2 }, "ONLY_USER_MESSAGES_ARE_EDITABLE");
    ok(rt, "add-member", person("m5", "person-e5", { audience: "external-link", state: "invited", ...CONSENT }));
    rejects(rt, "post-message", { messageId: "g4", spaceId: "sp1", senderMemberId: "a1", role: "agent", text: "x", createdAt: T2 }, "AGENT_EXTERNAL_SEND_BLOCKED");
    ok(rt, "add-reaction", { reactionId: "x1", messageId: "g1", memberId: "m2", emoji: "+1", createdAt: T2 });
    rejects(rt, "delete-message", { objectToDeleteParameter: "g1" }, "MESSAGE_HAS_REACTIONS");
    ok(rt, "delete-message", { objectToDeleteParameter: "g3" });
  });
  it("messages: unsend (messenger revoke) clears the text and cannot be undone", () => {
    const rt = world();
    ok(rt, "revoke-message", { objectToModifyParameter: "g1", state: "revoked", revokedAt: T2 });
    const g1 = rt.view.get("Message", "g1");
    assert.equal(g1?.state, "revoked");
    assert.equal(g1?.text, "");
    rejects(rt, "revoke-message", { objectToModifyParameter: "g1", state: "revoked", revokedAt: T2 }, "MESSAGE_REVOKED");
    rejects(rt, "edit-message", { objectToModifyParameter: "g1", text: "back", updatedAt: T2 }, "MESSAGE_REVOKED");
    rejects(rt, "add-reaction", { reactionId: "x1", messageId: "g1", memberId: "m2", emoji: "+1", createdAt: T2 }, "MESSAGE_REVOKED");
    rejects(rt, "revoke-message", { objectToModifyParameter: "g1", state: "sent", revokedAt: T2 }, "PARAM_NOT_ALLOWED:state");
  });
  it("reactions: add / remove", () => {
    const rt = world();
    ok(rt, "add-reaction", { reactionId: "x1", messageId: "g1", memberId: "m2", emoji: "+1", createdAt: T2 });
    rejects(rt, "add-reaction", { reactionId: "x2", messageId: "g1", memberId: "m2", emoji: "+1", createdAt: T2 }, "ALREADY_REACTED");
    rejects(rt, "add-reaction", { reactionId: "x3", messageId: "gx", memberId: "m2", emoji: "+1", createdAt: T2 }, "MESSAGE_NOT_FOUND");
    ok(rt, "remove-reaction", { objectToDeleteParameter: "x1" });
  });
  it("mentions: add / remove", () => {
    const rt = world();
    ok(rt, "add-mention", { mentionId: "n1", messageId: "g1", mentionKind: "member", mentionedMemberId: "m2", createdAt: T1 });
    rejects(rt, "add-mention", { mentionId: "n2", messageId: "g1", mentionKind: "member", mentionedMemberId: "m2", createdAt: T1 }, "ALREADY_MENTIONED");
    rejects(rt, "add-mention", { mentionId: "n3", messageId: "g1", mentionKind: "all", mentionedMemberId: "m2", createdAt: T1 }, "MENTION_ALL_HAS_NO_MEMBER");
    ok(rt, "add-mention", { mentionId: "n4", messageId: "g1", mentionKind: "all", createdAt: T1 });
    ok(rt, "remove-mention", { objectToDeleteParameter: "n1" });
  });
  it("VALIDATE_ONLY writes nothing; Green-Cross and Credential Cards fail closed", () => {
    const rt = world();
    const p = { messageId: "g9", spaceId: "sp1", senderMemberId: "m1", role: "user", text: "draft", createdAt: T2 };
    assert.equal(rt.apply("post-message", p, { mode: "VALIDATE_ONLY", now: NOW }).ok, true);
    assert.equal(rt.view.get("Message", "g9"), undefined);
    assert.equal(rt.execute("post-message", { ...p, egressPermitted: true }, NOW).ok, false);
    assert.equal(rt.execute("post-message", { ...p, text: ["sk", "synthetic0000000000000000"].join("-") }, NOW).ok, false);
  });
});

after(() => {
  const declared = Object.keys(readIr("ontology.json").ontology.actionTypes).sort();
  assert.deepEqual([...covered].sort(), declared, "every declared action has an accepted case");
});
