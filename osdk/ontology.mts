// User ontology for network-awai/app-yoro (Yoro, a chat app measured against Google Chat).
// Only chat data lives here. The former ChatSession / ChatMessage are merged in: an agent chat is
// a Space of type `agent-chat` (with the model id), and its turns are Messages with role `agent`.
// Infrastructure records (AuthIdentity, AgentGatewayRoute, CaptchaChallenge, SodaiSubmission) and
// the governance-core anchors live in osdk/repo-meta/ontology.mts.
//
// Cross-app reference (by api name, never copied):
//   Member.personId -> Person (network-awai/app-renrakusaki)
import { bool, createAction, deleteAction, foreignObject, link, modifyAction, object, str, ts } from "./maker-kit.mts";

export const SPACE_TYPES = ["space", "group-chat", "direct-message", "agent-chat"] as const;
export const SPACE_STATES = ["active", "archived"] as const;
export const MEMBER_KINDS = ["human", "agent"] as const;
export const MEMBER_ROLES = ["manager", "member"] as const;
export const MEMBER_STATES = ["invited", "joined", "left"] as const;
export const MEMBER_AUDIENCES = ["owned-org", "external-link", "external-send"] as const;
export const NOTIFICATION_LEVELS = ["all", "threads-and-mentions", "mentions", "off"] as const;
export const MESSAGE_STATES = ["sent", "edited", "revoked"] as const;
export const MESSAGE_ROLES = ["user", "agent", "system"] as const;
export const MENTION_KINDS = ["member", "all"] as const;
const HANDLE = "^[a-z0-9][a-z0-9-]{2,62}[a-z0-9]$";

export const personRef = foreignObject("Person", "Person", "People", "personId");

// ---------------------------------------------------------------------------
// Object types
// ---------------------------------------------------------------------------
export const space = object({
  apiName: "Space", displayName: "Space", pluralDisplayName: "Spaces",
  description: "A conversation: a named space, a group chat, a direct message, or an agent chat (formerly ChatSession).",
  primaryKey: "spaceId", title: "displayName",
  properties: {
    spaceId: str, displayName: str, description: str, spaceType: str, state: str, threaded: bool,
    externalMembersAllowed: bool, agentModelId: str, createdByHandle: str, createdAt: ts, updatedAt: ts, archivedAt: ts,
  },
});

export const member = object({
  apiName: "Member", displayName: "Member", pluralDisplayName: "Members",
  description: "A person (renrakusaki Person) or an agent in a space, with role, read position and notification level.",
  primaryKey: "memberId", title: "memberId",
  properties: {
    memberId: str, spaceId: str, memberKind: str, personId: str, agentHandle: str, role: str, state: str, audience: str, actorKind: str,
    consentScope: str, consentRecordDigest: str, consentExpiresAt: ts, ownerConfirmed: bool, invitedByHandle: str,
    notificationLevel: str, lastReadAt: ts, createdAt: ts, updatedAt: ts,
  },
});

export const thread = object({
  apiName: "Thread", displayName: "Thread", pluralDisplayName: "Threads",
  description: "A reply thread in a threaded space, started from one message.",
  primaryKey: "threadId", title: "threadId",
  properties: { threadId: str, spaceId: str, rootMessageId: str, startedByMemberId: str, createdAt: ts },
});

export const message = object({
  apiName: "Message", displayName: "Message", pluralDisplayName: "Messages",
  description: "A message in a space (optionally in a thread). Agent turns of an agent chat (formerly ChatMessage) have role `agent`.",
  primaryKey: "messageId", title: "messageId",
  properties: {
    messageId: str, spaceId: str, threadId: str, senderMemberId: str, role: str, text: str, state: str,
    createdAt: ts, updatedAt: ts, revokedAt: ts,
  },
});

export const reaction = object({
  apiName: "Reaction", displayName: "Reaction", pluralDisplayName: "Reactions",
  description: "One emoji reaction by one member on one message.",
  primaryKey: "reactionId", title: "emoji",
  properties: { reactionId: str, messageId: str, memberId: str, emoji: str, createdAt: ts },
});

export const mention = object({
  apiName: "Mention", displayName: "Mention", pluralDisplayName: "Mentions",
  description: "An @mention in a message: one member, or @all members of the space.",
  primaryKey: "mentionId", title: "mentionId",
  properties: { mentionId: str, messageId: str, mentionKind: str, mentionedMemberId: str, createdAt: ts },
});

// ---------------------------------------------------------------------------
// Link types
// ---------------------------------------------------------------------------
export const spaceMembers = link("yoro-space-members", space, "space", member, "members", "spaceId");
export const spaceThreads = link("yoro-space-threads", space, "space", thread, "threads", "spaceId");
export const spaceMessages = link("yoro-space-messages", space, "space", message, "messages", "spaceId");
export const threadMessages = link("yoro-thread-messages", thread, "thread", message, "messages", "threadId");
export const memberMessages = link("yoro-member-messages", member, "sender", message, "sentMessages", "senderMemberId");
export const messageReactions = link("yoro-message-reactions", message, "message", reaction, "reactions", "messageId");
export const memberReactions = link("yoro-member-reactions", member, "member", reaction, "reactions", "memberId");
export const messageMentions = link("yoro-message-mentions", message, "message", mention, "mentions", "messageId");
export const memberMentions = link("yoro-member-mentions", member, "mentionedMember", mention, "mentions", "mentionedMemberId");
export const memberPerson = link("yoro-member-person", personRef, "person", member, "yoroMemberships", "personId");

// ---------------------------------------------------------------------------
// Action types (validation rules: osdk/domain-rules.mts)
// ---------------------------------------------------------------------------
export const createSpace = createAction(space, "create-space", "New space / chat", "yoro.space.create: create a space, group chat, direct message or agent chat.", {
  spaceId: "string", displayName: { type: "string", required: false, maxLength: 128 }, description: { type: "string", required: false, maxLength: 150 },
  spaceType: { type: "string", oneOf: SPACE_TYPES }, threaded: "boolean", externalMembersAllowed: "boolean",
  agentModelId: { type: "string", required: false }, createdByHandle: { type: "string", regex: HANDLE }, createdAt: "timestamp",
});
export const updateSpace = modifyAction(space, "update-space", "Space details", "yoro.space.update: rename a space, change its description or whether outside people may join.", {
  displayName: { type: "string", required: false, maxLength: 128 }, description: { type: "string", required: false, maxLength: 150 },
  externalMembersAllowed: { type: "boolean", required: false }, updatedAt: "timestamp",
});
export const archiveSpace = modifyAction(space, "archive-space", "Archive / unarchive", "yoro.space.archive: archive a space (read-only) or bring it back.", {
  state: { type: "string", oneOf: SPACE_STATES }, archivedAt: { type: "timestamp", required: false }, updatedAt: "timestamp",
});
export const deleteSpace = deleteAction(space, "delete-space", "Delete space", "yoro.space.delete: delete an archived space with no members, threads or messages left.");

export const addMember = createAction(member, "add-member", "Add people / agent", "yoro.member.add: invite a Person (renrakusaki) or add an agent. Inviting outside the owned org is external transmission and passes the KOTOBA-164 consent gate.", {
  memberId: "string", spaceId: "string", memberKind: { type: "string", oneOf: MEMBER_KINDS }, personId: { type: "string", required: false },
  agentHandle: { type: "string", required: false, regex: HANDLE }, role: { type: "string", oneOf: MEMBER_ROLES }, state: { type: "string", oneOf: ["invited", "joined"] },
  audience: { type: "string", oneOf: MEMBER_AUDIENCES }, actorKind: { type: "string", oneOf: ["human", "agent"] }, ownerConfirmed: "boolean", consentRecordDigest: { type: "string", required: false, regex: "^[0-9a-f]{64}$" },
  consentExpiresAt: { type: "timestamp", required: false }, invitedByHandle: { type: "string", regex: HANDLE }, createdAt: "timestamp",
});
export const updateMember = modifyAction(member, "update-member", "Member settings", "yoro.member.update: accept an invite, change role or notification level.", {
  state: { type: "string", required: false, oneOf: ["joined"] }, role: { type: "string", required: false, oneOf: MEMBER_ROLES },
  notificationLevel: { type: "string", required: false, oneOf: NOTIFICATION_LEVELS }, updatedAt: "timestamp",
});
export const markSpaceRead = modifyAction(member, "mark-space-read", "Mark as read", "yoro.member.read: move a member's read position forward.", {
  lastReadAt: "timestamp",
});
export const leaveSpace = modifyAction(member, "leave-space", "Leave / remove", "yoro.member.leave: a member leaves (or is removed from) a space.", {
  state: { type: "string", oneOf: ["left"] }, updatedAt: "timestamp",
});
export const deleteMember = deleteAction(member, "delete-member", "Forget member", "yoro.member.delete: delete the record of a member who left.");

export const startThread = createAction(thread, "start-thread", "Reply in thread", "yoro.thread.start: start a thread from a top-level message of a threaded space.", {
  threadId: "string", spaceId: "string", rootMessageId: "string", startedByMemberId: "string", createdAt: "timestamp",
});
export const deleteThread = deleteAction(thread, "delete-thread", "Delete thread", "yoro.thread.delete: delete a thread with no replies left.");

export const postMessage = createAction(message, "post-message", "Send", "yoro.message.post: a joined member posts in an active space (agents only into spaces without outside members).", {
  messageId: "string", spaceId: "string", threadId: { type: "string", required: false }, senderMemberId: "string",
  role: { type: "string", oneOf: MESSAGE_ROLES }, text: { type: "string", minLength: 1, maxLength: 4096 }, createdAt: "timestamp",
});
export const editMessage = modifyAction(message, "edit-message", "Edit", "yoro.message.edit: the sender edits the text.", {
  text: { type: "string", minLength: 1, maxLength: 4096 }, updatedAt: "timestamp",
});
// From app-itonami-messenger (Bot item 1204): PrivateMessage `revoked` is a Message state that
// cannot be undone; the delivery layer (todoke/revoke-message) propagates it through snapshots.
export const revokeMessage = modifyAction(message, "revoke-message", "Unsend", "yoro.message.revoke: the sender unsends a message for everyone; the text is cleared and this cannot be undone.", {
  state: { type: "string", oneOf: ["revoked"] }, revokedAt: "timestamp",
});
export const deleteMessage = deleteAction(message, "delete-message", "Delete", "yoro.message.delete: delete a message without reactions, mentions or a thread left.");

export const addReaction = createAction(reaction, "add-reaction", "React", "yoro.reaction.add: a joined member reacts with an emoji (once per emoji).", {
  reactionId: "string", messageId: "string", memberId: "string", emoji: { type: "string", minLength: 1, maxLength: 32 }, createdAt: "timestamp",
});
export const removeReaction = deleteAction(reaction, "remove-reaction", "Remove reaction", "yoro.reaction.remove: take a reaction back.");

export const addMention = createAction(mention, "add-mention", "@mention", "yoro.mention.add: record an @mention of a member, or @all, in a message.", {
  mentionId: "string", messageId: "string", mentionKind: { type: "string", oneOf: MENTION_KINDS }, mentionedMemberId: { type: "string", required: false }, createdAt: "timestamp",
});
export const removeMention = deleteAction(mention, "remove-mention", "Remove mention", "yoro.mention.remove: drop a mention (when the text is edited).");
