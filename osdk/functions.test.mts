// Every Yoro Function (query type) has a test; the last check fails when one is missing.
import assert from "node:assert/strict";
import { after, describe, it } from "node:test";
import { QUERY_TYPES } from "./functions.mts";
import type { Params } from "./ontology-runtime.mts";
import { createDomainOsdkRuntime } from "./runtime.mts";

const NOW = new Date("2026-12-16T09:00:00.000Z");
const ME = "person-a1";
const covered = new Set<string>();
const at = (m: number) => new Date(Date.parse("2026-12-16T00:00:00.000Z") + m * 60_000).toISOString();

function seeded() {
  const rt = createDomainOsdkRuntime();
  const run = (a: string, p: Params) => {
    const r = rt.execute(a, p, NOW);
    assert.equal(r.ok, true, `${a}: ${r.ok ? "" : r.code}`);
  };
  const space = (spaceId: string, spaceType = "space") =>
    run("create-space", { spaceId, displayName: spaceId, spaceType, threaded: spaceType === "space", externalMembersAllowed: false, createdByHandle: "owner-a1", createdAt: at(0) });
  const member = (memberId: string, spaceId: string, personId: string, role = "member") =>
    run("add-member", { memberId, spaceId, memberKind: "human", personId, role, state: "joined", audience: "owned-org", actorKind: "human", ownerConfirmed: false, invitedByHandle: "owner-a1", createdAt: at(0) });
  const post = (messageId: string, spaceId: string, senderMemberId: string, text: string, m: number, threadId?: string) =>
    run("post-message", { messageId, spaceId, senderMemberId, role: "user", text, createdAt: at(m), ...(threadId ? { threadId } : {}) });
  space("alpha");
  space("beta");
  space("gamma");
  member("a-me", "alpha", ME, "manager");
  member("a-bo", "alpha", "person-b2");
  member("b-me", "beta", ME);
  member("b-bo", "beta", "person-b2", "manager");
  member("g-bo", "gamma", "person-b2", "manager");
  post("m1", "alpha", "a-bo", "Draft is ready", 10);
  post("m2", "alpha", "a-me", "Thanks", 11);
  post("m3", "alpha", "a-bo", "Review by Friday", 20);
  post("m4", "beta", "b-bo", "Lunch?", 15);
  post("m5", "gamma", "g-bo", "Not my space", 16);
  run("mark-space-read", { objectToModifyParameter: "a-me", lastReadAt: at(12) });
  run("start-thread", { threadId: "t1", spaceId: "alpha", rootMessageId: "m1", startedByMemberId: "a-me", createdAt: at(21) });
  post("r2", "alpha", "a-bo", "Second reply", 23, "t1");
  post("r1", "alpha", "a-me", "First reply", 22, "t1");
  run("add-mention", { mentionId: "x1", messageId: "m3", mentionKind: "member", mentionedMemberId: "a-me", createdAt: at(20) });
  run("add-mention", { mentionId: "x2", messageId: "m4", mentionKind: "all", createdAt: at(15) });
  run("add-mention", { mentionId: "x3", messageId: "r1", mentionKind: "member", mentionedMemberId: "a-bo", createdAt: at(22) });
  run("add-mention", { mentionId: "x4", messageId: "m5", mentionKind: "all", createdAt: at(16) });
  return { rt, run };
}
const ids = (rows: unknown, key = "messageId") => (rows as Array<Record<string, unknown>>).map((r) => r[key]);
const q = (rt: ReturnType<typeof seeded>["rt"], name: string, p: Params) => {
  covered.add(name);
  return rt.query(name, p);
};

describe("Yoro Functions", () => {
  it("unreadSpaces: others' messages after my read position, most recent first; muted counts mentions only", () => {
    const { rt, run } = seeded();
    const rows = q(rt, "unreadSpaces", { personId: ME }) as Array<{ space: { spaceId: string }; unread: number }>;
    assert.deepEqual(rows.map((r) => [r.space.spaceId, r.unread]), [["alpha", 2], ["beta", 1]]);
    run("update-member", { objectToModifyParameter: "a-me", notificationLevel: "mentions", updatedAt: at(30) });
    const muted = q(rt, "unreadSpaces", { personId: ME }) as Array<{ space: { spaceId: string }; unread: number }>;
    assert.deepEqual(muted.map((r) => [r.space.spaceId, r.unread]), [["alpha", 1], ["beta", 1]]);
    run("mark-space-read", { objectToModifyParameter: "b-me", lastReadAt: at(40) });
    run("update-member", { objectToModifyParameter: "a-me", notificationLevel: "off", updatedAt: at(40) });
    assert.deepEqual(q(rt, "unreadSpaces", { personId: ME }), []);
  });
  it("threadMessages: root first, then replies oldest first", () => {
    const { rt } = seeded();
    assert.deepEqual(ids(q(rt, "threadMessages", { threadId: "t1" })), ["m1", "r1", "r2"]);
    assert.deepEqual(q(rt, "threadMessages", { threadId: "nope" }), []);
  });
  it("mentionsOfMe: @me and @all in my spaces, not my own messages, newest first", () => {
    const { rt } = seeded();
    assert.deepEqual(ids(q(rt, "mentionsOfMe", { personId: ME })), ["m3", "m4"]);
    assert.deepEqual(ids(q(rt, "mentionsOfMe", { personId: ME, since: at(18) })), ["m3"]);
    assert.deepEqual(ids(q(rt, "mentionsOfMe", { personId: "person-b2" })), ["r1"]);
  });
  it("spaceMembers: managers, then people, then agents; left members hidden", () => {
    const { rt, run } = seeded();
    run("add-member", { memberId: "a-ag", spaceId: "alpha", memberKind: "agent", agentHandle: "agent-notes", role: "member", state: "joined", audience: "owned-org", actorKind: "human", ownerConfirmed: false, invitedByHandle: "owner-a1", createdAt: at(1) });
    assert.deepEqual(ids(q(rt, "spaceMembers", { spaceId: "alpha" }), "memberId"), ["a-me", "a-bo", "a-ag"]);
    run("leave-space", { objectToModifyParameter: "a-bo", state: "left", updatedAt: at(50) });
    assert.deepEqual(ids(q(rt, "spaceMembers", { spaceId: "alpha" }), "memberId"), ["a-me", "a-ag"]);
  });
  it("searchMessages: only spaces I belong to, newest first", () => {
    const { rt } = seeded();
    assert.deepEqual(ids(q(rt, "searchMessages", { personId: ME, text: "reply" })), ["r2", "r1"]);
    assert.deepEqual(ids(q(rt, "searchMessages", { personId: ME, text: "space" })), []);
  });
});

after(() => {
  assert.deepEqual([...covered].sort(), Object.keys(QUERY_TYPES).sort(), "every Function has a test");
});
