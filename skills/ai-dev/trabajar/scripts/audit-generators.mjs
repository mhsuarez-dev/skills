#!/usr/bin/env node
/**
 * audit-generators.mjs — Deterministic read-only generator trace auditor (0 dependencies).
 * Replaces manual regex sweeps in /arrancar Modo Inspección.
 *
 * Usage:
 *   node audit-generators.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { findRepoRoot } from "./test-patterns.mjs";

const repoRoot = findRepoRoot(process.cwd());
const SKIP_DIRS = new Set([".git", "node_modules", "dist", "build", ".next", ".venv", "venv"]);
const SKIP_FILES = new Set(["package-lock.json", "pnpm-lock.yaml", "yarn.lock"]);

const findings = [];

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.isFile() && !SKIP_FILES.has(entry.name)) out.push(full);
  }
  return out;
}

const files = walk(repoRoot);
const rels = files.map((f) => path.relative(repoRoot, f).replace(/\\/g, "/"));
const textCache = new Map();

function getText(full) {
  if (!textCache.has(full)) {
    const stat = fs.statSync(full);
    if (stat.size > 512 * 1024 || /\.(png|jpe?g|webp|ico|gif|pdf|woff2?)$/i.test(full)) {
      textCache.set(full, "");
    } else {
      textCache.set(full, fs.readFileSync(full, "utf8"));
    }
  }
  return textCache.get(full);
}

function hasImportReference(targetBase) {
  for (const f of files) {
    const t = getText(f);
    if (t && t.includes(targetBase)) return true;
  }
  return false;
}

const FILE_RULES = [
  { re: /(^|\/)metadata\.json$/, gen: "Google AI Studio", checkImport: true, level: (imp) => (imp ? "🟡 Revisar" : "🟢 Seguro"), note: "Metadatos requestFramePermissions/applet" },
  { re: /(^|\/)firebase-applet-config\.json$/, gen: "Google AI Studio", level: () => "🟢 Seguro", note: "Renombrar a firebase-config.json actualizando imports" },
  { re: /(^|\/)(firebase-blueprint\.json|security_spec\.md|replit\.md)$/, gen: "AI Studio/Replit", level: () => "🟡 Revisar", note: "Doc/esquema útil; revisar antes de borrar" },
  { re: /(^|\/)(\.replit|replit\.nix)$/, gen: "Replit", level: () => "🟡 Revisar", note: "Solo borrar si ya no despliega en Replit" },
  { re: /(^|\/)\.bolt\//, gen: "Bolt.new", level: () => "🟢 Seguro", note: "Config residual de Bolt" },
  { re: /(^|\/)\.lovable\//, gen: "Lovable", level: () => "🟢 Seguro", note: "Carpeta residual de Lovable" },
  { re: /(^|\/)\.stackblitzrc$/, gen: "StackBlitz", level: () => "🟢 Seguro", note: "Config residual de StackBlitz" },
  { re: /\.tsbuildinfo$/, gen: "Residual TS", level: () => "🟢 Seguro", note: "Caché compilado; eliminar y añadir *.tsbuildinfo a .gitignore" },
];

const CONTENT_RULES = [
  { re: /"name"\s*:\s*"ai-studio-applet"/, gen: "Google AI Studio", level: "🟢 Seguro", note: "Nombre plantilla en package.json" },
  { re: /DISABLE_HMR/, gen: "Google AI Studio", level: "🟢 Seguro", note: "Workaround HMR de AI Studio" },
  { re: /aistudio-build/, gen: "Google AI Studio", level: "🟢 Seguro", note: "User-Agent residual de AI Studio" },
  { re: /firestoreDatabaseId.*ai-studio-/, gen: "Google AI Studio", level: "🟡 Revisar", note: "ID real de BD Firebase: NO cambiar sin migración" },
  { re: /lovable-tagger|componentTagger\s*\(/, gen: "Lovable", level: "🟢 Seguro", note: "Plugin tagger de Lovable" },
  { re: /lovable\.dev|lovableproject\.com/, gen: "Lovable", level: "🟢 Seguro", note: "Meta/link residual de Lovable" },
  { re: /@replit\/vite-plugin-/, gen: "Replit", level: "🟢 Seguro", note: "Plugin dev de Replit" },
  { re: /generator:\s*['"]v0\.(dev|app)['"]|Built with v0/i, gen: "v0 (Vercel)", level: "🟢 Seguro", note: "Metadato/badge de v0" },
  { re: /@google\/genai|GoogleAuthProvider|GEMINI_API_KEY/, gen: "Integración real", level: "🔴 No tocar", note: "SDK/Auth real de la app" },
];

for (let i = 0; i < files.length; i++) {
  const full = files[i];
  const rel = rels[i];
  for (const r of FILE_RULES) {
    if (r.re.test(rel)) {
      const imp = r.checkImport ? hasImportReference(path.posix.basename(rel)) : false;
      findings.push({ level: r.level(imp), gen: r.gen, loc: rel, note: r.note });
    }
  }
  const text = getText(full);
  if (!text) continue;
  const lines = text.split(/\r?\n/);
  for (let ln = 0; ln < lines.length; ln++) {
    const line = lines[ln];
    for (const r of CONTENT_RULES) {
      if (r.re.test(line)) {
        findings.push({ level: r.level, gen: r.gen, loc: `${rel}:${ln + 1}`, note: r.note });
      }
    }
  }
}

if (findings.length === 0) {
  console.log("Auditoría de rastros de generadores: sin rastros detectados");
  process.exit(0);
}

console.log("| Nivel | Generador | Archivo / Línea | Detalle |");
console.log("| :--- | :--- | :--- | :--- |");
for (const f of findings.slice(0, 40)) {
  console.log(`| ${f.level} | ${f.gen} | \`${f.loc}\` | ${f.note} |`);
}
if (findings.length > 40) {
  console.log(`... y ${findings.length - 40} hallazgo(s) adicional(es).`);
}
