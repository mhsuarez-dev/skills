---
name: esqueleto
description: >-
  Propone stack puntuado sobre 60, crea la base mínima funcional e instala en 1
  comando el arnés determinista (.mjs, hooks Git y hook nativo). Usar ante
  /esqueleto tras /arrancar.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y entornos Agent Skills).
metadata:
  version: "0.1.0-beta"
  suite: ai-dev
---

# `/esqueleto` — Stack, Base Funcional y Arnés en 1 Comando

Reglas base: [reglas.md](../trabajar/references/reglas.md). Nunca auto-encadena `/trabajar`. Requiere `docs/PRD.md` (si es externo, audítalo contra [checklist-descubrimiento.md](../arrancar/references/checklist-descubrimiento.md)).

> **Ahorro de cuota**: la fase de copia y verificación puede correr con sesión en modelo **Rápido / Económico**.

## Flujo

1. **Entorno (1 comando)**: corre `node <ruta_skill_trabajar>/scripts/detect-env.mjs` y verifica `git`, `gh`, **Node `>= 20`** y runtime del stack. Si falta algo, guía 1 comando por vez.
2. **Restricciones y Stack ([matriz-stack.md](./references/matriz-stack.md))**:
   - Resume en 1 línea por ítem las restricciones de `docs/PRD.md` y resuelve incógnitas con widget nativo.
   - Verifica versiones LTS y costos vigentes (delega en `explorador` con su modelo `Ligero` de `AGENTS.md` solo si requiere varias consultas web) y guárdalos en `docs/PRD.md` para no re-consultar después.
   - Entrega en **1 turno escaneable**: tabla puntuada `/60` (2–3 opciones) + costos + tabla breve de seguridad + Micro-Tutor claro (2–3 líneas por pieza), y pregunta elección en widget.
3. **Identidad visual**: si tiene UI y falta `docs/MARCA.md`, pregunta en widget si pausar para `/marca` o seguir con tema neutro.
4. **Scaffolding + Arnés unificado**:
   - Ejecuta `git init` si falta y pregunta en widget si conecta remoto ahora o queda local.
   - Genera esqueleto mínimo oficial (sin capas prematuras) + `.env.example` + runner de tests.
   - Pregunta si instala hook nativo del entorno y corre **1 solo comando**:
     ```bash
     node <ruta_skill_trabajar>/scripts/esqueleto-init.mjs --env <antigravity|claude|opencode|codex|generic> [--native-hook] --apply-git
     ```
     *(Copia todos los scripts `.mjs`, instala hooks Git agnósticos `pre-commit`/`commit-msg`, crea `REVIEW.md`, configura `.gitignore`/`.gitattributes`, aplica identidad `gh` y prueba `guard-pretool.mjs`).*
5. **Verificación real**: corre instalación limpia → build → test humo → `git-identidad.mjs --check` → humo app (0 errores consola si web), truncando salidas largas. Corrige fallos antes de cerrar.
6. **Cierre**: actualiza `docs/PRD.md` (§ 6), `AGENTS.md` (comandos/rutas reales) y `MEMORY.md`; comitea con `git-identidad.mjs --commit`; entrega reporte compacto + consejo de abrir chat nuevo para `/trabajar` + widget (`push` / `/trabajar` / pausar).
