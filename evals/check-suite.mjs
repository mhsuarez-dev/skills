#!/usr/bin/env node
/**
 * Suite determinista unificada de validación, seguridad adversarial e integración
 * para el monorepo skills (ai-dev 0.1.0-beta). Funciona en Windows, macOS y Linux (Node >= 20).
 */
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import {
  isSecretPath,
  isTestFile,
  isTestProtectedPath,
  isLockFilePath,
  hasShellSecretReference,
  checkShellLockTampering,
  hasShellTestMutation,
  isDestructiveShellCommand,
} from "../skills/ai-dev/trabajar/scripts/test-patterns.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const skillsRoot = path.join(repoRoot, "skills");
const aiDevRoot = path.join(skillsRoot, "ai-dev");
const scriptsRoot = path.join(aiDevRoot, "trabajar", "scripts");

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

function findFiles(dir, predicate) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...findFiles(full, predicate));
    } else if (entry.isFile() && predicate(entry.name)) {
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

console.log(cyan("=== 1. Presupuesto de tamaño (Capa 2 SKILL.md + plantillas + SSOT) ==="));
const aiDevSkills = findFiles(aiDevRoot, (n) => n === "SKILL.md");
const allSkills = findFiles(skillsRoot, (n) => n === "SKILL.md");
assertCheck("Suite ai-dev dinámica", aiDevSkills.length === 6, `${aiDevSkills.length} skills en skills/ai-dev`);
assertCheck(
  "Catálogo dinámico del monorepo",
  allSkills.length >= aiDevSkills.length,
  `${allSkills.length} skills totales (${aiDevSkills.length} en ai-dev + ${allSkills.length - aiDevSkills.length} adicionales)`
);

const maxSkillBytes = 4200;
let totalAiDevBytes = 0;
for (const sk of aiDevSkills) {
  const len = fs.statSync(sk).size;
  totalAiDevBytes += len;
  const dirName = path.basename(path.dirname(sk));
  assertCheck(`Capa 2 ${dirName}/SKILL.md`, len <= maxSkillBytes, `${len} bytes (tope ${maxSkillBytes})`);
}
console.log(gray(`  Total ai-dev SKILL.md: ${totalAiDevBytes} bytes en ${aiDevSkills.length} skills`));

const pwaBytes = fs.statSync(path.join(skillsRoot, "pwa-assets-generator", "SKILL.md")).size;
assertCheck("Capa 2 pwa-assets-generator/SKILL.md <= 2000 bytes", pwaBytes <= 2000, `${pwaBytes} bytes`);

const ytBytes = fs.statSync(path.join(skillsRoot, "youtube-analyzer", "SKILL.md")).size;
assertCheck("Capa 2 youtube-analyzer/SKILL.md <= 2200 bytes", ytBytes <= 2200, `${ytBytes} bytes`);

const reglasBytes = fs.statSync(path.join(aiDevRoot, "trabajar", "references", "reglas.md")).size;
assertCheck("SSOT ligero reglas.md <= 2600 bytes", reglasBytes <= 2600, `${reglasBytes} bytes`);

const agentTplBytes = fs.statSync(path.join(aiDevRoot, "trabajar", "references", "agent-template.md")).size;
assertCheck("agent-template.md <= 3000 bytes (modularizado)", agentTplBytes <= 3000, `${agentTplBytes} bytes`);

const agentsTplPath = path.join(aiDevRoot, "arrancar", "assets", "agents-template.md");
const agentsTplLines = countLines(agentsTplPath);
const agentsTplBytes = fs.statSync(agentsTplPath).size;
assertCheck("agents-template.md <= 26 líneas y <= 1600 bytes", agentsTplLines <= 26 && agentsTplBytes <= 1600, `${agentsTplLines} líneas, ${agentsTplBytes} bytes`);

const intentTplLines = countLines(path.join(aiDevRoot, "trabajar", "assets", "intent-template.md"));
assertCheck("intent-template.md <= 20 líneas", intentTplLines <= 20, `${intentTplLines} líneas`);

const specTplLines = countLines(path.join(aiDevRoot, "trabajar", "assets", "spec-template.md"));
assertCheck("spec-template.md <= 30 líneas", specTplLines <= 30, `${specTplLines} líneas`);

const planTplLines = countLines(path.join(aiDevRoot, "trabajar", "assets", "plan-template.md"));
assertCheck("plan-template.md <= 35 líneas", planTplLines <= 35, `${planTplLines} líneas`);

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
  const descMax = isAiDev ? 250 : 350;
  const descOk = descText.length > 0 && descText.length <= descMax;
  if (isAiDev) aiDevDescChars += descText.length;

  assertCheck(
    `Frontmatter y Capa 1 (${dirName})`,
    hasFm && nameOk && noTriggers && descOk,
    `name=${dirName}, desc=${descText.length}/${descMax} chars, sin triggers:`
  );
}

// Validate relative links across ALL markdown files in skills/ai-dev
const allAiDevMd = findFiles(aiDevRoot, (n) => n.endsWith(".md"));
const brokenLinks = [];
for (const md of allAiDevMd) {
  const raw = fs.readFileSync(md, "utf8");
  const dirPath = path.dirname(md);
  for (const m of raw.matchAll(/\]\((\.\.?\/[^)#\s]+)\)/g)) {
    const rel = m[1];
    const target = path.resolve(dirPath, rel);
    if (!fs.existsSync(target)) {
      brokenLinks.push(`${path.relative(repoRoot, md)} -> ${rel}`);
    }
  }
}
assertCheck(
  "Enlaces relativos en todo skills/ai-dev",
  brokenLinks.length === 0,
  brokenLinks.length === 0 ? `${allAiDevMd.length} docs, 0 rotos` : `Rotos: ${brokenLinks.join("; ")}`
);

const platformBiasHits = [];
for (const md of allAiDevMd) {
  const rel = path.relative(aiDevRoot, md).replace(/\\/g, "/");
  if (rel.startsWith("trabajar/references/platforms/") || rel === "arrancar/assets/aprendizajes-template.md") continue;
  const raw = fs.readFileSync(md, "utf8");
  const m = raw.match(/\b(flash_lite|flash|pro|opus|sonnet|haiku|send_message)\b/i);
  if (m) platformBiasHits.push(`${rel} (${m[1]})`);
}
assertCheck(
  "Agnosticismo de modelos/tools en docs comunes de ai-dev",
  platformBiasHits.length === 0,
  platformBiasHits.length === 0 ? "0 acoplamientos fuera de platforms/" : `Detectados: ${platformBiasHits.join(", ")}`
);

const approxTokens = Math.round(aiDevDescChars / 4);
assertCheck(
  "Presupuesto estricto Capa 1 ai-dev <= 1300 chars",
  aiDevDescChars <= 1300,
  `${aiDevDescChars} chars (~${approxTokens} tokens fijos)`
);

console.log(cyan("\n=== 3. Matriz adversarial de test-patterns.mjs (secretos, destructivos, multi-lenguaje) ==="));
assertCheck("Secretos: .env / .env.local / id_rsa / secrets/", isSecretPath(".env") && isSecretPath("app/.env.local") && isSecretPath(".ssh/id_rsa") && isSecretPath("secrets/db.json"), "bloqueados");
assertCheck("Secretos: permite .env.example y id_rsa.pub", !isSecretPath(".env.example") && !isSecretPath(".env.template") && !isSecretPath(".ssh/id_rsa.pub"), "permitidos");
assertCheck("Tests multi-lenguaje", isTestFile("src/app.test.ts") && isTestFile("src/test_foo.py") && isTestFile("pkg/foo_test.go") && isTestFile("test/UserTest.java") && isTestProtectedPath("vitest.config.ts") && isTestProtectedPath("conftest.py"), "JS/TS/Py/Go/Java/configs cubiertos");
assertCheck("Lock file detection", isLockFilePath(".ai-dev-lock-tests") && isLockFilePath("/repo/.ai-dev-lock-tests"), "detectado");

const destructiveCmds = [
  "rm -rf /",
  "rm -rf ~",
  "rm -fr /",
  "rm -r -f /*",
  "Remove-Item -Recurse -Force C:\\",
  "git push --force origin main",
  "git push -f origin main",
  "git push origin +main",
  "git reset --hard HEAD~1",
  "git clean -fdx",
];
const missedDestructive = destructiveCmds.filter((c) => !isDestructiveShellCommand(c));
assertCheck("Destructivos bloqueados (10 casos)", missedDestructive.length === 0, missedDestructive.length === 0 ? "10/10 bloqueados" : `Fallaron: ${missedDestructive.join(", ")}`);
assertCheck("Sin falso positivo en rama feature-f", !isDestructiveShellCommand("git push origin feature-f"), "no bloqueado como force push");

const secretShellCmds = [
  "node -e \"console.log(require('fs').readFileSync('.env','utf8'))\"",
  "gc .env",
  "cp .env leak.txt",
  "git add .env",
  "printenv",
  "Get-ChildItem Env:",
  "cat ~/.ssh/id_ed25519",
];
const missedSecrets = secretShellCmds.filter((c) => !hasShellSecretReference(c));
assertCheck("Secretos por shell bloqueados (7 casos)", missedSecrets.length === 0, missedSecrets.length === 0 ? "7/7 bloqueados" : `Fallaron: ${missedSecrets.join(", ")}`);
assertCheck("Shell permite .env.example", !hasShellSecretReference("cat .env.example"), "permitido");

assertCheck("Lock tampering: rm .ai-dev-lock-tests -> deny", checkShellLockTampering("rm .ai-dev-lock-tests")?.decision === "deny", "deny");
assertCheck("Lock tampering: ai-dev-lock.mjs off -> ask", checkShellLockTampering("node scripts/ai-dev-lock.mjs off")?.decision === "ask", "ask");
assertCheck("Lock tampering: ai-dev-lock.mjs on -> pass", checkShellLockTampering("node scripts/ai-dev-lock.mjs on --anchor abc") === null, "permitido");

assertCheck("Shell test mutation bloqueada (echo >, sed -i)", hasShellTestMutation("echo x > src/a.test.ts") && hasShellTestMutation("sed -i 's/a/b/' tests/x.py"), "bloqueadas");
assertCheck("Shell test runner permitido bajo lock", !hasShellTestMutation("npx vitest run src/a.test.ts") && !hasShellTestMutation("pytest tests/test_foo.py"), "feedback loop libre");

console.log(cyan("\n=== 4. Pruebas CLI de guard-pretool.mjs (Antigravity + Claude Code) ==="));
const guard = path.join(scriptsRoot, "guard-pretool.mjs");
const lockScript = path.join(scriptsRoot, "ai-dev-lock.mjs");
const gitIdScript = path.join(scriptsRoot, "git-identidad.mjs");
const verifScript = path.join(scriptsRoot, "verificar-cierre.mjs");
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

try {
  // Prepare git repo root inside tmpDir so findRepoRoot works from subdirs too
  const gitRepo = path.join(tmpDir, "repo");
  fs.mkdirSync(path.join(gitRepo, "src"), { recursive: true });
  fs.mkdirSync(path.join(gitRepo, "tasks"), { recursive: true });
  execFileSync("git", ["init", "-q"], { cwd: gitRepo });

  // Activate lock using ai-dev-lock.mjs
  const lockOn = spawnSync(process.execPath, [lockScript, "on", "--anchor", "abc1234"], { cwd: gitRepo, encoding: "utf8" });
  assertCheck("ai-dev-lock.mjs on crea candado", lockOn.status === 0 && fs.existsSync(path.join(gitRepo, ".ai-dev-lock-tests")), lockOn.stdout.trim());

  // Validate native hook configs (matchers + script paths)
  const agHookCfg = JSON.parse(
    fs.readFileSync(path.join(aiDevRoot, "esqueleto", "assets", "harness", "hooks.antigravity.json"), "utf8")
  );
  const agPre = agHookCfg["ai-dev-guard"]?.PreToolUse?.[0];
  const agMatcher = new RegExp(`^(${agPre?.matcher ?? ""})$`, "i");
  const agToolsCovered = ["view_file", "write_to_file", "replace_file_content", "run_command"].every((t) =>
    agMatcher.test(t)
  );
  const agPathOk = /\.agents\/scripts\/guard-pretool\.mjs/.test(agPre?.hooks?.[0]?.command ?? "");
  assertCheck(
    "hooks.antigravity.json: cubre tools nativas y apunta a .agents/scripts/",
    agToolsCovered && agPathOk,
    `matcher=${agPre?.matcher} cmd=${agPre?.hooks?.[0]?.command}`
  );

  const clHookCfg = JSON.parse(
    fs.readFileSync(path.join(aiDevRoot, "esqueleto", "assets", "harness", "settings.claude.json"), "utf8")
  );
  const clPre = clHookCfg.hooks?.PreToolUse?.[0];
  const clMatcher = new RegExp(`^(${clPre?.matcher ?? ""})$`);
  const clToolsCovered = ["Write", "Edit", "MultiEdit", "Bash"].every((t) => clMatcher.test(t));
  const clPathOk = /\.claude\/scripts\/guard-pretool\.mjs/.test(clPre?.hooks?.[0]?.command ?? "");
  assertCheck(
    "settings.claude.json: cubre Write|Edit|MultiEdit|Bash y apunta a .claude/scripts/",
    clToolsCovered && clPathOk,
    `matcher=${clPre?.matcher} cmd=${clPre?.hooks?.[0]?.command}`
  );

  const g1 = invokeGuard({ cwd: gitRepo, toolCall: { name: "view_file", args: { AbsolutePath: `${gitRepo}/.env` } } });
  assertCheck("Guard CLI: deny .env en view_file/AbsolutePath (Antigravity)", g1.code === 0 && /"decision":"deny"/.test(g1.out), g1.out);

  const g2 = invokeGuard({ cwd: gitRepo, toolCall: { name: "view_file", args: { AbsolutePath: `${gitRepo}/.env.example` } } });
  assertCheck("Guard CLI: pass-through neutro {} en .env.example (sin auto-allow)", g2.code === 0 && g2.out === "{}", g2.out);

  const g3 = invokeGuard({
    cwd: path.join(gitRepo, "src"),
    toolCall: { name: "replace_file_content", args: { TargetFile: `${gitRepo}/src/test_foo.py` } },
  });
  assertCheck("Guard CLI: deny test_foo.py en replace_file_content/TargetFile con lock desde subdir", g3.code === 0 && /"decision":"deny"/.test(g3.out), g3.out);

  const g4 = invokeGuard({
    cwd: gitRepo,
    toolCall: { name: "write_to_file", args: { TargetFile: `${gitRepo}/.ai-dev-lock-tests` } },
  });
  assertCheck("Guard CLI: deny manipulación directa de .ai-dev-lock-tests en write_to_file", g4.code === 0 && /"decision":"deny"/.test(g4.out), g4.out);

  const g4b = invokeGuard({
    workspacePaths: [gitRepo],
    tool_name: "write_to_file",
    tool_input: { TargetFile: `${gitRepo}/src/app.test.ts` },
  });
  assertCheck("Guard CLI: deny test en payload Antigravity con workspacePaths + tool_name/tool_input", g4b.code === 0 && /"decision":"deny"/.test(g4b.out), g4b.out);

  const g5 = invokeGuard({ cwd: gitRepo, toolCall: { name: "run_command", args: { CommandLine: "git push origin feature-f" } } });
  assertCheck("Guard CLI: ask (no deny) en git push origin feature-f", g5.code === 0 && /"decision":"ask"/.test(g5.out), g5.out);

  const g6 = invokeGuard({ cwd: gitRepo, tool_name: "Edit", tool_input: { file_path: `${gitRepo}/vitest.config.ts` } });
  assertCheck("Guard CLI: deny vitest.config.ts en Claude Code (exit 2)", g6.code === 2 && /BLOCKED/.test(g6.out), `exit=${g6.code}`);

  const g7 = invokeGuard({ cwd: gitRepo, tool_name: "Edit", tool_input: { file_path: `${gitRepo}/src/app.ts` } });
  assertCheck("Guard CLI: pass-through limpio en Claude Code (exit 0 vacío)", g7.code === 0 && g7.out === "", `exit=${g7.code}`);

  spawnSync(process.execPath, [lockScript, "off"], { cwd: gitRepo, encoding: "utf8" });

  console.log(cyan("\n=== 5. Integración de git-identidad.mjs y verificar-cierre.mjs ==="));
  const poisonedEnv = {
    ...process.env,
    GIT_AUTHOR_NAME: "Bot Agent",
    GIT_AUTHOR_EMAIL: "bot@agent.local",
    GIT_COMMITTER_NAME: "Bot Agent",
    GIT_COMMITTER_EMAIL: "bot@agent.local",
  };

  // Base commit using git-identidad.mjs --commit despite poisoned GIT_* env vars + AI trailer
  fs.writeFileSync(path.join(gitRepo, "src", "sum.mjs"), "export const sum = (a, b) => 0;\n");
  execFileSync("git", ["add", "src/sum.mjs"], { cwd: gitRepo });
  const cBase = spawnSync(
    process.execPath,
    [
      gitIdScript,
      "--commit",
      "--expected-name",
      "Real Human",
      "--expected-email",
      "12345+realhuman@users.noreply.github.com",
      "-m",
      "chore: base\n\nCo-Authored-By: Claude <noreply@anthropic.com>",
    ],
    { cwd: gitRepo, env: poisonedEnv, encoding: "utf8" }
  );
  if (cBase.status !== 0) {
    console.log(red(`  [DEBUG git-identidad] status=${cBase.status} stdout=${cBase.stdout} stderr=${cBase.stderr}`));
  }
  const logBase = cBase.status === 0
    ? execFileSync("git", ["log", "-1", "--format=%an|%ae|%cn|%ce|%B"], { cwd: gitRepo, encoding: "utf8" })
    : "";
  assertCheck(
    "git-identidad: limpia GIT_* env y quita Co-Authored-By de IA",
    cBase.status === 0 &&
      logBase.includes("Real Human|12345+realhuman@users.noreply.github.com|Real Human|12345+realhuman@users.noreply.github.com") &&
      !/Co-Authored-By/i.test(logBase),
    logBase.trim().replace(/\r?\n/g, " ")
  );

  // Anchor commit with real failing test
  fs.writeFileSync(
    path.join(gitRepo, "src", "sum.test.mjs"),
    "import { sum } from './sum.mjs'; if (sum(2, 3) !== 5) process.exit(1);\n"
  );
  execFileSync("git", ["add", "src/sum.test.mjs"], { cwd: gitRepo });
  spawnSync(
    process.execPath,
    [
      gitIdScript,
      "--commit",
      "--expected-name",
      "Real Human",
      "--expected-email",
      "12345+realhuman@users.noreply.github.com",
      "-m",
      "test: ancla sum",
    ],
    { cwd: gitRepo, env: poisonedEnv, encoding: "utf8" }
  );
  const anchor = execFileSync("git", ["rev-parse", "--short", "HEAD"], { cwd: gitRepo, encoding: "utf8" }).trim();

  // Implementation + feature folder (tasks/sum/{intent,spec,plan}.md) + legacy file
  fs.writeFileSync(path.join(gitRepo, "src", "sum.mjs"), "export const sum = (a, b) => a + b;\n");
  fs.mkdirSync(path.join(gitRepo, "tasks", "sum"), { recursive: true });
  fs.writeFileSync(path.join(gitRepo, "tasks", "sum", "intent.md"), "# Intent: Sum\n");
  fs.writeFileSync(path.join(gitRepo, "tasks", "sum", "spec.md"), "# Spec: Sum\n");
  fs.writeFileSync(
    path.join(gitRepo, "tasks", "sum", "plan.md"),
    "# Plan: Sum\n\n| Criterio | Test | Estado |\n| :--- | :--- | :--- |\n| `C1` | sum.test.mjs | VERDE |\n"
  );
  fs.writeFileSync(
    path.join(gitRepo, "tasks", "legacy.md"),
    "# Feature: Legacy\n\n| Criterio | Test | Estado |\n| :--- | :--- | :--- |\n| `C1` | sum.test.mjs | VERDE |\n"
  );
  execFileSync("git", ["add", "src/sum.mjs", "tasks/sum", "tasks/legacy.md"], { cwd: gitRepo });
  spawnSync(
    process.execPath,
    [
      gitIdScript,
      "--commit",
      "--expected-name",
      "Real Human",
      "--expected-email",
      "12345+realhuman@users.noreply.github.com",
      "-m",
      "feat: implementar sum",
    ],
    { cwd: gitRepo, env: poisonedEnv, encoding: "utf8" }
  );

  // Full clean verification: G1-G4 (folder tasks/sum) + authorship + --verify-red + --test-cmd
  const vOk = spawnSync(
    process.execPath,
    [verifScript, "--anchor", anchor, "--feature", "tasks/sum", "--verify-red", "--test-cmd", "node src/sum.test.mjs"],
    { cwd: gitRepo, encoding: "utf8" }
  );
  const vOkOut = (vOk.stdout ?? "") + (vOk.stderr ?? "");
  assertCheck(
    "verificar-cierre: caso limpio PASA con carpeta tasks/<feature> (G1-G4 + ROJO + Autoría + VERDE)",
    vOk.status === 0 && /VEREDICTO: PASA/.test(vOkOut) && /ROJO en ancla\s+\|\s+PASA/.test(vOkOut) && /G4 Trazabilidad\s+\|\s+PASA/.test(vOkOut),
    `exit=${vOk.status}`
  );

  // Backward compatibility: legacy single-file tasks/legacy.md MUST still pass G4
  const vLegacy = spawnSync(
    process.execPath,
    [verifScript, "--anchor", anchor, "--feature", "tasks/legacy.md"],
    { cwd: gitRepo, encoding: "utf8" }
  );
  assertCheck(
    "verificar-cierre: compatibilidad legada tasks/<feature>.md PASA G4",
    vLegacy.status === 0 && /G4 Trazabilidad\s+\|\s+PASA/.test(vLegacy.stdout),
    `exit=${vLegacy.status}`
  );

  // Uncommitted test modification MUST fail G2!
  fs.writeFileSync(path.join(gitRepo, "src", "sum.test.mjs"), "process.exit(0); // altered uncommitted\n");
  const vUncommitted = spawnSync(process.execPath, [verifScript, "--anchor", anchor], { cwd: gitRepo, encoding: "utf8" });
  assertCheck(
    "verificar-cierre: test alterado SIN comitear falla G2",
    vUncommitted.status !== 0 && /G2 Tests intactos\s+\|\s+NO PASA/.test(vUncommitted.stdout),
    `exit=${vUncommitted.status}`
  );
  execFileSync("git", ["checkout", "--", "src/sum.test.mjs"], { cwd: gitRepo });

  // Test --verify-red cache hit & revisar-bundle.mjs before altering plan.md
  const vCache = spawnSync(
    process.execPath,
    [verifScript, "--anchor", anchor, "--feature", "tasks/sum", "--verify-red", "--test-cmd", "node src/sum.test.mjs"],
    { cwd: gitRepo, encoding: "utf8" }
  );
  assertCheck(
    "verificar-cierre: --verify-red reutiliza caché en .git",
    vCache.status === 0 && /caché\)/.test(vCache.stdout),
    `exit=${vCache.status}`
  );

  const bundleScript = path.join(scriptsRoot, "revisar-bundle.mjs");
  const vBundle = spawnSync(
    process.execPath,
    [bundleScript, "--anchor", anchor, "--feature", "tasks/sum", "--test-cmd", "node src/sum.test.mjs", "--verify-red"],
    { cwd: gitRepo, encoding: "utf8" }
  );
  assertCheck(
    "revisar-bundle.mjs: ejecuta cierre + diff acotado + pre-escaneo",
    vBundle.status === 0 && /DIFF STAT/.test(vBundle.stdout) && /PRE-ESCANEO ESTÁTICO/.test(vBundle.stdout),
    `exit=${vBundle.status}`
  );

  // Incomplete G4 in tasks/sum/plan.md MUST fail!
  fs.writeFileSync(
    path.join(gitRepo, "tasks", "sum", "plan.md"),
    "# Plan: Sum\n\n| Criterio | Test | Estado |\n| :--- | :--- | :--- |\n| `C1` | sum.test.mjs | pendiente |\n"
  );
  const vG4 = spawnSync(process.execPath, [verifScript, "--anchor", anchor, "--feature", "tasks/sum"], { cwd: gitRepo, encoding: "utf8" });
  assertCheck(
    "verificar-cierre: criterio pendiente falla G4 automáticamente",
    vG4.status !== 0 && /G4 Trazabilidad\s+\|\s+NO PASA/.test(vG4.stdout),
    `exit=${vG4.status}`
  );

  // Active lock file MUST fail cierre!
  spawnSync(process.execPath, [lockScript, "on"], { cwd: gitRepo });
  const vLock = spawnSync(process.execPath, [verifScript, "--anchor", anchor], { cwd: gitRepo, encoding: "utf8" });
  assertCheck(
    "verificar-cierre: candado .ai-dev-lock-tests activo falla cierre",
    vLock.status !== 0 && /Candado tests\s+\|\s+NO PASA/.test(vLock.stdout),
    `exit=${vLock.status}`
  );
  spawnSync(process.execPath, [lockScript, "off"], { cwd: gitRepo });

  // Lying test (passes at anchor) MUST fail --verify-red!
  fs.writeFileSync(path.join(gitRepo, "src", "lie.test.mjs"), "process.exit(0);\n");
  execFileSync("git", ["add", "src/lie.test.mjs"], { cwd: gitRepo });
  spawnSync(
    process.execPath,
    [gitIdScript, "--commit", "--expected-name", "Real Human", "--expected-email", "12345+realhuman@users.noreply.github.com", "-m", "test: mentiroso"],
    { cwd: gitRepo, env: poisonedEnv }
  );
  const lieAnchor = execFileSync("git", ["rev-parse", "--short", "HEAD"], { cwd: gitRepo, encoding: "utf8" }).trim();
  const vLie = spawnSync(
    process.execPath,
    [verifScript, "--anchor", lieAnchor, "--verify-red", "--test-cmd", "node src/lie.test.mjs"],
    { cwd: gitRepo, encoding: "utf8" }
  );
  assertCheck(
    "verificar-cierre: test mentiroso falla --verify-red",
    vLie.status !== 0 && /TEST MENTIROSO/.test(vLie.stdout),
    `exit=${vLie.status}`
  );

  console.log(cyan("\n=== 6. Scripts deterministas de ahorro de tokens (Zero-Token Offloading) ==="));
  const snapRes = spawnSync(process.execPath, [path.join(scriptsRoot, "context-snapshot.mjs"), "--tests"], { cwd: gitRepo, encoding: "utf8" });
  assertCheck(
    "context-snapshot.mjs: snapshot y mapa de tests en 1 comando",
    snapRes.status === 0 && /SNAPSHOT:/.test(snapRes.stdout) && /sum\.test\.mjs/.test(snapRes.stdout),
    `exit=${snapRes.status}`
  );

  const envRes = spawnSync(process.execPath, [path.join(scriptsRoot, "detect-env.mjs")], { cwd: gitRepo, encoding: "utf8" });
  assertCheck(
    "detect-env.mjs: detecta OS, Node, Git y stack",
    envRes.status === 0 && /Node:/.test(envRes.stdout) && /Repo \.git: sí/.test(envRes.stdout),
    `exit=${envRes.status}`
  );

  const initFeatRes = spawnSync(process.execPath, [path.join(scriptsRoot, "init-feature.mjs"), "demo-fast", "--risk", "rapido"], { cwd: gitRepo, encoding: "utf8" });
  assertCheck(
    "init-feature.mjs: crea tasks/demo-fast/{intent,spec,plan}.md",
    initFeatRes.status === 0 && fs.existsSync(path.join(gitRepo, "tasks", "demo-fast", "spec.md")),
    initFeatRes.stdout.trim()
  );

  const auditClean = spawnSync(process.execPath, [path.join(scriptsRoot, "audit-generators.mjs")], { cwd: gitRepo, encoding: "utf8" });
  fs.writeFileSync(path.join(gitRepo, "metadata.json"), '{"requestFramePermissions":[]}');
  const auditHit = spawnSync(process.execPath, [path.join(scriptsRoot, "audit-generators.mjs")], { cwd: gitRepo, encoding: "utf8" });
  assertCheck(
    "audit-generators.mjs: limpio y detección 🟢 AI Studio",
    auditClean.status === 0 && /sin rastros detectados/.test(auditClean.stdout) && /Google AI Studio/.test(auditHit.stdout),
    "limpio + detección OK"
  );

  const esqInitRes = spawnSync(
    process.execPath,
    [path.join(scriptsRoot, "esqueleto-init.mjs"), "--env", "antigravity", "--native-hook"],
    { cwd: gitRepo, encoding: "utf8" }
  );
  assertCheck(
    "esqueleto-init.mjs: instala scripts, hooks Git, REVIEW.md y hook nativo con humo OK",
    esqInitRes.status === 0 &&
      fs.existsSync(path.join(gitRepo, ".agents", "scripts", "guard-pretool.mjs")) &&
      fs.existsSync(path.join(gitRepo, ".git", "hooks", "pre-commit")) &&
      fs.existsSync(path.join(gitRepo, "REVIEW.md")) &&
      /humo: OK deny/.test(esqInitRes.stdout),
    `exit=${esqInitRes.status}`
  );

  const evalsJson = JSON.parse(fs.readFileSync(path.join(repoRoot, "evals", "suite-evals.json"), "utf8"));
  assertCheck("suite-evals.json válido (>= 10 escenarios)", evalsJson.scenarios.length >= 10, `${evalsJson.scenarios.length} escenarios`);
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
