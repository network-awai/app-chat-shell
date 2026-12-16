# todoke (届け): Yoro's private-message delivery layer

`otehon/src/todoke/` is the layer that seals, delivers, opens and revokes Yoro
private messages. It came from `cloud-itonami/app-itonami-messenger`, which was
the same product as Yoro (team chat with channels, direct messages and thread
replies) and was merged here on 2026-12-16 (codex:yoro-name-clash). In that
repository it used the namespace `yoro.*`; that name now means the app itself,
so the layer was renamed to `todoke.*`, the everyday word for "delivery".

The layer does no network discovery, consent or key discovery of its own. The
trusted host supplies authenticated identities, the current dango policy and
signed object admission; see the docstrings in each namespace.

| Namespace | File | What it does |
|---|---|---|
| `todoke.private-message` | `otehon/src/todoke/private_message.cljc` | Composes, Passkey-seals, seals and opens a bounded message envelope for explicit recipients. |
| `todoke.browser-delivery-host` | `otehon/src/todoke/browser_delivery_host.cljc` | Browser-side trusted host: dango read and revocation approval, local revocations, Kotobase block client. |
| `todoke.otehon-delivery-host` | `otehon/src/todoke/otehon_delivery_host.cljc` | Otehon host: signed dango delivery and snapshot handling. |

Tests are in `otehon/test/todoke/` (7 suites: private message, message
delivery, Passkey seal, snapshot host, browser delivery host, browser local
revocation delivery, brokered revocation delivery).

## Running the tests

The suites need three pinned local checkouts (the apex owner store, the
kotoba repository and kbb). The pins are in `otehon/verify-local.mts`:

```
node otehon/verify-local.mts APEX_CHECKOUT KOTOBA_REPOSITORY KBB_CHECKOUT
```

It refuses to run when a checkout is not at its pinned commit or has local
changes. Output goes to `.agent-output/todoke-check.*`.

## How the messenger ontology maps onto Yoro

The messenger's OSDK ontology is kept verbatim in
`archive/cloud-itonami-app-itonami-messenger/osdk/`. It is not merged into
`osdk/` itself; the chat-facing part of the mapping below is in the Yoro
ontology since network-awai/app-yoro#8 (see `osdk/README.md`). The delivery-layer
records (PasskeySeal and the hosts) stay in todoke and are not in `osdk/`.

| Messenger type or action | Yoro type | Notes |
|---|---|---|
| `MessengerSession` | `Space` (direct-message space) + two `Member`s | A messenger session was a two-participant encrypted conversation. |
| `PrivateMessage` | `Message` | Envelope fields `id`, `thread`, `author`, `text`, `sent-at` map to Message id, Thread link, author Member, body and sent time. `revoked` stays a Message state that cannot be undone. |
| `PrivateMessage.thread` | `Thread` | The envelope binds every opened message to its thread and ID. |
| `PasskeySeal` | `todoke/PasskeySeal`, linked to `Message` | Delivery-layer record; once applied it cannot be changed. |
| `BrowserDeliveryHost` | `todoke/BrowserDeliveryHost` | Delivery-layer record; no chat equivalent. |
| `OtehonDeliveryHost` | `todoke/OtehonDeliveryHost` | Delivery-layer record; no chat equivalent. |
| `SnapshotHost` | `todoke/SnapshotHost` | Delivery-layer record; snapshot versions only increase. |
| `create-messenger-session` | create a direct-message `Space` | |
| `revoke-private-message` | `revoke-message` action on `Message` | Sets the Message to revoked and clears its text; cannot be undone, and edits or reactions on it fail with `MESSAGE_REVOKED`. todoke propagates the revocation through snapshots. |
| `apply-passkey-seal`, `capture-snapshot`, `register-browser-delivery-host` | `todoke/*` actions | Delivery-layer actions. |
