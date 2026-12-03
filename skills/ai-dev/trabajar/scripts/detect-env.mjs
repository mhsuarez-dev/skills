#!/usr/bin/env node
/**
 * detect-env.mjs — Zero-token environment, harness & stack detector (0 dependencies).
 * Replaces manual probing in /arrancar Paso 4 and /esqueleto Paso 0.
 *
 * Usage:
 *   node detect-env.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { findRepoRoot } from "./test-patterns.mjs";

const repoRoot = findRepoRoot(process.cwd());

function cmdCheck(bin, args) {
  const res = spawnSync(bin, args, { cwd: repoRoot, encoding: "utf8" });
  return { ok: res.status === 0, out: ((res.stdout || "") + (res.stderr || "")).trim() };
}

const gitCheck = cmdCheck("git", ["--version"]);
const ghCheck = cmdCheck("gh", ["auth", "status"]);
const ghLogin = ghCheck.out.match(/Logged in to [^\s]+ account ([^\s(]+)/i)?.[1] || (ghCheck.ok ? "autenticado" : "no autenticado");

const harnesses = [];
if (fs.existsSync(path.join(repoRoot, ".agents"))) harnesses.push("antigravity (.agents/)");
if (fs.existsSync(path.join(repoRoot, ".claude"))) harnesses.push("claude (.claude/)");
if (fs.existsSync(path.join(repoRoot, ".opencode"))) harnesses.push("opencode (.opencode/)");
if (fs.existsSync(path.join(repoRoot, ".codex"))) harnesses.push("codex (.codex/)");

const stackFiles = [
  "package.json",
  "tsconfig.json",
  "pyproject.toml",
  "requirements.txt",
  "go.mod",
  "Cargo.toml",
  "pom.xml",
  "index.html",
  "next.config.js",
  "next.config.mjs",
  "next.config.ts",
  "vite.config.ts",
  "vite.config.js",
].filter((f) => fs.existsSync(path.join(repoRoot, f)));

const aiDevDocs = [
  "docs/PRD.md",
  "AGENTS.md",
  "MEMORY.md",
  "REVIEW.md",
  "docs/MARCA.md",
  "tasks",
].filter((f) => fs.existsSync(path.join(repoRoot, f)));

let pkgSummary = "";
const pkgPath = path.join(repoRoot, "package.json");
if (fs.existsSync(pkgPath)) {
  try {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
    const scripts = Object.keys(pkg.scripts || {}).join(", ") || "ninguno";
    const deps = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies }).slice(0, 12).join(", ");
    pkgSummary = `scripts=[${scripts}] deps=[${deps}]`;
  } catch {
    pkgSummary = "package.json inválido";
  }
}

console.log(`OS: ${process.platform} (${process.arch}) | Node: ${process.version}`);
console.log(`Git: ${gitCheck.ok ? gitCheck.out.replace("git version ", "") : "faltante"} | Repo .git: ${fs.existsSync(path.join(repoRoot, ".git")) ? "sí" : "no"}`);
console.log(`GitHub CLI (gh): ${ghLogin}`);
console.log(`Harnesses en repo: ${harnesses.join(", ") || "ninguno creado aún"}`);
console.log(`Docs ai-dev: ${aiDevDocs.join(", ") || "ninguno"}`);
console.log(`Stack detectado: ${stackFiles.join(", ") || "vacío"}`);
if (pkgSummary) console.log(`Package.json: ${pkgSummary}`);
