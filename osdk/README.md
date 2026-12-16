# network-awai/app-yoro — Palantir OSDK ontology

`osdk/ontology.mts` is the user ontology of Yoro, measured against Google Chat. It only
describes chat data; `ontology.json`, `sdk/` and the Kotoba companion `ontology.oac.kotoba`
are generated from it (`pnpm run generate-sdk`).

| Object type | What it is |
|---|---|
| `Space` | A conversation: a named space, a group chat, a direct message (two members) or an agent chat. |
| `Member` | A renrakusaki `Person` or an agent in a space: role, invited / joined / left, read position, notification level. |
| `Thread` | A reply thread started from a top-level message of a threaded space. |
| `Message` | A message in a space or thread. Agent turns have role `agent`. Sent / edited / revoked. |
| `Reaction` | One emoji by one member on one message. |
| `Mention` | An @mention of one member, or @all. |

## What was merged or moved

- `ChatSession` is now a `Space` of type `agent-chat` (with `agentModelId`), and
  `ChatMessage` is a `Message` with role `user` or `agent`.
- From app-itonami-messenger (Bot item 1204): a `MessengerSession` is a `direct-message`
  `Space` with two `Member`s, a `PrivateMessage` is a `Message` (its thread is a `Thread`),
  and `revoke-private-message` is `revoke-message`: the text is cleared and it cannot be
  undone. The delivery records (`PasskeySeal`, `BrowserDeliveryHost`,
  `OtehonDeliveryHost`, `SnapshotHost`) belong to the `todoke` delivery layer, not to
  this ontology.
- `AuthIdentity`, `AgentGatewayRoute`, `CaptchaChallenge` and `SodaiSubmission` are
  infrastructure records. They live in `osdk/repo-meta/ontology.mts` (namespace
  `network.awai.etzhayyimchatshell.repo-meta`) with the governance-core anchors.

## Rules, Functions and consent

Every action has validation rules in `osdk/domain-rules.mts` (fail-closed, one error code
per reason). The Functions (`unreadSpaces`, `threadMessages`, `mentionsOfMe`,
`spaceMembers`, `searchMessages`) are in `osdk/functions.mts`.

Adding someone outside the owned organization is external transmission and passes the
KOTOBA-164 consent gate in `osdk/consent.mts`. Agents never post into a space with outside
members. `Person` is referenced by api name and primary key (`personId`), never copied.
Fixtures are synthetic and PII-free.

```sh
pnpm --dir osdk install
pnpm --dir osdk run generate-sdk   # after editing ontology.mts or repo-meta/ontology.mts
pnpm --dir osdk run check          # drift checks, typecheck, action and Function tests
```

The same checks run on the Awai CI (`awai-vm/osdk-check`, gad sandbox).
