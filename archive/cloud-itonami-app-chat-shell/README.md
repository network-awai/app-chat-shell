# Imported from cloud-itonami/app-chat-shell

`cloud-itonami/app-chat-shell` and this repository (formerly
`network-awai/app-chat-shell`, now `app-yoro`) were both extracted from the same
monorepo path on 2026-07-20 and then diverged. On 2026-12-16 the cloud-itonami
copy was compared file by file against app-yoro, everything it held that
app-yoro did not was copied here verbatim, and the cloud-itonami repository was
archived with a pointer to app-yoro (codex:awai-app-wamei-rename).

Source commit: `cloud-itonami/app-chat-shell@2d6e5d9ee9e06195c9498e0fe6a98c66ba8a58dd`.

Nothing in this directory is built, tested or deployed. It is a record, kept so
the merge is lossless.

## What is here

| Path | What it is |
|---|---|
| `README.source.md`, `docs/operator-quickstart.md` | That repository's own measured state and operator notes (gftd.ai era; the backends they describe are retired). |
| `magatama.jsonld` | Its backend declaration, including the retired backends. |
| `lg/**/*.kotoba`, `lg/bb.edn` | A second, independent `.kotoba` port of the LangGraph `lg_chat` Python code. app-yoro keeps its own port in `lg/clj/` (with `server.cljk` and the captcha parity test), which is the one in use. |
| `test/repo_contract_test.kotoba` | Its repository contract suite (15 tests). It pins that repository's files, so it is not run here. |
| `osdk/ontology.mts`, `osdk/ontology.oac.kotoba`, `osdk/docs-manifest.oac.kotoba` | Its OSDK ontology: `LangGraphPod` and `EdgeRoute` types and the `open-chat-session`, `register-langgraph-pod`, `probe-edge-route`, `revoke-auth-identity` actions. app-yoro models the live topology with `AgentGatewayRoute` and its own actions, so these were not merged into the app-yoro ontology. |
| `gitignore.txt` | Its `.gitignore`. |

## What was not copied, and why

Files present in both repositories (the Svelte UI, `src/app.ts`, `wrangler.jsonc`,
the Python `lg_chat` sources, generated SDK files and so on) differ only because
the cloud-itonami copy is older: it still calls `ai.gftd.*` XRPC methods that
app-yoro has moved to `ai.etzhayyim.*`. The app-yoro versions supersede them.
The full older tree stays readable in the archived repository.
