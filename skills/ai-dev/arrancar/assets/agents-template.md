# AGENTS.md — [Nombre del Proyecto]

> [1 línea: qué hace, stack y sesión sugerida (`Rápido` en rutina/`Directo`/`/marca`; `Frontera` en diseño y `Blindado`).]

## Comandos (`<ruta>` = `.agents/scripts` | `.claude/scripts` | `scripts`)
- **Dev / Build / Lint**: `[dev]` · `[build]` · `[lint]`
- **Tests acotados / completos**: `[acotado]` · `[completo]`
- **Estado y Arnés**: `node <ruta>/context-snapshot.mjs` · `verificar-cierre.mjs` · `ai-dev-lock.mjs` · `git-identidad.mjs`

## Mapa de Contexto (Prefijo Estático; Editar Solo al Cierre)
- `MEMORY.md` (o `context-snapshot.mjs` para foto rápida) · `docs/PRD.md` · `docs/MARCA.md` · `tasks/<slug>.md` · `REVIEW.md`

## Equipo y Modelos (`[ruta nativa]`)
| Rol | Perfil / Modelo | Uso |
| :--- | :--- | :--- |
| `coordinador` | `[Frontera en diseño/Blindado; Rápido en rutina]` | Sesión principal (ejecuta `Directo`) |
| `tester` | `[Rápido; Frontera en Blindado]` | Tests y ancla ROJO en contexto limpio |
| `trabajador` | `[Rápido]` | Implementa bajo candado (caché caliente en Fase B) |
| `revisor` | `[Rápido; Frontera en Blindado/1.0]` | `/revisar` en contexto limpio |

## Reglas Duras
1. Cero lectura/commit de `.env*` o secretos; commits/`push` vía `git-identidad.mjs` (`push` solo con permiso).
2. Adaptar rigor al carril (`Directo` / `Guiado` / `Blindado`), opciones ≤ 6–8 palabras en widget y Micro-Tutor claro y compacto.
3. Errores repetidos (2ª vez) se anotan aquí en 1 línea al cerrar (`~/.ai-dev/APRENDIZAJES.md` para globales).
