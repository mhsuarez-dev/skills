---
name: revisar
description: >-
  Revisión independiente en contexto limpio (Rápido en Directo/Guiado; Frontera
  en Blindado/1.0): verificar-cierre.mjs + diff, 3 pasadas REVIEW.md (🔴🟡🟢,
  <=5 Nits) y cierre de hito SemVer. Usar ante /revisar.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y entornos Agent Skills).
metadata:
  version: "0.2.0-beta"
  suite: ai-dev
---

# `/revisar` — Revisión Independiente (`REVIEW.md`) y Hitos

Se revisa un bloque/rango por vez. Reglas base: [reglas.md](../trabajar/references/reglas.md). Carriles: [carriles.md](../trabajar/references/carriles.md).

## 1. Entrada y Perfil del `revisor`
- **Desde `/trabajar`**: pasa al subagente `revisor` **sin historial conversacional**: `tasks/<slug>.md` (si existe), `REVIEW.md` y el rango de commits/ancla.
- **Suelta**: encuadra Objeto + Criterios en 3 líneas y confirma en widget antes de delegar.
- **Perfil (`AGENTS.md`)**: **`Rápido`** en `Directo`/`Guiado`; **`Frontera` (o modelo cruzado)** en **`Blindado`** o **Puerta de 1.0**. *(El `revisor` puede subir riesgo, nunca bajarlo).*

## 2. Protocolo del `revisor` (Contexto Limpio)
1. Corre `verificar-cierre.mjs` (con `--anchor` y `--verify-red` si hubo ancla; con `--no-tests` si no) + `git diff --stat <base>..HEAD` y revisa el diff acotado (lectura por rango en archivos grandes).
2. Ejecuta las 3 pasadas de `REVIEW.md` (**`[Bugs]`**, **`[Seguridad]`**, **`[Cumplimiento]`**) citando archivo y línea.
3. Emite veredicto por semáforo:
   - `≥ 1 🔴 Bloqueante` → **`RECHAZADO`**.
   - `0 🔴` y `≥ 1 🟡 Atención` → **`APROBADO CON OBSERVACIONES`**.
   - `0 🔴` y `0 🟡` → **`APROBADO`**.
   - **Máximo 5 `🟢 Nit`** visibles (`N1..N5`) explicando en 1 línea clara qué mejora cada uno (el resto solo conteo; nunca se aplican en automático).

## 3. Cierre, Correcciones e Hito / Puerta 1.0
- Registra veredicto en `tasks/<slug>.md` (si aplica) y `MEMORY.md`. Explica cada `🔴`/`🟡` en lenguaje claro + Micro-Tutor compacto (qué pasó, por qué importa, cómo evitarlo). Aplica Regla 2ª vez.
- **Decisión en widget**: si hay `🔴`/`🟡`, pregunta acción sobre observaciones. Si hay `🟢 Nit`, incluye pregunta **multi-select** con `(Recomendada) Omitir Nits` y `N1..N5` cortos.
- **Correcciones**: lo aprobado se corrige en `/trabajar` (Nits cosméticos → `Directo`) y el `revisor` verifica solo lo corregido. Las `🟡` diferidas se anotan en `MEMORY.md`.
- **Hito / SemVer / `push`**: propone versión (`PATCH` fixes · `MINOR` features · `MAJOR` breaking; en `0.x` solo `PATCH`/`MINOR`), confirma en widget (`Hito + tag + push` / `Solo push` / `Diferir`) y ejecuta `git-identidad.mjs --commit` + `git tag vX.Y.Z` + `--push --follow-tags`.
- **Puerta 1.0**: alcance v1 completo, suite verde (`PASA`), auditoría `Blindado` aprobada (`Frontera`), uso real sin fallos críticos y cero diferidas pendientes.
