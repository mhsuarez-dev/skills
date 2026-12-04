# Carriles Adaptativos y Equipo — Suite `ai-dev`

El carril depende del **riesgo real de lo que toca el cambio**, no del tamaño del diff. Ante duda, sube de carril; el `revisor` puede subir riesgo, nunca bajarlo.

## 1. Los 3 Carriles de `/trabajar`

| Carril | Cuándo aplica | Artefacto y pausas | Ejecución y cierre |
| :--- | :--- | :--- | :--- |
| **`Directo`** | Cambio menor: cosmético, copy, CSS, refactor chico o bugfix obvio (≤ 2–3 archivos, sin auth/pagos/PII/BD). | **Sin `tasks/`**, sin TDD ceremonial. Pregunta solo si hay duda real. | Sesión principal edita directo → tests existentes + build → commit `git-identidad.mjs` → 1 línea en `MEMORY.md` solo si aporta valor. |
| **`Guiado`** | Feature real, nueva lógica, flujo UX o cambio multi-módulo (`Medio`). | **1 archivo** `tasks/<slug>.md` (`Intent+Spec+Plan+G4`). 1) `Intent` (2–3 preg.) → 2) `Spec` (2–3 preg.) → 3) `Plan` (1 turno) → 4) Tests explicados + **1 multi-select**. | `tester` limpio (ancla `test:` ROJO) + `ai-dev-lock.mjs on` → `trabajador` fresco (caché caliente solo en ajustes Fase B) → `lock off` → `verificar-cierre.mjs --anchor --verify-red`. |
| **`Blindado`** | Auth, permisos, pagos, PII, migraciones BD o pivote caro (`Alto`). | `tasks/<slug>.md` + `[ADV]`. 1) `Intent` (2–3 preg.) → 2) `Spec` + seguridad (2–3 preg.) → 3) `Plan` → 4) Tests + **1 multi-select**. | `tester` (`Frontera` limpio, ancla ROJO) + `ai-dev-lock.mjs on` → `trabajador` fresco → `lock off` → `verificar-cierre.mjs --anchor --verify-red` → `/revisar` (`Frontera`). |

## 2. Equipo Mínimo (Sesión Principal + 3 Subagentes)

| Rol | Perfil económico | Cuándo actúa | Límites duros |
| :--- | :--- | :--- | :--- |
| **`coordinador`** | `Frontera` en diseño/`Blindado`; `Rápido` en `Directo`/`/marca`/rutina. | Siempre | Diseña, pregunta, educa (Micro-Tutor) y ejecuta `Directo`. Nunca `push` sin permiso. |
| **`tester`** | `Rápido` (`Frontera` en `Blindado`) | Fase A (`Guiado`/`Blindado`): tests aprobados + ancla ROJO en contexto limpio. | Solo toca tests aprobados; nunca implementa producción ni comparte sesión con `trabajador`. |
| **`trabajador`** | `Rápido / Equilibrado` | Fase B bajo candado (`Guiado`/`Blindado`) + bucle build/lint/tests. | Arranca fresco sin memoria de Fase A; no toca tests (`guard-pretool.mjs`), `docs/` ni `push`. |
| **`revisor`** | `Rápido` en `Directo`/`Guiado`; `Frontera` en `Blindado`/Puerta `1.0`. | Solo `/revisar` (contexto limpio). | Solo lectura; 3 pasadas (`REVIEW.md`). |

*(Barridos amplios de solo lectura: usa el agente nativo de exploración del entorno).*

## 3. Rutas Nativas de Subagentes y Scripts

- **Antigravity**: `.agents/agents/` · `.agents/scripts/` · `.agents/hooks.json`.
- **Claude Code**: `.claude/agents/` · `.claude/scripts/` · `.claude/settings.json`.
- **OpenCode / Codex / Genérico**: `.opencode/agents/` o `.codex/agents/` · `scripts/` · `.git/hooks/`.
- Crea `tester`, `trabajador` y `revisor` solo con `tools:` verificadas, abriendo con `Tu rol activo es \`<rol>\`.` (≤ 6 líneas).
