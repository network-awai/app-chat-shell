# Imported from cloud-itonami/app-itonami-messenger

`cloud-itonami/app-itonami-messenger` described itself as a real-time team
messaging platform with channels, direct messages and thread replies, which is
the product app-yoro is. By 2026-12-16 its UI and backend had been removed and
it held only a private-message delivery core under the namespace `yoro.*`, which
clashed with the app's new name. It was merged here and archived with a pointer
to app-yoro (codex:yoro-name-clash).

Source commit: `cloud-itonami/app-itonami-messenger@d7aa18573f93c744d78b8dad3b37daf1a18535f3`.

Nothing in this directory is built, tested or deployed. It is a record, kept so
the merge is lossless.

## What moved into app-yoro

| From | To | Change |
|---|---|---|
| `otehon/src/yoro/*.cljc` (3 files) | `otehon/src/todoke/` | Namespace `yoro.*` renamed to `todoke.*`. No other code change. |
| `otehon/test/yoro/*.cljc` (7 files) | `otehon/test/todoke/` | Same rename in `ns` and `:require` forms. |
| `otehon/verify-local.sh` | `otehon/verify-local.mts` | Ported to TypeScript (zero `.sh` policy). Same pins and steps; evidence directory renamed `todoke-check.*`. |
| `LICENSE`, `NOTICE` | `otehon/LICENSE`, `otehon/NOTICE` | The moved code keeps its Apache-2.0 licence. |

See `docs/todoke-delivery.md` for the layer and for how the messenger ontology
maps onto Yoro's Space / Message / Thread / Member types.

## What is kept here as a record

| Path | What it is |
|---|---|
| `README.source.edn`, `migration.edn` | That repository's own repository and extraction records (from `etzhayyim/root/60-apps/etzhayyim-project-messenger`). |
| `PROJECT.jsonld` | Its product description, including the retired TinyGo SpinApp backend and SvelteKit UI. |
| `MIGRATION-TODO.md` | Its etzhayyim-era migration checklist. |
| `OWNERS`, `NOTICE`, `LICENSE` | Its ownership and licence files. |
| `osdk/ontology.mts`, `osdk/ontology.oac.kotoba`, `osdk/ontology.json`, `osdk/constants.mts` | Its OSDK ontology and action bindings: `MessengerSession`, `PrivateMessage`, `PasskeySeal`, `BrowserDeliveryHost`, `OtehonDeliveryHost`, `SnapshotHost` and 5 actions. Not merged into `osdk/` here; the mapping is in `docs/todoke-delivery.md`. |
| `github/osdk-ci.yml.txt` | Its OSDK CI workflow, stored as text so it does not run. |

## What was dropped, and why

| Path | Why |
|---|---|
| `osdk/sdk/**`, `osdk/ontology-metadata.json`, `osdk/sdk-manifest.json` | Generated from `osdk/ontology.mts`; regenerate from the archived ontology if needed. |
| `osdk/cli.mts`, `osdk/runtime.mts`, `osdk/generate-sdk.mts`, `osdk/osdk.test.mts`, `osdk/package.json`, `osdk/tsconfig.json`, `osdk/.gitignore` | The shared AWAI-4352 OSDK wrap scaffold. `cli.mts`, `tsconfig.json` and `.gitignore` are identical to app-yoro's `osdk/`; the others are an older version of the same scaffold that app-yoro's copy extends (cross-ontology imports), differing otherwise only in the repository name. |
