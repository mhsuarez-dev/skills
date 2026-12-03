#!/usr/bin/env node
/**
 * context-snapshot.mjs — Zero-token project state & test map collector (0 dependencies).
 * Replaces multiple read/git calls in /estado and /trabajar Etapa 1.
 *
 * Usage:
 *   node context-snapshot.mjs [--tests] [--max-tests 30]
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { findRepoRoot, isTestFile } from "./test-patterns.mjs";

const args = process.argv.slice(2);
const includeTests = args.includes("--tests");
const maxTestsIdx = args.indexOf("--max-tests");
const maxTests = maxTestsIdx >= 0 ? Number(args[maxTestsIdx + 1]) || 30 : 30;

const repoRoot = findRepoRoot(process.cwd());

function git(gitArgs) {
  return spawnSync("git", gitArgs, { cwd: repoRoot, encoding: "utf8" });
}

function readHead(relPath, maxLines = 25) {
  const full = path.join(repoRoot, relPath);
  if (!fs.existsSync(full)) return null;
  return fs.readFileSync(full, "utf8").split(/\r?\n/).slice(0, maxLines);
}

function parseVersionPhase(lines) {
  if (!lines) return "no existe";
  const text = lines.join("\n");
  const verMatch = text.match(/\*\*Versión\*\*:\s*([^\n·]+)/i) || text.match(/\*\*Versión y fase[^:]*\*\*:\s*`?([^`\n]+)/i);
  const phaseMatch = text.match(/\*\*Fase\*\*:\s*([^\n·]+)/i);
  if (verMatch && phaseMatch) return `${verMatch[1].trim()} · ${phaseMatch[1].trim()}`;
  if (verMatch) return verMatch[1].trim();
  return "sin cabecera estándar";
}

function walkTests(dir, out = []) {
  if (out.length >= maxTests) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules" || entry.name === "dist" || entry.name === "build" || entry.name === ".venv" || entry.name === "venv") continue;
    const full = path.join(dir, entry.name);
    const rel = path.relative(repoRoot, full).replace(/\\/g, "/");
    if (entry.isDirectory()) walkTests(full, out);
    else if (entry.isFile() && isTestFile(rel)) {
      out.push(rel);
      if (out.length >= maxTests) break;
    }
  }
  return out;
}

const prdLines = readHead("docs/PRD.md", 10);
const memFullPath = path.join(repoRoot, "MEMORY.md");
const memText = fs.existsSync(memFullPath) ? fs.readFileSync(memFullPath, "utf8") : "";
const memLines = memText ? memText.split(/\r?\n/) : null;

const prdVer = parseVersionPhase(prdLines);
const memVer = parseVersionPhase(memLines ? memLines.slice(0, 15) : null);
const verMismatch = prdLines && memLines && prdVer !== memVer;

const branch = git(["branch", "--show-current"]).stdout?.trim() || "(sin rama)";
const dirty = (git(["status", "--porcelain"]).stdout || "").split(/\r?\n/).filter(Boolean);
const logs = (git(["log", "-n", "5", "--oneline"]).stdout || "").split(/\r?\n/).filter(Boolean);
const tags = (git(["tag", "--sort=-creatordate"]).stdout || "").split(/\r?\n/).filter(Boolean).slice(0, 3);
const unpushedRes = git(["rev-list", "--count", "@{u}..HEAD"]);
const unpushed = unpushedRes.status === 0 ? unpushedRes.stdout.trim() : "sin remoto";

const lockPath = path.join(repoRoot, ".ai-dev-lock-tests");
const lockStatus = fs.existsSync(lockPath) ? `ACTIVO (${fs.readFileSync(lockPath, "utf8").replace(/\s+/g, " ").trim()})` : "inactivo";

// Scan tasks/
const tasksDir = path.join(repoRoot, "tasks");
const activeTasks = [];
let closedTasks = 0;
if (fs.existsSync(tasksDir)) {
  for (const entry of fs.readdirSync(tasksDir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    if (entry.isDirectory()) {
      const planP = path.join(tasksDir, entry.name, "plan.md");
      const intentP = path.join(tasksDir, entry.name, "intent.md");
      const txt = fs.existsSync(planP) ? fs.readFileSync(planP, "utf8") : fs.existsSync(intentP) ? fs.readFileSync(intentP, "utf8") : "";
      const st = (txt.match(/\*\*Estado\*\*:\s*`?([^`\n]+)/i)?.[1] || "sin estado").trim();
      if (/cerrad/i.test(st)) closedTasks++;
      else activeTasks.push(`tasks/${entry.name}/ (${st})`);
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      const txt = fs.readFileSync(path.join(tasksDir, entry.name), "utf8");
      const st = (txt.match(/\*\*Estado\*\*:\s*`?([^`\n]+)/i)?.[1] || "legado").trim();
      if (/cerrad/i.test(st)) closedTasks++;
      else activeTasks.push(`tasks/${entry.name} (${st})`);
    }
  }
}

console.log(`=== SNAPSHOT: ${path.basename(repoRoot)} ===`);
console.log(`PRD.md: ${prdVer} | MEMORY.md: ${memVer}${verMismatch ? " [DISCREPANCIA]" : ""}`);
console.log(`Git: rama=${branch} | cambios=${dirty.length} | sin_push=${unpushed} | tags=${tags.join(", ") || "ninguno"}`);
console.log(`Candado tests: ${lockStatus}`);
console.log(`Tasks activas (${activeTasks.length}, cerradas=${closedTasks}): ${activeTasks.join("; ") || "ninguna"}`);
if (logs.length) {
  console.log("Últimos commits:");
  for (const l of logs) console.log(`  ${l}`);
}
if (dirty.length) {
  console.log(`Árbol sucio (${dirty.length}): ${dirty.slice(0, 10).join(" | ")}${dirty.length > 10 ? " ..." : ""}`);
}

if (memText) {
  const nextStep = memText.match(/\*\*Siguiente paso\*\*:\s*(.+)/i)?.[1]?.trim();
  const lastSess = memText.match(/\*\*Última sesión\*\*[^:]*:\s*(.+)/i)?.[1]?.trim();
  const deferred = memText.match(/\*\*Observaciones diferidas[^\n]*:\s*(.+)/i)?.[1]?.trim();
  if (lastSess) console.log(`Última sesión: ${lastSess}`);
  if (nextStep) console.log(`Siguiente paso (MEMORY): ${nextStep}`);
  if (deferred && !/^ninguna/i.test(deferred)) console.log(`Diferidas (/revisar): ${deferred}`);
}

if (includeTests) {
  const tests = walkTests(repoRoot);
  console.log(`Tests detectados (${tests.length}${tests.length >= maxTests ? "+" : ""}): ${tests.join(", ") || "0 cobertura previa"}`);
}
