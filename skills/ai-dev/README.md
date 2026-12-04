# Suite `ai-dev` (`0.2.0-beta`) — Desarrollo Ágil AI-Native (Lean Core)

Suite agnóstica de plataforma (Antigravity, Claude Code, OpenCode, Codex) centrada en el **núcleo esencial**: guardarraíl determinista, flujo genuinamente adaptativo por riesgo, preguntas interactivas dinámicas, ahorro real de tokens/caché y aprendizaje claro (Micro-Tutor).

## Instalación en 1 Comando (`skills.sh`)

```bash
npx skills add mhsuarez-dev/skills/skills/ai-dev
```

*(Solo requiere Node.js `>= 20` para los scripts deterministas `.mjs`. La memoria global `~/.ai-dev/APRENDIZAJES.md` se auto-crea desde plantilla embebida y el arnés viaja dentro de `trabajar/scripts/` y `arrancar/assets/harness/`).*

## Principios Clave

- **3 carriles adaptativos en `/trabajar`**:
  - **`Directo`**: cambios menores/cosméticos/bugfixes obvios → sin `tasks/`, sin TDD ceremonial ni subagentes.
  - **`Guiado`**: features reales → 2 turnos separados (`Intent` → `Spec`) → **1 archivo** `tasks/<slug>.md` (`Plan`) → explicación clara de tests + **1 multi-select** → `tester` limpio (ancla ROJO) + candado → `trabajador` fresco (caché caliente solo en Fase B) + `verificar-cierre.mjs`.
  - **`Blindado`**: riesgo Alto (auth, pagos, PII, BD) → bordes `[ADV]` + `tester` (`Frontera`, ancla `test:` ROJO) + candado → `trabajador` fresco → `verificar-cierre.mjs --verify-red` + `/revisar` (`Frontera`).
- **Arnés determinista multiplataforma (`.mjs` + hooks Git)**: `guard-pretool.mjs`, `ai-dev-lock.mjs`, `git-identidad.mjs`, `verificar-cierre.mjs` y `context-snapshot.mjs` protegen secretos, comandos destructivos, tests bajo candado y autoría Git limpia.
- **3 subagentes con aislamiento real**: sesión principal (`coordinador`) + `tester` (Fase A en contexto limpio) + `trabajador` (Fase B fresco bajo candado) + `revisor` (contexto limpio en `/revisar`).
- **Preguntas dinámicas + Micro-Tutor compacto**: widget nativo con opciones cortas (≤ 6–8 palabras), sin cuotas artificiales, explicando cada decisión y test en lenguaje claro y técnico.

## Mapa de Skills (4 Skills Core)

| Skill | Propósito | Entregables |
| :--- | :--- | :--- |
| `/arrancar` | Fase 1: entrevista dinámica (o Modo Inspección), PRD en 2 turnos, `AGENTS.md`, `MEMORY.md` y 3 subagentes. Fase 2: stack, base mínima y arnés en 1 comando. | `docs/PRD.md`, `AGENTS.md`, `MEMORY.md`, 3 subagentes, base + arnés |
| `/trabajar` | Flujo adaptativo (`Directo` / `Guiado` / `Blindado`): clarificación → `tasks/<slug>.md` → tests en multi-select → implementación + `verificar-cierre.mjs`. | Código probado, `tasks/<slug>.md`, Micro-Tutor |
| `/revisar` | Auditoría en contexto limpio (`REVIEW.md`: 3 pasadas, `🔴🟡🟢`, ≤ 5 Nits en multi-select) + hito SemVer y Puerta 1.0. | Veredicto fundamentado + tag/`push` vía `git-identidad.mjs` |
| `/marca` | Identidad visual a demanda sin tocar código ni estilos de la app (solo se carga cuando se invoca). | `docs/MARCA.md` + activos en `docs/marca/` |

*(Para consultar el estado del proyecto sin skill dedicada, corre `node <ruta>/context-snapshot.mjs` desde `AGENTS.md`.)*
