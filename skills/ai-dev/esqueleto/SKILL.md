---
name: esqueleto
description: >-
  Guía la elección puntuada de stack tecnológico, genera el esqueleto mínimo
  funcional verificado con runner de tests y arnés determinista multiplataforma
  (hooks git agnósticos, guard-pretool.mjs, git-identidad.mjs y
  verificar-cierre.mjs), y configura git local y remoto opcional. Usar ante
  /esqueleto o al crear la base inicial tras /arrancar.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y agentes compatibles con Agent Skills).
metadata:
  version: "0.1.0-beta"
  suite: ai-dev
---

# `/esqueleto` — Stack Asistido, Base Funcional y Arnés Determinista

Reglas transversales: [reglas.md](../trabajar/references/reglas.md). Nunca auto-encadena `/trabajar`.
Requisito previo: debe existir `docs/PRD.md` (si falta, detente y sugiere `/arrancar`; si es externo, audítalo contra [checklist-descubrimiento.md](../arrancar/references/checklist-descubrimiento.md)).

## Flujo

### 0. Entorno y dependencias base
Verifica `git`, `gh auth status` (cuenta de GitHub autenticada para autoría real), **Node.js `>= 20`** (requerido por el arnés `.mjs`), el runtime del stack y si hay MCP de docs vigente (ej. Context7). Si falta algo, explícalo en 3–4 líneas y guía la instalación de 1 comando por vez.

### 1. Restricciones desde `docs/PRD.md`
Lista en 1 línea por ítem las restricciones cerradas (plataforma, datos, auth, pagos, presupuesto, conectividad, seguridad) y las incógnitas abiertas que afecten al stack. Resuelve las incógnitas usando herramienta nativa si hay opciones ([reglas.md](../trabajar/references/reglas.md) § 1).

### 2. Propuesta de stack puntuada (`references/matriz-stack.md`)
1. **Investigación vigente**: usa `explorador` (pasando su modelo de `AGENTS.md`) o consulta oficial para verificar versiones estables/LTS y costos reales frente al presupuesto de la PRD. Prohibido asumir datos de entrenamiento sin verificar.
2. **Presentación compacta (1 turno escaneable)**: entrega tabla comparativa de 2–3 combinaciones puntuadas sobre `60` + costos verificados + tabla breve de seguridad (`incluida` / `la implementa el agente` / `paso externo`) + Micro-Tutor (3–4 líneas por pieza clave), y lanza la herramienta nativa de preguntas para elegir la combinación o piezas.

### 3. Checkpoint de identidad visual
Si el proyecto tiene UI y falta `docs/MARCA.md`, advierte en 2–3 líneas el retrabajo de estilizar sin marca y usa la herramienta nativa para elegir entre pausar para `/marca` o seguir con tema neutro provisional.

### 4. Generación del esqueleto mínimo + Arnés determinista
- **Git e identidad**: ejecuta `git init` si no existe repo; usa la herramienta nativa para preguntar si conecta remoto ahora o queda solo local.
- **Scaffolding oficial**: usa el generador oficial del stack elegido (mínimo viable, cero capas prematuras).
- **Seguridad base**: `.gitignore` (excluyendo `.env*`, `!.env.example` y `.ai-dev-lock-tests`), `.env.example`, `.gitattributes` (`*.sh`, `*.mjs`, `*.sample` con `eol=lf`) y `README.md` raíz.
- **Runner de tests**: configura el runner unitario/integración del stack (y E2E/navegador si es app web). Si agrega un test de humo inicial, explica en 2 líneas llanas qué verifica antes de comitearlo.
- **Arnés determinista (dos capas)**:
  1. **Scripts unificados (siempre)**: copia `test-patterns.mjs`, `guard-pretool.mjs`, `ai-dev-lock.mjs`, `git-identidad.mjs` y `verificar-cierre.mjs` desde `../trabajar/scripts/` a `.agents/scripts/` (Antigravity), `.claude/scripts/` (Claude Code) o `scripts/` (OpenCode/Codex/otros). Ejecuta `node <ruta>/git-identidad.mjs --apply` para fijar la cuenta autenticada de GitHub en local y `gh auth setup-git`.
  2. **Hooks Git agnósticos (siempre en todo entorno)**: copia `./assets/harness/pre-commit.sample` → `.git/hooks/pre-commit` y `commit-msg.sample` → `.git/hooks/commit-msg` (con `chmod +x`). Protegen secretos, bloqueo de tests, autoría Git y eliminan trailers `Co-Authored-By` de IA sin depender del entorno.
  3. **Hook nativo adicional (si el entorno lo soporta)**: pregunta con herramienta nativa si instala `hooks.antigravity.json` → `.agents/hooks.json` (verificar que `command` apunte a `./.agents/scripts/guard-pretool.mjs`) o `settings.claude.json` → `.claude/settings.json` (incluye `includeCoAuthoredBy: false`). Si se instala, ejecuta una **prueba de humo** alimentando un payload JSON con nombres y argumentos nativos del entorno (ej. `view_file` + `AbsolutePath` / `write_to_file` + `TargetFile` en Antigravity; `Edit` + `file_path` en Claude Code) contra `guard-pretool.mjs` y verifica respuesta `deny`. *(Nota operativa: si el entorno cachea agentes o hooks al iniciar sesión —ej. Antigravity—, los cambios aplican al abrir una nueva sesión).*
  4. Copia `REVIEW.md` desde `../revisar/assets/review-template.md` a la raíz.

### 5. Verificación real (evidencia cruda)
Ejecuta y pega salida real resumida de: instalación limpia → build → comando de tests → prueba de humo del arnés (`git-identidad.mjs --check`) → inicio/humo de la app (0 errores de consola si es web). Corrige cualquier fallo antes de cerrar.

### 6. Documentación, commits y cierre
- Actualiza `docs/PRD.md` (§ 6 stack), `AGENTS.md` (comandos reales, rutas exactas de `verificar-cierre.mjs` y `git-identidad.mjs`, y salida sana esperada) y `MEMORY.md`.
- Commits en español vía `git-identidad.mjs --commit`: `docs: arranque del proyecto` (si faltaba) y `chore: esqueleto inicial con <stack>`.
- Reporte de cierre ([reglas.md](../trabajar/references/reglas.md) § 5) y pregunta final con herramienta nativa (hacer `push` inicial / pasar a `/trabajar` / pausar).
