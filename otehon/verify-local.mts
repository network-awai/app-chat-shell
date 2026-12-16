// Local Otehon candidate check for the todoke (届け) delivery layer.
// Inputs are existing trusted local checkouts; this does not publish, deploy
// or provide access to the private apex source.
//
// Usage: node otehon/verify-local.mts APEX_CHECKOUT KOTOBA_REPOSITORY KBB_CHECKOUT
//
// TypeScript port of cloud-itonami/app-itonami-messenger otehon/verify-local.sh
// (zero .sh policy). Pins and steps are unchanged; only the namespace moved
// from yoro.* to todoke.*.
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, realpathSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const APEX_REV = "ce099ef5e1c2c054c7d51ff8a72403c56e5ab5ac";
const KOTOBA_REV = "b7d31a1ee3aafdb4c33dd9f7d6b94ae423393b64";
const KOTOBA_EXTRA_REV = "b2ae9f9fa598bc1b9a7462b68f93571af8540570";
const KBB_REV = "1675e6aab65d5a99e37840cc5012bc2eca6f4a07";

const TESTS = [
  "browser_delivery_host_test",
  "browser_local_delivery_test",
  "browser_revocation_delivery_test",
  "snapshot_host_test",
  "private_message_test",
  "private_message_delivery_test",
  "passkey_seal_test",
] as const;

function run(cmd: string, args: string[], cwd?: string): string {
  return execFileSync(cmd, args, { cwd, stdio: ["ignore", "pipe", "inherit"], encoding: "utf8" });
}

function git(repo: string, ...args: string[]): string {
  return run("git", ["-C", repo, ...args]).trim();
}

function fail(message: string): never {
  process.stderr.write(`${message}\n`);
  process.exit(1);
}

const argv = process.argv.slice(2);
if (argv.length !== 3) {
  process.stderr.write("usage: node otehon/verify-local.mts APEX_CHECKOUT KOTOBA_REPOSITORY KBB_CHECKOUT\n");
  process.exit(2);
}
const [apex, kotoba, kbb] = argv.map((p) => realpathSync(p));
const root = realpathSync(join(dirname(fileURLToPath(import.meta.url)), ".."));

if (git(apex, "rev-parse", "HEAD") !== APEX_REV) fail(`apex checkout is not at ${APEX_REV}`);
if (git(kbb, "rev-parse", "HEAD") !== KBB_REV) fail(`kbb checkout is not at ${KBB_REV}`);
for (const repo of [apex, kbb]) {
  // Throws (non-zero exit) when the tree or index is dirty.
  run("git", ["-C", repo, "diff", "--quiet"]);
  run("git", ["-C", repo, "diff", "--cached", "--quiet"]);
}
run("git", ["-C", kotoba, "cat-file", "-e", `${KOTOBA_REV}^{commit}`]);
run("git", ["-C", kotoba, "cat-file", "-e", `${KOTOBA_EXTRA_REV}^{commit}`]);

const outBase = join(root, ".agent-output");
mkdirSync(outBase, { recursive: true });
const out = mkdtempSync(join(outBase, "todoke-check."));
const deps = join(out, "deps");
const testSrc = join(out, "test-src", "todoke");
mkdirSync(deps, { recursive: true });
mkdirSync(testSrc, { recursive: true });

const ownerStore = join(apex, "otehon", "owner-store");
copyFileSync(join(ownerStore, "package.json"), join(deps, "package.json"));
copyFileSync(join(ownerStore, "package-lock.json"), join(deps, "package-lock.json"));
execFileSync("npm", ["ci", "--ignore-scripts", "--prefix", deps], { stdio: "inherit" });
// stage*.mjs belong to the pinned apex checkout; they are run, not copied here.
execFileSync("node", [join(ownerStore, "stage.mjs"), kotoba, join(out, "envelope")], { stdio: "inherit" });
execFileSync("node", [join(ownerStore, "stage-dango.mjs"), kotoba, join(out, "dango")], { stdio: "inherit" });

for (const t of TESTS) {
  copyFileSync(join(root, "otehon", "test", "todoke", `${t}.cljc`), join(testSrc, `${t}.cljs`));
}

const classpath = [
  join(out, "dango"),
  join(out, "envelope"),
  join(ownerStore, "lib"),
  join(root, "otehon", "src"),
  join(out, "test-src"),
].join(":");
for (const t of TESTS) {
  const ns = `todoke.${t.replaceAll("_", "-")}`;
  execFileSync("node", [join(kbb, "cli.js"), "-cp", classpath, "-e", `(require (quote ${ns}))`], {
    cwd: deps,
    stdio: "inherit",
  });
}
process.stdout.write(`todoke local test evidence: ${out}\n`);
