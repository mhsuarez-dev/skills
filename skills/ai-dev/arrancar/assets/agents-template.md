# AGENTS.md — [Nombre del Proyecto]

> [1 línea: qué hace, stack y sesión sugerida (modelo Rápido: /estado, /marca, Directo, Rápido; Frontera: diseño y Alto).]

## Comandos (`<ruta>` = `.agents/scripts` | `.claude/scripts` | `scripts`)
- **Dev / Build / Lint**: `[dev]` · `[build]` · `[lint]`
- **Tests acotados / completos**: `[acotado]` · `[completo]`
- **Arnés**: `context-snapshot.mjs` · `revisar-bundle.mjs` · `verificar-cierre.mjs` · `ai-dev-lock.mjs` · `git-identidad.mjs`

## Mapa de Contexto (Prefijo Estático; Editar Solo al Cierre)
- `MEMORY.md` (o `context-snapshot.mjs`) · `docs/PRD.md` (sección puntual) · `docs/MARCA.md` · `tasks/<feature>/` · `REVIEW.md`

## Equipo y Modelos (`[ruta nativa]`)
| Rol | Modelo / Tier | Uso |
| :--- | :--- | :--- |
| `coordinador` | `[Frontera en diseño/Alto; Rápido en rutina]` | Sesión principal |
| `trabajador` / `tester` | `[Rápido]` / `[Rápido; Frontera en Alto]` | Impl. (hook bloquea tests) / Tests |
| `explorador` / `revisor` | `[Ligero]` / `[Rápido; Frontera en Alto]` | Barridos grandes / `/revisar` |

## Reglas Duras
1. Cero lectura/commit de `.env*` o secretos; commits/`push` vía `git-identidad.mjs` (`push` con permiso explícito).
2. Seguir carril (`Directo`/`Rápido`/`Medio`/`Alto`), opciones ≤ 6–8 palabras en widget, lenguaje claro sin jerga excesiva + Micro-Tutor útil.
3. Errores repetidos (2ª vez) se anotan aquí en 1 línea al cerrar (`~/.ai-dev/APRENDIZAJES.md` para globales).
