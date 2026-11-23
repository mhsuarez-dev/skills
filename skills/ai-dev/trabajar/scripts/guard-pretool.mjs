#!/usr/bin/env node
/**
 * guard-pretool.mjs — Deterministic PreToolUse guardrail (0 dependencies).
 * Compatible with Antigravity (.agents/hooks.json) and Claude Code (.claude/settings.json).
 *
 * Rules enforced:
 *  1. DENY reading/editing secrets (.env*, secrets/**, .ssh, aws credentials) except .env.example
 *  2. DENY editing test files while .ai-dev-lock-tests exists in project root (feedback-loop protection)
 *  3. DENY destructive git/shell commands (push --force, reset --hard, rm -rf /)
 *  4. ASK before git push or production deploy commands
 */
import fs from "node:fs";
import path from "node:path";

const raw = fs.readFileSync(0, "utf8").trim();
if (!raw) process.exit(0);

let payload;
try {
  payload = JSON.parse(raw);
} catch {
  process.exit(0);
}

const isAntigravity = Boolean(payload.toolCall);
const toolName = String(payload.toolCall?.name || payload.tool_name || "").toLowerCase();
const args = payload.toolCall?.args || payload.tool_input || {};
const cwd = payload.cwd || process.cwd();

const filePath = String(
  args.Path || args.path || args.file_path || args.TargetFile || args.AbsolutePath || ""
).replace(/\\/g, "/");
const cmd = String(args.CommandLine || args.command || "");

function respond(decision, reason) {
  if (isAntigravity) {
    process.stdout.write(JSON.stringify(reason ? { decision, reason } : { decision }));
    process.exit(0);
  }
  // Claude Code PreToolUse contract: exit 2 blocks with stderr message; exit 0 allows
  if (decision === "deny") {
    process.stderr.write(`BLOCKED: ${reason}\n`);
    process.exit(2);
  }
  if (decision === "ask" || decision === "force_ask") {
    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: "ask",
          permissionDecisionReason: reason,
        },
      })
    );
    process.exit(0);
  }
  process.exit(0);
}

const isFileTool = /read|view|write|edit|replace|multi_replace/.test(toolName);
const isWriteTool = /write|edit|replace|multi_replace/.test(toolName);
const isShellTool = /command|bash|shell/.test(toolName);

// 1. Secret files guard
if (isFileTool && filePath) {
  const base = path.basename(filePath).toLowerCase();
  const isEnvSecret = /^\.env(\..+)?$/.test(base) && !/^\.env\.(example|sample|template)$/.test(base);
  const isSecretPath = /(^|\/)(secrets|credentials|\.ssh)(\/|$)/i.test(filePath) || /\.pem$|\.key$/i.test(base);
  if (isEnvSecret || isSecretPath) {
    respond("deny", `Acceso bloqueado a archivo sensible (${base}). Usa variables de entorno o .env.example.`);
  }
}

// 2. Test-file lock guard during implementation/fix loop
if (isWriteTool && filePath) {
  const lockFile = path.join(cwd, ".ai-dev-lock-tests");
  const isTestFile =
    /\.(test|spec)\.[a-z0-9]+$/i.test(filePath) ||
    /(^|\/)(__tests__|tests|e2e)\//i.test(filePath);
  if (isTestFile && fs.existsSync(lockFile)) {
    respond(
      "deny",
      `Tests congelados (.ai-dev-lock-tests activo): no edites '${path.basename(filePath)}'. Corrige el código de producción o pide autorización explícita al usuario.`
    );
  }
}

// 3. Shell guardrails (destructive blocks + push/prod gate)
if (isShellTool && cmd) {
  if (/git\s+push\b.*(--force\b|-f\b|--force-with-lease\b)/i.test(cmd)) {
    respond("deny", "Bloqueado: git push forzado prohibido por política de seguridad.");
  }
  if (/git\s+reset\s+--hard\b/i.test(cmd) || /rm\s+-rf\s+(\/|~|\*)\b/i.test(cmd)) {
    respond("deny", "Bloqueado: comando destructivo detectado. Requiere ejecución manual del usuario.");
  }
  if (/\b(cat|type|get-content|printenv|env)\b.*\.(env|pem|key)\b/i.test(cmd)) {
    respond("deny", "Bloqueado: no leer archivos de secretos desde terminal.");
  }
  if (/\bgit\s+push\b/i.test(cmd)) {
    respond("ask", "Puerta de publicación: confirma que deseas ejecutar git push.");
  }
  if (/\bdeploy\b.*\bprod(uction)?\b/i.test(cmd) || /\bvercel\s+--prod\b/i.test(cmd)) {
    respond("force_ask", "Puerta de producción: se requiere autorización explícita del usuario antes de desplegar.");
  }
}

respond("allow");
