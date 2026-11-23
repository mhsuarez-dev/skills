# AGENTS.md — Monorepo `skills` (Reglas Internas de Mantenimiento)

> Este archivo aplica **únicamente** al editar este repositorio (`mhsuarez-dev/skills`). No se instala con `npx skills add` ni afecta a otros proyectos.

## Regla Obligatoria antes de Cerrar Cualquier Cambio

1. **Evals deterministas (siempre automático)**: tras modificar cualquier archivo en `skills/` o `evals/`, ejecuta antes de responder o comitear y exige **0 fallos**:
   ```bash
   node evals/check-suite.mjs                                                  # Cualquier OS (solo Node.js >= 20)
   pwsh -NoProfile -ExecutionPolicy Bypass -File evals/check-suite.ps1          # Linux / macOS / VM (pwsh)
   powershell -ExecutionPolicy Bypass -File evals/check-suite.ps1               # Windows
   ```
2. **Compatibilidad `skills.sh` (si cambiaste carpetas o frontmatter)**: verifica descubrimiento real con:
   ```powershell
   npx --yes skills add . --list
   npx --yes skills add ./skills/ai-dev --list
   ```
3. **Evals conductuales (bajo demanda)**: ante cambios grandes de flujo o al cambiar de modelo principal, sugiere evaluar los 6 escenarios de `evals/suite-evals.json`.
4. **Sincronización local**: si editaste `skills/ai-dev/`, recuerda preguntar o sincronizar hacia las skills instaladas en el entorno local del usuario si corresponde.
5. **Versionado y estilo**: conservar el estándar `agentskills.io` (sin campo `triggers:`), respetar los presupuestos de bytes en `evals/check-suite.ps1` y mantener las explicaciones concisas (Micro-Tutor).
