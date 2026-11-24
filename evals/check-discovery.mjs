#!/usr/bin/env node
/**
 * check-discovery.mjs — Cross-platform skills.sh discovery verifier (0 dependencies).
 * Strips ANSI escape sequences and validates monorepo + ai-dev bundle discovery counts.
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const stripAnsi = (s) => String(s || "").replace(/\x1B\[[0-9;?]*[ -/]*[@-~]/g, "");

function countSkills(dir) {
  let n = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) n += countSkills(full);
    else if (entry.isFile() && entry.name === "SKILL.md") n++;
  }
  return n;
}

function verifyTarget(target, expected) {
  const res = spawnSync("npx", ["--yes", "skills", "add", target, "--list"], {
    shell: true,
    encoding: "utf8",
    env: { ...process.env, NO_COLOR: "1" },
  });
  const out = stripAnsi((res.stdout || "") + (res.stderr || ""));
  console.log(out);
  if (res.status !== 0) {
    console.error(`ERROR: skills add ${target} --list exited with code ${res.status}`);
    process.exit(res.status || 1);
  }
  if (!out.includes(`Found ${expected} skills`)) {
    console.error(`ERROR: Expected "Found ${expected} skills" for "${target}"`);
    process.exit(1);
  }
  console.log(`[PASS] skills.sh discovery (${target}) — Found ${expected} skills`);
}

verifyTarget(".", countSkills("skills"));
verifyTarget("./skills/ai-dev", countSkills("skills/ai-dev"));
