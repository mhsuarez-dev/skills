---
name: marca
description: >-
  Define y documenta identidad visual en docs/MARCA.md y docs/marca/ (logo,
  paleta, tipografía, tokens CSS) sin editar código ni estilos de la app. Usar
  ante /marca.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y entornos Agent Skills).
metadata:
  version: "0.1.0-beta"
  suite: ai-dev
---

# `/marca` — Identidad Visual Documentada

Produce únicamente `docs/MARCA.md`, activos en `docs/marca/` y enlaces en `AGENTS.md`/`PRD.md`/`MEMORY.md` — **cero código ni estilos de la app**. *(Puede ejecutarse en sesión con modelo **Rápido / Económico**).* Reglas base: [reglas.md](../trabajar/references/reglas.md).

## Reglas Propias
- **Jerarquía**: el material del usuario (manual, logo, HEX) es ley; lo faltante nace `PENDIENTE`/`PROVISIONAL`, y todo color muestreado nace `EXTRAÍDO` hasta confirmación.
- **Privacidad**: prohibido subir logos/activos a servicios externos sin permiso explícito.

## Flujo
1. **Contexto mínimo**: lee con rango solo la sección de identidad visual de `docs/PRD.md`, `MEMORY.md` y `docs/MARCA.md` (si existe).
2. **Inventario y skills**: clasifica logo, manual, HEX, fuentes, mockups y accesibilidad (enlaces inaccesibles = `NO REVISADO`); resuelve contradicciones con widget nativo. Si hay skills de diseño aplicables, pregunta en widget cuál usar.
3. **Definir faltantes**:
   - *Existente*: transcribe fuente oficial.
   - *Solo referencias*: propón paleta/tipografía con explicación clara y Micro-Tutor breve (2–3 líneas c/u).
   - *Sin material*: pregunta en widget si definir `PROVISIONAL`, aportar material o diferir.
4. **Checkpoint y escritura**: muestra tabla de estados + tokens `:root` y aprueba en widget. Genera `docs/MARCA.md` ([marca-template.md](./assets/marca-template.md)), guarda activos en `docs/marca/`, añade `UI → docs/MARCA.md` en `AGENTS.md` y sincroniza `PRD.md` (§ 6) y `MEMORY.md` (si ya hay UI, anota tarea de adaptación para `/trabajar`).
5. **Cierre**: resumen conciso + Micro-Tutor claro (solo si hubo concepto nuevo) + widget (`/esqueleto` / `/trabajar` / pausar).
