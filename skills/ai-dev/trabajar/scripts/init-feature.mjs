#!/usr/bin/env node
/**
 * init-feature.mjs — Scaffolds tasks/<slug>/{intent,spec,plan}.md in 1 command (0 dependencies).
 * Saves reading 3 template files into LLM context during /trabajar Etapa 2.
 *
 * Usage:
 *   node init-feature.mjs <slug> [--title "<name>"] [--risk rapido|medio|alto] [--strategy "<str>"]
 */
import fs from "node:fs";
import path from "node:path";
import { findRepoRoot } from "./test-patterns.mjs";

const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith("--"));
if (!slug) {
  console.error("Uso: node init-feature.mjs <slug> [--title \"...\"] [--risk rapido|medio|alto]");
  process.exit(1);
}

function getOpt(flag, fallback = "") {
  const idx = args.indexOf(flag);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
}

const title = getOpt("--title", slug);
const risk = getOpt("--risk", "medio");
const strategy = getOpt("--strategy", "Tests puntuales / formales");

const repoRoot = findRepoRoot(process.cwd());
const dir = path.join(repoRoot, "tasks", slug);
fs.mkdirSync(dir, { recursive: true });

const files = {
  "intent.md": `# Intent: ${title}

- **Estado**: \`borrador\`
- **Riesgo**: \`${risk}\` — *Motivo*: [qué toca y qué impacta]
- **Ruta y Estrategia**: \`Con flujo\` · \`${strategy}\`

## Problema y Resultado
- **Dolor**: [qué resuelve]
- **Resultado esperado**: [qué cambia y cómo se comprueba]
- **Afectados / Restricciones**: [módulos, seguridad, marca]
- **Decisiones previas**: [acuerdos del widget]
`,
  "spec.md": `# Spec: ${title}

- **Origen**: \`./intent.md\` · **Estado**: \`borrador\`

## Criterios verificables (máx. 3 por bloque)
- \`C1\`: [condición observable + comprobación]

## Prohibido / Límites y Fallos
- **Prohibido / No cubre**: [transiciones prohibidas y exclusiones]
- **Límites**: [mín-1 / mín / máx / máx+1]
- **Fallos esperados**: [red, timeout, dato inválido]
- **Atención (Seguridad / Marca / UX)**: [alertas o sin alertas]
`,
  "plan.md": `# Plan: ${title}

- **Origen**: \`./spec.md\` · **Estado**: \`borrador\`

## Diseño técnico y alcance
- **Contrato**: [firmas/tipos/selectores] · **Permitidos**: \`[rutas]\` · **Patrón**: \`[archivo]\`
- **Tests existentes del área**: \`[rutas o 0 cobertura previa]\`
- **Riesgos / Setup**: \`[checks | No aplica]\` · \`[comando acotado]\`

## Orden de trabajo (≤ 5 pasos)
1. [ ] \`T1\` — [paso] · Ancla: \`-\` · Impl: \`-\`

## Trazabilidad (\`G4\`) y Evidencia
| Criterio | Test y método aprobado | Estado |
| :--- | :--- | :--- |
| \`C1\` | \`[escenario + método]\` | \`pendiente\` |

- **ROJO post-ancla**: \`-\` | **VERDE + Regresión**: \`-\`
- **\`verificar-cierre.mjs\`**: \`pendiente\`
- **Revisión (\`/revisar\`)**: \`no ejecutada\`
`,
};

const created = [];
for (const [name, content] of Object.entries(files)) {
  const dst = path.join(dir, name);
  if (!fs.existsSync(dst)) {
    fs.writeFileSync(dst, content, "utf8");
    created.push(name);
  }
}

console.log(`tasks/${slug}/ listo (creados: ${created.join(", ") || "ya existían"})`);
