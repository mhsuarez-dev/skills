#!/usr/bin/env node
/**
 * esqueleto-init.mjs — Deterministic harness, git hooks & base config installer (0 dependencies).
 * Replaces 6-8 manual file-copy & smoke-test calls in /esqueleto Paso 4.
 *
 * Usage:
 *   node esqueleto-init.mjs [--env antigravity|claude|opencode|codex|generic] [--native-hook] [--apply-git]
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { findRepoRoot } from "./test-patterns.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const aiDevRoot = path.resolve(__dirname, "..", "..");
const harnessAssets = path.join(aiDevRoot, "esqueleto", "assets", "harness");
const reviewTemplate = path.join(aiDevRoot, "revisar", "assets", "review-template.md");

const args = process.argv.slice(2);
const envIdx = args.indexOf("--env");
const envName = (envIdx >= 0 ? args[envIdx + 1] : "antigravity").toLowerCase();
const installNativeHook = args.includes("--native-hook");
const applyGit = args.includes("--apply-git");

const repoRoot = findRepoRoot(process.cwd());

const scriptDirRel =
  envName === "antigravity"
    ? ".agents/scripts"
    : envName === "claude"
      ? ".claude/scripts"
      : "scripts";
const scriptDirAbs = path.join(repoRoot, scriptDirRel);
fs.mkdirSync(scriptDirAbs, { recursive: true });

// 1. Copy all .mjs scripts from working scripts folder
const copiedScripts = [];
for (const entry of fs.readdirSync(__dirname)) {
  if (!entry.endsWith(".mjs")) continue;
  fs.copyFileSync(path.join(__dirname, entry), path.join(scriptDirAbs, entry));
  if (process.platform !== "win32") {
    fs.chmodSync(path.join(scriptDirAbs, entry), 0o755);
  }
  copiedScripts.push(entry);
}

// 2. Copy agnostic Git hooks if .git exists
const gitHooksDir = path.join(repoRoot, ".git", "hooks");
let gitHooksInstalled = false;
if (fs.existsSync(path.join(repoRoot, ".git"))) {
  fs.mkdirSync(gitHooksDir, { recursive: true });
  for (const [src, dst] of [
    ["pre-commit.sample", "pre-commit"],
    ["commit-msg.sample", "commit-msg"],
  ]) {
    const s = path.join(harnessAssets, src);
    const d = path.join(gitHooksDir, dst);
    if (fs.existsSync(s)) {
      fs.copyFileSync(s, d);
      if (process.platform !== "win32") fs.chmodSync(d, 0o755);
    }
  }
  gitHooksInstalled = true;
}

// 3. Copy REVIEW.md if absent
let reviewCreated = false;
const reviewDst = path.join(repoRoot, "REVIEW.md");
if (!fs.existsSync(reviewDst) && fs.existsSync(reviewTemplate)) {
  fs.copyFileSync(reviewTemplate, reviewDst);
  reviewCreated = true;
}

// 4. Idempotent .gitignore & .gitattributes
function ensureLines(filePath, lines) {
  const existing = fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
  const existingSet = new Set(existing.split(/\r?\n/).map((l) => l.trim()));
  const missing = lines.filter((l) => !existingSet.has(l.trim()));
  if (missing.length > 0) {
    const sep = existing && !existing.endsWith("\n") ? "\n" : "";
    fs.writeFileSync(filePath, existing + sep + missing.join("\n") + "\n", "utf8");
  }
}

ensureLines(path.join(repoRoot, ".gitignore"), [".env*", "!.env.example", ".ai-dev-lock-tests", "*.tsbuildinfo"]);
ensureLines(path.join(repoRoot, ".gitattributes"), ["*.sh text eol=lf", "*.mjs text eol=lf", "*.sample text eol=lf"]);

// 5. Optional native hook + smoke test
let nativeStatus = "omitido";
if (installNativeHook && (envName === "antigravity" || envName === "claude")) {
  const srcName = envName === "antigravity" ? "hooks.antigravity.json" : "settings.claude.json";
  const dstRel = envName === "antigravity" ? ".agents/hooks.json" : ".claude/settings.json";
  const srcFile = path.join(harnessAssets, srcName);
  const dstFile = path.join(repoRoot, dstRel);
  if (fs.existsSync(srcFile)) {
    fs.mkdirSync(path.dirname(dstFile), { recursive: true });
    fs.copyFileSync(srcFile, dstFile);
    const guardPath = path.join(scriptDirAbs, "guard-pretool.mjs");
    const samplePayload =
      envName === "antigravity"
        ? { cwd: repoRoot, toolCall: { name: "view_file", args: { AbsolutePath: path.join(repoRoot, ".env") } } }
        : { cwd: repoRoot, tool_name: "Edit", tool_input: { file_path: path.join(repoRoot, ".env") } };
    const smoke = spawnSync(process.execPath, [guardPath], {
      input: JSON.stringify(samplePayload),
      encoding: "utf8",
    });
    const out = (smoke.stdout || "") + (smoke.stderr || "");
    const smokeOk = envName === "antigravity" ? /"decision"\s*:\s*"deny"/.test(out) : smoke.status === 2;
    nativeStatus = `${dstRel} (humo: ${smokeOk ? "OK deny" : "FALLO"})`;
  }
}

// 6. Optional git-identidad --apply
let gitIdStatus = "no ejecutado";
if (applyGit) {
  const gitIdScript = path.join(scriptDirAbs, "git-identidad.mjs");
  const res = spawnSync(process.execPath, [gitIdScript, "--apply"], { cwd: repoRoot, encoding: "utf8" });
  gitIdStatus = res.status === 0 ? res.stdout.trim() : `aviso: ${(res.stderr || res.stdout || "").trim()}`;
}

console.log(`Scripts copiados (${copiedScripts.length}) -> ${scriptDirRel}/`);
console.log(`Hooks Git agnósticos: ${gitHooksInstalled ? "instalados en .git/hooks/" : "sin .git/"}`);
console.log(`REVIEW.md: ${reviewCreated ? "creado" : "ya existía"} | .gitignore/.gitattributes: actualizados`);
console.log(`Hook nativo (${envName}): ${nativeStatus}`);
console.log(`Identidad Git: ${gitIdStatus}`);
