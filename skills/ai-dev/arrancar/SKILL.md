---
name: arrancar
description: >-
  Inicia proyecto nuevo o inspecciona uno existente: PRD en 2 turnos,
  AGENTS.md, MEMORY.md, 3 subagentes, stack con trade-offs, base funcional y
  arnés determinista (.mjs + hooks Git). Usar ante /arrancar.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y entornos Agent Skills).
metadata:
  version: "0.2.0-beta"
  suite: ai-dev
---

# `/arrancar` — Base Macro, Stack y Arnés Determinista

Reglas base (preguntas cortas, claridad, Micro-Tutor, caché, Git): [reglas.md](../trabajar/references/reglas.md). Carriles y equipo: [carriles.md](../trabajar/references/carriles.md).

## Fase 1 — Definición Macro (o Modo Inspección)

1. **Memoria global**: lee `~/.ai-dev/APRENDIZAJES.md` (si falta, créalo desde [aprendizajes-template.md](./assets/aprendizajes-template.md)) e integra reglas activas en `AGENTS.md`.
2. **Proyecto nuevo vs. existente**:
   - **Nuevo**: acuerda carpeta/nombre (pregunta abierta). Si la idea es difusa, ordénala en 2–3 caminos (3 líneas c/u) y confirma en widget.
   - **Existente (Modo Inspección)**: inspecciona en solo lectura estructura, stack, posibles rastros de generadores y corre tests actuales para línea base sin editar nada; pregunta solo lo que el código no responde.
3. **Entrevista dinámica**: pregunta en widget solo decisiones abiertas y caras (problema, usuarios, reglas prohibidas, presupuesto real verificado vía web si aplica, plataforma/datos/auth/pagos, alcance v1 e identidad visual). Aplica Micro-Tutor breve (2–3 líneas por decisión). Ninguna decisión cara cierra sin confirmación explícita.
4. **Checkpoint del PRD (2 turnos)**:
   - **Turno N (texto)**: desglose completo con estados (`CONFIRMADO`/`PROPUESTO`/`PENDIENTE`/`NO APLICA`) y cierre: *«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»*.
   - **Turno N+1**: tras ajustes, aprueba en widget.
5. **Escritura base y equipo mínimo**:
   - Traduce los perfiles (`Rápido` / `Frontera`) al catálogo real de tu entorno para la sesión principal y los **3 subagentes** (`tester`, `trabajador` y `revisor`, ver [carriles.md](../trabajar/references/carriles.md)) y confirma en widget.
   - Genera `docs/PRD.md` ([prd-template.md](./assets/prd-template.md)), `AGENTS.md` ([agents-template.md](./assets/agents-template.md)), `MEMORY.md` ([memory-template.md](./assets/memory-template.md)), `tasks/.gitkeep` y los 3 subagentes con `tools:` reales verificadas.
   - Pregunta en widget: `(Recomendada) Seguir con Stack y Arnés (Fase 2)` / `Definir marca (/marca)` / `Pausar aquí`.

## Fase 2 — Stack, Esqueleto y Arnés en 1 Comando

1. **Stack y costos**: verifica versiones LTS/costos vigentes si aplica, entrega **2–3 opciones** con pros, contras, costos y seguridad en 1 turno escaneable + Micro-Tutor breve, y decide en widget. Si tiene UI y falta `docs/MARCA.md`, pregunta si pausar para `/marca` o seguir con tema neutro.
2. **Scaffolding + Arnés**:
   - Ejecuta `git init` si falta y pregunta si conectar remoto ahora o seguir local.
   - Genera esqueleto mínimo funcional (sin capas prematuras) + `.env.example` + runner de tests. Si aplica al stack (UI/diseño, docs tipo Context7 o E2E tipo Playwright), sugiere skills/herramientas útiles en widget antes de instalar nada.
   - Pregunta si instala hook nativo del entorno y corre **1 comando**:
     ```bash
     node <ruta_skill_trabajar>/scripts/esqueleto-init.mjs --env <antigravity|claude|opencode|codex|generic> [--native-hook] --apply-git
     ```
     *(Copia los scripts `.mjs`, instala hooks Git `pre-commit`/`commit-msg`, crea `REVIEW.md`, actualiza `.gitignore`/`.gitattributes`, aplica identidad `gh` y verifica `guard-pretool.mjs`).*
3. **Verificación y cierre**: corre instalación → build → test humo → `git-identidad.mjs --check` → humo app. Actualiza `docs/PRD.md` (§ 6), `AGENTS.md` (comandos reales) y `MEMORY.md`; comitea con `git-identidad.mjs --commit`; entrega reporte compacto + consejo de abrir chat nuevo para `/trabajar` + widget (`push` / `/trabajar` / pausar).
