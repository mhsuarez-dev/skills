---
name: esqueleto
description: >-
  Guía la elección puntuada de stack tecnológico, genera el esqueleto mínimo
  funcional verificado con runner de tests y arnés determinista (hooks y
  verificar-cierre), y configura git local y remoto opcional. Usar ante
  /esqueleto o cuando el usuario pida elegir stack o crear la base inicial tras
  /arrancar.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y agentes compatibles con Agent Skills).
metadata:
  version: "0.1.0-beta"
  suite: ai-dev
---

# `/esqueleto` — Stack Asistido, Base Funcional y Arnés Determinista

Reglas transversales: [agent-template.md](../trabajar/references/agent-template.md) § 1. Nunca auto-encadena `/trabajar`.
Requisito previo: debe existir `docs/PRD.md` (si falta, detente y sugiere `/arrancar`; si es externo, audítalo contra [checklist-descubrimiento.md](../arrancar/references/checklist-descubrimiento.md)).

## Flujo

### 0. Entorno y dependencias base
Verifica `git`, el runtime requerido (Node/Python/etc.) y si hay MCP de docs vigente (ej. Context7). Si falta algo, explícalo en 3–4 líneas y pregunta directo en chat antes de guiar la instalación (1 comando por vez).

### 1. Restricciones desde `docs/PRD.md`
Lista en 1 línea por ítem las restricciones cerradas (plataforma, datos, auth, pagos, presupuesto, conectividad, seguridad) y las incógnitas abiertas que afecten al stack. Resuelve 1–2 incógnitas directo en chat (≥ 3 en 2 turnos).

### 2. Propuesta de stack puntuada (`references/matriz-stack.md`)
1. **Investigación vigente**: usa `explorador` (o consulta oficial) para verificar versiones estables/LTS y costos reales frente al presupuesto de la PRD. Prohibido asumir datos de entrenamiento sin verificar.
2. **Presentación compacta (1 turno escaneable)**: entrega en un solo mensaje claro:
   - Tabla comparativa de 2–3 combinaciones puntuadas sobre `60` + costos verificados.
   - Tabla breve de seguridad por opción (`incluida` / `la implementa el agente` / `paso externo`).
   - Explicación Micro-Tutor (3–4 líneas por pieza clave).
   - Cierra con *«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»* si hay ≥ 3 piezas a elegir en Turno N+1 (o pregunta directo en chat si el usuario elige 1 combinación completa).

### 3. Checkpoint de identidad visual
Si el proyecto tiene UI y falta `docs/MARCA.md`, advierte en 2–3 líneas el retrabajo de estilizar sin marca y pregunta directo en chat si pausa para `/marca` o sigue con tema neutro provisional.

### 4. Generación del esqueleto mínimo + Arnés determinista
- **Git y remoto**: ejecuta `git init` si no existe repo; pregunta directo en chat si conecta remoto ahora o queda solo local.
- **Scaffolding oficial**: usa el generador oficial del stack elegido (mínimo viable, cero capas prematuras).
- **Seguridad base**: `.gitignore` (excluyendo `.env*` y `.ai-dev-lock-tests`), `.env.example` y `README.md` raíz.
- **Runner de tests**: configura el runner unitario/integración del stack (y E2E/navegador si es app web). Si agrega un test de humo inicial, explica en 2 líneas qué verifica antes de comitearlo.
- **Arnés determinista (recomendado)**: pregunta en chat si instala las protecciones locales del arnés:
  - Copia `guard-pretool.mjs` y `verificar-cierre.ps1`/`.sh` desde `../trabajar/scripts/` a `.agents/scripts/` (Antigravity) o `.claude/scripts/` (Claude Code) o `scripts/`.
  - Copia la plantilla correspondiente desde `./assets/harness/` (`hooks.antigravity.json` → `.agents/hooks.json`, `settings.claude.json` → `.claude/settings.json`, o `pre-commit.sample` → `.git/hooks/pre-commit`).
  - Copia `REVIEW.md` desde `../revisar/assets/review-template.md` a la raíz si el usuario usará `/revisar`.

### 5. Verificación real (evidencia cruda)
Ejecuta y pega salida real resumida de: instalación limpia → build → comando de tests → verificación de inicio/humo (0 errores de consola si es web). Corrige cualquier fallo antes de cerrar.

### 6. Documentación, commits y cierre
- Actualiza `docs/PRD.md` (§ 6 stack), `AGENTS.md` (comandos reales + salida sana esperada) y `MEMORY.md`.
- Commits en español: `docs: arranque del proyecto` (si faltaba) y `chore: esqueleto inicial con <stack>`.
- Reporte de cierre breve: stack, salidas reales, **cápsula Micro-Tutor ≤ 150 palabras** (+ 3 recursos solo si hubo concepto nuevo clave), estado `git status limpio` y pregunta final directo en chat sobre `push` inicial y pasar a `/trabajar`.
