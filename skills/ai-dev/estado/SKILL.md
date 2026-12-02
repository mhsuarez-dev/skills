---
name: estado
description: >-
  Diagnóstico rápido del proyecto en solo lectura: recolecta con lectura
  dirigida (o vía explorador ante paneo global) MEMORY.md, el encabezado de
  docs/PRD.md, tasks activas y git, y entrega un reporte ejecutivo en 5 bloques
  con versión, trabajo probado, riesgos y siguiente paso. Nunca modifica
  archivos ni encadena flujos. Usar ante /estado o consultas de avance.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y agentes compatibles con Agent Skills).
metadata:
  version: "0.1.0-beta"
  suite: ai-dev
---

# `/estado` — Foto Ejecutiva del Proyecto (Solo Lectura)

Skill informativa para retomar el proyecto sin depender del historial del chat. No edita archivos, no pide aprobaciones (hitos/`push`) y nunca auto-encadena otra skill. Reglas base: [reglas.md](../trabajar/references/reglas.md).

## Recolección Económica

Por defecto el `coordinador` recolecta directamente con lectura dirigida (más rápido y económico en tokens). Delega en el subagente `explorador` (pasando su modelo de `AGENTS.md`) **solo** si el usuario pide un «paneo global» o el repo requiere barrer múltiples carpetas.

- **Nivel 1 (siempre)**: `MEMORY.md` completo · encabezado de `docs/PRD.md` (fuente autoritativa de versión/fase) · git solo lectura (`git status`, `git log -n 10 --oneline`, `git tag`) · comprobar existencia de `.ai-dev-lock-tests` (o correr `ai-dev-lock.mjs status`, ya que `.gitignore` lo oculta a `git status`).
- **Nivel 2 (solo si aplica)**: `tasks/<feature>/plan.md` (o `tasks/*.md` legados) marcados en curso/reabiertos/sin evidencia (los cerrados con evidencia no se abren) · `docs/PRD.md` (§ Backlog/Hitos) solo si discrepa con `MEMORY.md` o si el usuario pregunta por alcance.
- **Código fuente**: no se lee salvo consulta puntual.

## Reporte Ejecutivo (5 bloques concisos)

1. **Versión y fase**: contraste `docs/PRD.md` vs. `MEMORY.md` (marcando cualquier discrepancia literal) + cuánto falta para la siguiente fase/`1.0`.
2. **Hecho y probado vs. Riesgo abierto**: features cerradas con evidencia real frente a trabajo implementado sin evidencia, sin revisión o con checks manuales pendientes.
3. **Pendiente inmediato**: próximos ítems de `MEMORY.md` y backlog activo.
4. **Alertas, hitos y cambios sin publicar**: anomalías, observaciones diferidas de `/revisar`, rollbacks abiertos, candado `.ai-dev-lock-tests` huérfano, hitos candidatos/diferidos y acumulado desde el último tag (`ruptura`/`feature`/`arreglo`). *(Solo informar; no cerrar hito aquí).*
5. **Siguiente paso recomendado**: 1 acción concreta lista para `/trabajar` o `/revisar` cuando el usuario indique.

Cierra con `Fuentes leídas: [...]` (justificando en 1 línea cualquier archivo fuera de Nivel 1/2) y explica en 1 frase breve cualquier término técnico nuevo que aparezca por primera vez.
