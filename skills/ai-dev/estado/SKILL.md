---
name: estado
description: >-
  Diagnóstico rápido en solo lectura usando context-snapshot.mjs: versión,
  avance probado, riesgos, alertas y siguiente paso en 5 bloques. Nunca edita
  ni encadena flujos. Usar ante /estado.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y entornos Agent Skills).
metadata:
  version: "0.1.0-beta"
  suite: ai-dev
---

# `/estado` — Foto Ejecutiva en 1 Comando (Solo Lectura)

No edita archivos, no pide aprobaciones y nunca auto-encadena otra skill. *(Recomendado correr en sesión con modelo **Rápido / Económico**).* Reglas base: [reglas.md](../trabajar/references/reglas.md).

## Recolección Económica
1. Ejecuta `node <ruta_scripts>/context-snapshot.mjs` (1 solo comando sustituye leer múltiples archivos y correr varios `git`).
2. Lee archivos extra **únicamente** si el snapshot marca `[DISCREPANCIA]`, hay una `tasks/<feature>/` activa relevante o el usuario pregunta por código puntual (con rango de líneas). Delega en `explorador` (modelo `Ligero` de `AGENTS.md`) **solo** ante «paneo global».

## Reporte Ejecutivo (5 Bloques Llanos y Concisos)
1. **Versión y fase**: `PRD.md` vs `MEMORY.md` + cuánto falta para la siguiente fase/`1.0`.
2. **Hecho y probado vs. Riesgo abierto**: qué tiene evidencia real y qué falta probar/revisar.
3. **Pendiente inmediato**: próximos pasos concretos.
4. **Alertas y sin publicar**: candado `.ai-dev-lock-tests` huérfano, diferidas, anomalías, commits sin push / salto SemVer acumulado *(solo informar)*.
5. **Siguiente paso**: 1 acción lista para `/trabajar` o `/revisar`, más `Fuentes leídas: [...]`.
