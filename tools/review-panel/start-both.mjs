import { spawn } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const sitePort = Number(process.env.REVIEW_SITE_PORT || 3101);
const panelPort = Number(process.env.REVIEW_PANEL_PORT || 3182);
if (![sitePort, panelPort].every(port => Number.isInteger(port) && port > 0 && port <= 65535) || sitePort === panelPort) {
  throw new Error("Choose two different valid local ports.");
}

const env = { ...process.env, REVIEW_SITE_PORT: String(sitePort), REVIEW_PANEL_PORT: String(panelPort) };
const children = new Set();
let stopping = false;
function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  for (const child of children) child.kill();
  process.exitCode = code;
}
function start(name, file, args = []) {
  const child = spawn(process.execPath, [file, ...args], { cwd: root, env, stdio: "inherit" });
  children.add(child);
  child.on("error", error => { console.error(`${name}: ${error.message}`); stop(1); });
  child.on("exit", (code, signal) => {
    children.delete(child);
    if (!stopping) { console.error(`${name} stopped${signal ? ` (${signal})` : ` (exit ${code})`}.`); stop(code || 1); }
  });
}

process.on("SIGINT", () => stop());
process.on("SIGTERM", () => stop());

console.log(`Website: http://localhost:${sitePort}/`);
console.log(`Panel:   http://127.0.0.1:${panelPort}/`);
console.log("Press Ctrl+C to stop both.");
start("Website", join(root, "node_modules/next/dist/bin/next"), ["dev", "--hostname", "127.0.0.1", "--port", String(sitePort)]);
start("Panel", join(root, "tools/review-panel/server.mjs"));
