#!/usr/bin/env node
/**
 * revisar-bundle.mjs — Deterministic clean-context diff & static pre-check bundle for /revisar (0 dependencies).
 * Runs verificar-cierre.mjs, strips noisy lockfiles/build artifacts from git diff, flags static leads,
 * and bounds diff lines to protect reviewer token budget.
 *
 * Usage:
 *   node revisar-bundle.mjs --anchor <hash> [--feature tasks/<slug>] [--test-cmd "<cmd>"] [--verify-red] [--max-diff-lines 250]
 */
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { findRepoRoot } from "./test-patterns.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);

function getOpt(flag, fallback = "") {
  const idx = args.indexOf(flag);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
}

const anchor = getOpt("--anchor");
const feature = getOpt("--feature");
const testCmd = getOpt("--test-cmd");
const verifyRed = args.includes("--verify-red");
const maxDiffLines = Number(getOpt("--max-diff-lines", "250")) || 250;

if (!anchor) {
  console.error("Uso: node revisar-bundle.mjs --anchor <hash> [--feature tasks/<slug>] [--test-cmd \"<cmd>\"] [--verify-red]");
  process.exit(1);
}

const repoRoot = findRepoRoot(process.cwd());

// 1. Run verificar-cierre.mjs
const verifArgs = [path.join(__dirname, "verificar-cierre.mjs"), "--anchor", anchor];
if (feature) verifArgs.push("--feature", feature);
if (testCmd) verifArgs.push("--test-cmd", testCmd);
if (verifyRed) verifArgs.push("--verify-red");

const verifRes = spawnSync(process.execPath, verifArgs, { cwd: repoRoot, encoding: "utf8" });

console.log("=== 1. VERIFICAR-CIERRE ===");
console.log((verifRes.stdout || "").trim());
if (verifRes.stderr) console.log(verifRes.stderr.trim());

// 2. Filtered diff stat & unified diff
const exclusions = [
  ":!package-lock.json",
  ":!pnpm-lock.yaml",
  ":!yarn.lock",
  ":!*.lock",
  ":!dist/**",
  ":!build/**",
  ":!*.min.*",
  ":!*.png",
  ":!*.jpg",
  ":!*.ico",
  ":!*.svg",
];

const statRes = spawnSync("git", ["diff", "--stat", `${anchor}..HEAD`, "--", ".", ...exclusions], {
  cwd: repoRoot,
  encoding: "utf8",
});
const diffRes = spawnSync("git", ["diff", "--unified=3", `${anchor}..HEAD`, "--", ".", ...exclusions], {
  cwd: repoRoot,
  encoding: "utf8",
});

console.log("\n=== 2. DIFF STAT (sin lockfiles/dist) ===");
console.log((statRes.stdout || "(sin cambios)").trim());

// 3. Zero-token static pre-scan on added lines
const diffText = diffRes.stdout || "";
const addedHits = [];
let currentFile = "";
for (const line of diffText.split(/\r?\n/)) {
  if (line.startsWith("+++ b/")) {
    currentFile = line.slice(6);
    continue;
  }
  if (!line.startsWith("+") || line.startsWith("+++")) continue;
  const code = line.slice(1);
  if (/\b(console\.log|debugger|eval\(|new Function)\b/.test(code)) {
    addedHits.push(`[DEBUG/EVAL] ${currentFile}: ${code.trim().slice(0, 80)}`);
  }
  if (/\b(TODO|FIXME|HACK|XXX)\b/.test(code)) {
    addedHits.push(`[PENDIENTE] ${currentFile}: ${code.trim().slice(0, 80)}`);
  }
  if (/(api_key|secret|password|token)\s*[:=]\s*['"][A-Za-z0-9_\-]{12,}['"]/i.test(code)) {
    addedHits.push(`[SECRETO?] ${currentFile}: posible literal sensible`);
  }
}

console.log("\n=== 3. PRE-ESCANEO ESTÁTICO (0 tokens) ===");
console.log(addedHits.length ? addedHits.slice(0, 20).join("\n") : "Sin alertas estáticas obvias.");

// 4. Bounded diff output
const diffLines = diffText ? diffText.split(/\r?\n/) : [];
console.log(`\n=== 4. DIFF ACOTADO (${diffLines.length} líneas totales) ===`);
if (diffLines.length <= maxDiffLines) {
  console.log(diffText.trim());
} else {
  console.log(diffLines.slice(0, maxDiffLines).join("\n"));
  console.log(`\n[DIFF TRUNCADO: mostrando ${maxDiffLines}/${diffLines.length} líneas. Usa view_file con StartLine/EndLine para archivos específicos.]`);
}

process.exit(verifRes.status ?? 0);
