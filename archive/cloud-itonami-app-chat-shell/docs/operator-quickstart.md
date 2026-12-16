# Operator quickstart

Walked end to end from a fresh worktree on **2026-09-06 (UTC)**. Every command
below was run; the output shown is what came back. Two of the four steps
succeed, one fails, and the failure is the point — this repository cannot
currently produce the artifact it deploys.

Measured toolchain:

```
node v26.7.0 · npm 11.19.0 · pnpm 10.26.2
```

## 1. Get a worktree

The checkout at `orgs/cloud-itonami/app-chat-shell` is shared and west-managed.
Take your own tree outside the superproject root:

```bash
cd ~/github/com-junkawasaki/orgs/cloud-itonami/app-chat-shell
git worktree add -b <branch> /tmp/<name> cloud-itonami/main
cd /tmp/<name>
```

The remote is `cloud-itonami`, not `origin` — `git fetch origin` will fail here.

## 2. Install the root dependencies — works

```bash
npm install
echo "EXIT=$?"
```

Observed: `EXIT=0`. Installs `hono`, `wrangler`, `typescript` and
`@cloudflare/workers-types`. npm reports 6 advisories and three uncovered
install scripts (`esbuild`, `sharp`, `workerd`); neither blocks the install.

## 3. Typecheck — works, but read what it covers

```bash
npm run typecheck        # tsc --noEmit
echo "EXIT=$?"
```

Observed: `EXIT=0`, no diagnostics.

**This green does not cover the code that ships.** The root `tsconfig.json`
declares `"include": ["src/**/*.ts"]`, and `src/` holds exactly one file —
`src/app.ts`, the superseded Hono worker that `wrangler.jsonc` does not point
at. The SvelteKit app under `svelte/`, which *is* the deploy target, has its own
`svelte-check` script and is not reached by this command. Do not read step 3 as
"the app typechecks".

## 4. Build — fails, two independent causes

```bash
npm run build            # cd svelte && pnpm install --frozen-lockfile && pnpm build
```

Observed: fails during install; `pnpm build` never runs.

```
 ERR_PNPM_NO_LOCKFILE  Cannot install with "frozen-lockfile" because pnpm-lock.yaml is absent
```

The only lockfile present is `svelte/package-lock.json` (npm's). Dropping the
flag does not rescue it — it exposes the second, independent cause:

```bash
cd svelte && pnpm install --no-frozen-lockfile
```

```
 ERR_PNPM_WORKSPACE_PKG_NOT_FOUND  In : "@gftd/signal@workspace:*" is in the
 dependencies but no package named "@gftd/signal" is present in the workspace
```

`@gftd/signal` is not resolvable from anywhere reachable:

| Where | Checked 2026-09-06 | Result |
|---|---|---|
| this repo / pnpm workspace | `pnpm install` | no workspace root exists |
| npm registry | `registry.npmjs.org/@gftd%2Fsignal` | **404** |
| this workspace's checkouts | `grep '"name": "@gftd/signal"' orgs/**/package.json` | no match |
| the source monorepo it split from | `etzhayyim/root` `60-apps/` | only `etzhayyim-project-organism` remains |

Fixing one cause leaves the other. **There is no sequence of commands in this
repository that produces `svelte/.svelte-kit/cloudflare/_worker.js`**, which is
what `wrangler.jsonc` names as `main`. Therefore `npm run deploy` cannot run
either, and is not documented here.

## 5. Probe the deployed surfaces — and use the control

The apex answers, but not with this repository's routes:

```bash
for p in /health /_app/meta /.well-known/did.json /definitely-not-a-real-path-xyz; do
  printf "%-34s " "$p"
  curl -sS -o /dev/null -w '%{http_code} %{content_type}\n' --max-time 12 "https://gftd.ai$p"
done
```

Observed — all four identical:

```
/health                            200 text/html; charset=utf-8
/_app/meta                         200 text/html; charset=utf-8
/.well-known/did.json              200 text/html; charset=utf-8
/definitely-not-a-real-path-xyz    200 text/html; charset=utf-8
```

**The fourth line is the control, and it is why the first three prove nothing
on their own.** `src/app.ts` defines `/health`, `/_app/meta` and
`/.well-known/did.json` as JSON handlers. All three return HTML — the same HTML
as a path that cannot exist. That is the SPA fallback answering, so none of
those JSON routes is live. Reading `200` alone would have reported a working
health check for a worker that is not deployed.

Backends, same date:

```bash
for u in https://chat.gftd.ai/ https://chat-agent.gftd.ai/ \
         https://authn.gftd.ai/.well-known/jwks.json https://comfyui.gftd.ai/; do
  printf "%-46s " "$u"; curl -sS -o /dev/null -w '%{http_code}\n' --max-time 12 "$u"
done
```

All four returned `000` — no connection. Every proxy route in both the Hono
worker and the SvelteKit server routes targets `CHAT_AGENT_URL`
(`https://chat-agent.gftd.ai`), so even a successful build would deploy a facade
in front of nothing.

`000` here means the request did not complete. It is not a status code, and it
is not evidence about *why* — DNS, tunnel and origin all fail this way. Do not
record it as "retired" without checking the origin.

## What an operator can and cannot do today

| Task | Possible? |
|---|---|
| Install and typecheck `src/app.ts` | yes (steps 2–3) |
| Build the SPA / worker artifact | **no** — step 4 |
| Deploy | **no** — depends on the artifact from step 4 |
| Run the chat end to end | **no** — `chat-agent.gftd.ai` does not answer |
| Read the retirement record | yes — `magatama.jsonld` |

## Before changing anything

- `README.edn` and `migration.edn` are the split's machine-readable stubs.
  `migration.edn` names them `:canonical-files`. Treat them as provenance and
  leave them intact; `README.md` is the human entry point.
- `magatama.jsonld` still lists `authn` and `comfyui` as live
  `backendDependencies`. Both measured `000` on 2026-09-06. If you correct that
  declaration, re-measure first and record the date next to the status, the way
  `retiredBackendDependencies` already does.
- Restoring the build requires deciding where `@gftd/signal` comes from. That is
  a design decision about the ephemeral store's crypto, not a lockfile chore,
  and no decision is recorded in this repository.
