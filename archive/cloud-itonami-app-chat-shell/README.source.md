# cloud-itonami/app-chat-shell — the gftd.ai chat shell

**This repository does not currently build.** The frontend it deploys cannot be
installed, and the two backends it proxies to do not answer. Everything below
was measured on 2026-09-06 (UTC), not read off the configuration.

The name says `chat-shell` and that part is accurate: this is a thin edge facade
for a chat UI at the `gftd.ai` apex. It holds no agent loop, no LLM call and no
business logic — those lived in a LangGraph pod behind `chat-agent.gftd.ai`,
which is retired.

## State, as measured

| Thing | Measured | Result |
|---|---|---|
| `npm install` (root) | 2026-09-06 | **works**, exit 0 |
| `npm run typecheck` | 2026-09-06 | **works**, exit 0 — but see "which code is real" |
| `npm run build` | 2026-09-06 | **fails**, two independent causes (below) |
| `https://gftd.ai/` | 2026-09-06 | 200, `<title>Gftd Chat</title>` — but not this repo's artifact |
| `https://chat.gftd.ai/` | 2026-09-06 | `000` — does not answer |
| `https://chat-agent.gftd.ai/` | 2026-09-06 | `000` — the backend every proxy route targets |
| `https://authn.gftd.ai/.well-known/jwks.json` | 2026-09-06 | `000` — the DID document points external verifiers here |
| `https://comfyui.gftd.ai/` | 2026-09-06 | `000` |

`magatama.jsonld` already records `chatAgent`, `atproto` and `bpmn` as retired.
It still lists `authn` and `comfyui` under live `backendDependencies`; both
measured `000` today. The declaration is behind the network.

## The build does not run

`npm run build` is `cd svelte && pnpm install --frozen-lockfile && pnpm build`.
It fails before `pnpm build` is ever reached, for two independent reasons — fixing
either one alone still leaves the other:

1. **There is no `pnpm-lock.yaml`.** The only lockfile in the repo is
   `svelte/package-lock.json`, which is npm's. `--frozen-lockfile` refuses:
   `ERR_PNPM_NO_LOCKFILE`.
2. **`@gftd/signal` cannot resolve.** `svelte/package.json` depends on
   `"@gftd/signal": "workspace:*"`, but this repository is not a pnpm workspace
   and has no workspace root, so pnpm reports
   `ERR_PNPM_WORKSPACE_PKG_NOT_FOUND`. The package is not on npm either
   (`registry.npmjs.org/@gftd%2Fsignal` → 404) and no `package.json` in this
   workspace declares that name.

The `workspace:*` protocol is the fingerprint of the split. `migration.edn`
records that this repo was carved out of `etzhayyim/root` at
`60-apps/ai-gftd-chat-shell` (source revision `1d4595a4`), where `@gftd/signal`
was a sibling workspace package. The split took the dependant and left the
dependency behind. That tree no longer has it either — `60-apps/` in the current
`etzhayyim/root` checkout holds only `etzhayyim-project-organism`.

`svelte/src/lib/signal-store.ts` is the only importer. It uses the package for
field-level AES-256-GCM in the local "ephemeral" conversation store
(IndexedDB `gftd-chat-ephemeral-v1`). Restoring the build means deciding where
that crypto comes from; this repository does not answer that question, and no
decision is recorded here.

## Which code is real

Three things in this repository look like the chat shell. Only one of them can
be deployed, and none of them is what currently answers at the apex.

| Code | Deployed? | Notes |
|---|---|---|
| `svelte/src/routes/**/+server.ts` | **This is the deploy target.** `wrangler.jsonc` `main` points at `svelte/.svelte-kit/cloudflare/_worker.js`, the adapter-cloudflare output built from this SvelteKit app. | Implements `/api/chat`, `/xrpc/[...path]`, `/lg/[...path]`, `/api/auth/{whoami,signin-url,signout}`. |
| `src/app.ts` | **No.** Nothing references it at deploy time. | A 600-line Hono worker, superseded by the SvelteKit routes above. It is the *only* place that implements `/mcp`, `/v1/*` and `/.well-known/did.json` — those three surfaces exist in no deployable artifact. |
| what is live at `gftd.ai` | Not built from this repo. | Serves `/assets/main.18FD8F16.js`; SvelteKit emits `/_app/immutable/…`. Every path returns the same HTML — see the control in the quickstart. |

**`npm run typecheck` only covers the dead code.** The root `tsconfig.json` has
`"include": ["src/**/*.ts"]`, which is `src/app.ts` and nothing else. The repo's
one green check does not look at the code that would actually ship.

## Layout

```
src/app.ts          superseded Hono worker (not deployed; sole home of /mcp, /v1/*, did.json)
svelte/             SvelteKit SPA + server routes — the real deploy target (does not install)
lg/                 LangGraph chat graphs, Python + .cljc (tests under lg/tests/)
wrangler.jsonc      routes gftd.ai/* and chat.gftd.ai/*; main = SvelteKit adapter output
magatama.jsonld     service declaration; records retired backends
migration.edn       provenance of the split from etzhayyim/root
README.edn          6-line machine-readable identity stub from the split; this README supersedes it for humans
```

## Working on this

The checkout at `orgs/cloud-itonami/app-chat-shell` is managed by west and is
shared. Don't commit there — take a worktree outside the superproject root:

```bash
git worktree add -b <branch> /tmp/<name> cloud-itonami/main
```

Note the remote is named `cloud-itonami`, not `origin`.

### The repo contract test

```bash
kbb --backend sci test/repo_contract_test.cljk
```

`test/repo_contract_test.cljs` is the only executable check in this repository
that looks at the code and configuration that would actually ship. It does not
touch the network and does not need the build: it pins the declarations against
each other, and pins **this README against reality**.

It fails when the deploy target and the adapter that emits it drift apart, when
the worker name drifts in one of the five files that repeat it, when a proxy's
hardcoded fallback stops agreeing with `wrangler.jsonc`, and when a backend is
listed as both live and retired.

Three of its checks are deliberately *biconditional* — they assert that the docs
and reality agree, not that the build is broken. **When someone fixes the build,
they go red and name the paragraph above that has gone stale.** Fix the docs in
the same commit and they are green again. That is the point: the tables above are
dated measurements, and a measurement that cannot go stale out loud is not
evidence.

Runnable steps, with their observed output, are in
[`docs/operator-quickstart.md`](docs/operator-quickstart.md).
