#!/usr/bin/env node
/**
 * Suite determinista de validación y pruebas unitarias para el monorepo skills (ai-dev 0.1.0-beta).
 * Equivalente multiplataforma de evals/check-suite.ps1 usando únicamente Node.js >= 20.
 */
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const skillsRoot = path.join(repoRoot, "skills");
const aiDevRoot = path.join(skillsRoot, "ai-dev");

const failures = [];
const green = (s) => `\x1b[32m${s}\x1b[0m`;
const red = (s) => `\x1b[31m${s}\x1b[0m`;
const cyan = (s) => `\x1b[36m${s}\x1b[0m`;
const yellow = (s) => `\x1b[33m${s}\x1b[0m`;
const gray = (s) => `\x1b[90m${s}\x1b[0m`;

function assertCheck(name, condition, detail) {
  if (condition) {
    console.log(green(`[PASS] ${name} — ${detail}`));
  } else {
    console.log(red(`[FAIL] ${name} — ${detail}`));
    failures.push(`${name} : ${detail}`);
  }
}

function findFiles(dir, filename) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...findFiles(full, filename));
    } else if (entry.isFile() && entry.name === filename) {
      results.push(full);
    }
  }
  return results;
}

function countLines(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  if (!raw) return 0;
  return raw.replace(/\r?\n$/, "").split(/\r?\n/).length;
}

console.log(cyan("=== 1. Presupuesto de tamaño (Capa 2 SKILL.md + plantillas) ==="));
const aiDevSkills = findFiles(aiDevRoot, "SKILL.md");
const allSkills = findFiles(skillsRoot, "SKILL.md");
assertCheck("Suite ai-dev dinámica", aiDevSkills.length >= 1, `${aiDevSkills.length} skills en skills/ai-dev`);
assertCheck(
  "Catálogo dinámico del monorepo",
  allSkills.length >= aiDevSkills.length,
  `${allSkills.length} skills totales (${aiDevSkills.length} en ai-dev + ${allSkills.length - aiDevSkills.length} adicionales)`
);

const maxSkillBytes = 9000;
let totalAiDevBytes = 0;
for (const sk of aiDevSkills) {
  const len = fs.statSync(sk).size;
  totalAiDevBytes += len;
  const dirName = path.basename(path.dirname(sk));
  assertCheck(`Capa 2 ${dirName}/SKILL.md`, len <= maxSkillBytes, `${len} bytes (tope ${maxSkillBytes})`);
}
console.log(gray(`  Total ai-dev SKILL.md: ${totalAiDevBytes} bytes en ${aiDevSkills.length} skills`));

const agentsTplLines = countLines(path.join(aiDevRoot, "arrancar", "assets", "agents-template.md"));
assertCheck("agents-template.md <= 50 líneas", agentsTplLines <= 50, `${agentsTplLines} líneas`);

const featureTplLines = countLines(path.join(aiDevRoot, "trabajar", "assets", "feature-template.md"));
assertCheck("feature-template.md <= 45 líneas", featureTplLines <= 45, `${featureTplLines} líneas`);

const reviewTplLines = countLines(path.join(aiDevRoot, "revisar", "assets", "review-template.md"));
assertCheck("review-template.md <= 25 líneas", reviewTplLines <= 25, `${reviewTplLines} líneas`);

console.log(cyan("\n=== 2. Estándar agentskills.io, Capa 1 (description) y enlaces relativos ==="));
let aiDevDescChars = 0;

for (const sk of allSkills) {
  const raw = fs.readFileSync(sk, "utf8");
  const dirPath = path.dirname(sk);
  const dirName = path.basename(dirPath);
  const isAiDev = path.resolve(sk).toLowerCase().startsWith(path.resolve(aiDevRoot).toLowerCase());

  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const hasFm = Boolean(fmMatch);
  const fm = hasFm ? fmMatch[1] : "";

  const nameMatch = fm.match(/^name:\s*([a-z0-9-]+)\s*$/m);
  const nameOk = Boolean(nameMatch) && nameMatch[1] === dirName;
  const noTriggers = !/^triggers:/m.test(fm);

  let descText = "";
  const descMatch = fm.match(/^description:\s*(?:>-?\r?\n((?:[ \t]+[^\r\n]*\r?\n?)+)|([^\r\n]+))/m);
  if (descMatch) {
    descText = ((descMatch[1] ?? "") + (descMatch[2] ?? "")).replace(/\s+/g, " ").trim();
  }
  const descMax = isAiDev ? 500 : 1024;
  const descOk = descText.length > 0 && descText.length <= descMax;
  if (isAiDev) aiDevDescChars += descText.length;

  assertCheck(
    `Frontmatter y Capa 1 (${dirName})`,
    hasFm && nameOk && noTriggers && descOk,
    `name=${dirName}, desc=${descText.length}/${descMax} chars, sin triggers:`
  );

  const linkRegex = /\]\((\.\.?\/[^)#\s]+)\)/g;
  const broken = [];
  for (const m of raw.matchAll(linkRegex)) {
    const rel = m[1];
    const target = path.resolve(dirPath, rel);
    if (!fs.existsSync(target)) broken.push(rel);
  }
  assertCheck(
    `Enlaces relativos (${dirName})`,
    broken.length === 0,
    broken.length === 0 ? "0 rotos" : `Rotos: ${broken.join(", ")}`
  );
}

const approxTokens = Math.round(aiDevDescChars / 4);
if (aiDevDescChars > 4500) {
  console.log(
    yellow(`[WARN] Presupuesto Capa 1 ai-dev alto: ${aiDevDescChars} chars (~${approxTokens} tokens). Considera podar o acortar descripciones.`)
  );
} else {
  assertCheck("Presupuesto Capa 1 ai-dev", true, `${aiDevDescChars} chars (~${approxTokens} tokens fijos, umbral aviso 4500 chars)`);
}

console.log(cyan("\n=== 3. Pruebas unitarias de guard-pretool.mjs (Antigravity + Claude Code) ==="));
const guard = path.join(aiDevRoot, "trabajar", "scripts", "guard-pretool.mjs");
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ai-dev-eval-"));

function invokeGuard(payload) {
  const res = spawnSync(process.execPath, [guard], {
    input: JSON.stringify(payload),
    encoding: "utf8",
  });
  return {
    code: res.status ?? 1,
    out: ((res.stdout ?? "") + (res.stderr ?? "")).trim(),
  };
}

function findPowerShell() {
  for (const bin of ["pwsh", "powershell", "powershell.exe"]) {
    const res = spawnSync(bin, ["-NoProfile", "-Command", "$PSVersionTable.PSVersion.ToString()"], {
      encoding: "utf8",
    });
    if (res.status === 0) return bin;
  }
  return null;
}

try {
  const r1 = invokeGuard({ cwd: tmpDir, toolCall: { name: "read_file", args: { Path: `${tmpDir}/.env` } } });
  assertCheck("Guard: bloquear .env (Antigravity)", r1.code === 0 && /"decision":"deny"/.test(r1.out), r1.out);

  const r2 = invokeGuard({ cwd: tmpDir, toolCall: { name: "read_file", args: { Path: `${tmpDir}/.env.example` } } });
  assertCheck("Guard: permitir .env.example", r2.code === 0 && /"decision":"allow"/.test(r2.out), r2.out);

  fs.writeFileSync(path.join(tmpDir, ".ai-dev-lock-tests"), "");
  const r3 = invokeGuard({ cwd: tmpDir, toolCall: { name: "edit_file", args: { Path: `${tmpDir}/src/app.test.ts` } } });
  assertCheck("Guard: bloquear edición de test con lock", r3.code === 0 && /"decision":"deny"/.test(r3.out), r3.out);

  const r4 = invokeGuard({ cwd: tmpDir, toolCall: { name: "edit_file", args: { Path: `${tmpDir}/src/app.ts` } } });
  assertCheck("Guard: permitir edición de código con lock", r4.code === 0 && /"decision":"allow"/.test(r4.out), r4.out);

  const r5 = invokeGuard({ cwd: tmpDir, toolCall: { name: "run_command", args: { CommandLine: "git push --force origin main" } } });
  assertCheck("Guard: bloquear git push --force", r5.code === 0 && /"decision":"deny"/.test(r5.out), r5.out);

  const r6 = invokeGuard({ cwd: tmpDir, toolCall: { name: "run_command", args: { CommandLine: "git push origin main" } } });
  assertCheck("Guard: pedir confirmación en git push", r6.code === 0 && /"decision":"ask"/.test(r6.out), r6.out);

  const r7 = invokeGuard({ cwd: tmpDir, tool_name: "Edit", tool_input: { file_path: `${tmpDir}/src/auth.spec.ts` } });
  assertCheck("Guard: bloquear edición de test (Claude Code exit 2)", r7.code === 2 && /BLOCKED/.test(r7.out), `exit=${r7.code} ${r7.out}`);

  console.log(cyan("\n=== 4. Prueba de integración de verificar-cierre.ps1 en repo git temporal ==="));
  const psBin = findPowerShell();
  if (!psBin) {
    console.log(yellow("[SKIP] verificar-cierre.ps1 — PowerShell (pwsh/powershell) no encontrado en este entorno."));
  } else {
    const verif = path.join(aiDevRoot, "trabajar", "scripts", "verificar-cierre.ps1");
    const gitRepo = path.join(tmpDir, "repo");
    fs.mkdirSync(path.join(gitRepo, "src"), { recursive: true });

    execFileSync("git", ["init", "-q"], { cwd: gitRepo });
    execFileSync("git", ["config", "user.email", "eval@local.test"], { cwd: gitRepo });
    execFileSync("git", ["config", "user.name", "Eval"], { cwd: gitRepo });
    fs.writeFileSync(path.join(gitRepo, "src", "sum.js"), "export const sum = (a,b) => 0;\n");
    execFileSync("git", ["add", "-A"], { cwd: gitRepo });
    execFileSync("git", ["commit", "-q", "-m", "chore: base"], { cwd: gitRepo });

    fs.writeFileSync(path.join(gitRepo, "src", "sum.test.js"), "test('sum', () => {});\n");
    execFileSync("git", ["add", "src/sum.test.js"], { cwd: gitRepo });
    execFileSync("git", ["commit", "-q", "-m", "test: ancla sum"], { cwd: gitRepo });
    const anchor = execFileSync("git", ["rev-parse", "--short", "HEAD"], { cwd: gitRepo, encoding: "utf8" }).trim();

    fs.writeFileSync(path.join(gitRepo, "src", "sum.js"), "export const sum = (a,b) => a + b;\n");
    execFileSync("git", ["add", "src/sum.js"], { cwd: gitRepo });
    execFileSync("git", ["commit", "-q", "-m", "feat: implementar sum"], { cwd: gitRepo });

    const okRes = spawnSync(psBin, ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", verif, "-Anchor", anchor], {
      cwd: gitRepo,
      encoding: "utf8",
    });
    const okOut = (okRes.stdout ?? "") + (okRes.stderr ?? "");
    assertCheck("verificar-cierre: caso limpio PASA", okRes.status === 0 && /VEREDICTO: PASA/.test(okOut), `exit=${okRes.status}`);

    fs.writeFileSync(path.join(gitRepo, "src", "sum.test.js"), "test('sum weakened', () => {});\n");
    execFileSync("git", ["add", "src/sum.test.js"], { cwd: gitRepo });
    execFileSync("git", ["commit", "-q", "-m", "fix: alterar test"], { cwd: gitRepo });

    const badRes = spawnSync(psBin, ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", verif, "-Anchor", anchor], {
      cwd: gitRepo,
      encoding: "utf8",
    });
    const badOut = (badRes.stdout ?? "") + (badRes.stderr ?? "");
    assertCheck("verificar-cierre: test alterado post-ancla NO PASA", badRes.status !== 0 && /VEREDICTO: NO PASA/.test(badOut), `exit=${badRes.status}`);
  }

  const evalsJson = JSON.parse(fs.readFileSync(path.join(repoRoot, "evals", "suite-evals.json"), "utf8"));
  assertCheck("suite-evals.json válido", evalsJson.scenarios.length >= 6, `${evalsJson.scenarios.length} escenarios`);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

console.log("");
if (failures.length > 0) {
  console.log(red(`RESUMEN: ${failures.length} fallo(s)`));
  process.exit(1);
}
console.log(green("RESUMEN: TODOS LOS CHECKS PASARON (0 fallos)"));
process.exit(0);
