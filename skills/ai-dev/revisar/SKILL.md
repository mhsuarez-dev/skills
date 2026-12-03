---
name: revisar
description: >-
  Revisión independiente con contexto limpio (modelo Rápido en Bajo/Rápido/Medio;
  Frontera en Alto): corre revisar-bundle.mjs, audita con REVIEW.md (3 pasadas,
  🔴🟡🟢, <=5 Nits) y gestiona hitos. Usar ante /revisar.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y entornos Agent Skills).
metadata:
  version: "0.1.0-beta"
  suite: ai-dev
---

# `/revisar` — Revisión Independiente (`REVIEW.md`) y Hitos

Se revisa un bloque/rango por vez. Reglas base: [reglas.md](../trabajar/references/reglas.md).

## 1. Entrada y Modelo por Riesgo ([matriz-riesgo.md](./references/matriz-riesgo.md))
- **Desde `/trabajar`**: pasa al subagente `revisor` **sin historial conversacional**: `tasks/<feature>/{intent,spec,plan}.md`, `REVIEW.md` y el paquete de `revisar-bundle.mjs`.
- **Suelta**: encuadra Objeto + Criterios en 3 líneas y confirma en widget antes de delegar.
- **Modelo (desde `AGENTS.md`)**: perfil **`Rápido`** en `Bajo`/`Rápido`/`Medio`; perfil **`Frontera` (o cruzado)** únicamente en **`Alto`** o **Puerta de 1.0**. *(El `revisor` puede subir riesgo, nunca bajarlo).*

## 2. Protocolo del `revisor` (Contexto Limpio)
1. Corre en 1 comando:
   ```bash
   node <ruta_scripts>/revisar-bundle.mjs --anchor <hash> --feature tasks/<slug> --test-cmd "<cmd>" [--verify-red]
   ```
   *(Nota: `verificar-cierre.mjs` usa caché en `.git/` para `--verify-red` si el ancla no cambió).* Si `revisar-bundle.mjs` trunca un archivo grande, usa lectura con rango puntual.
2. Ejecuta las 3 pasadas de `REVIEW.md` (**`[Bugs]`**, **`[Seguridad]`**, **`[Cumplimiento]`**) citando archivo y línea.
3. Aplica semáforo y veredicto:
   - `≥ 1 🔴 Bloqueante` → **`RECHAZADO`**.
   - `0 🔴` y `≥ 1 🟡 Atención` → **`APROBADO CON OBSERVACIONES`**.
   - `0 🔴` y `0 🟡` → **`APROBADO`**.
   - **Máximo 5 `🟢 Nit`** visibles numerados (`N1..N5`), explicando en 1 línea llana qué mejora cada uno (el resto solo como conteo; ignorar generados y linter). **Nunca se aprueban en automático.**

## 3. Cierre, Correcciones y Hito / Puerta 1.0
- Registra veredicto en `plan.md` y `MEMORY.md`. Explica cada `🔴`/`🟡` en lenguaje llano + Micro-Tutor compacto (qué pasó, por qué importa, cómo evitarlo). Aplica Regla de la 2ª vez.
- **Decisión en widget (sin escribir a mano)**: si hay `🔴`/`🟡`, pregunta acción sobre observaciones. Si hay `🟢 Nit` visibles, incluye en la misma llamada una pregunta **múltiple** con `(Recomendada) Omitir Nits` y cada `N1..N5` corto (≤ 6–8 palabras) para marcar cuáles sí aplicar.
- **Correcciones**: lo aprobado (`🔴`/`🟡` y/o Nits marcados) se aplica en `/trabajar` (solo Nits cosméticos → carril `Directo`), y el `revisor` verifica solo lo corregido. Las `🟡` diferidas se anotan en `MEMORY.md`.
- **Hito / `push`** ([versionado.md](../trabajar/references/versionado.md)): calcula SemVer desde `MEMORY.md`, confirma en widget (hito+tag+`push` / solo `push` / diferir) y ejecuta `git-identidad.mjs --commit` + `git tag vX.Y.Z` + `--push --follow-tags`.
- **Puerta de 1.0** *(checklist final para pasar de beta `0.x` a versión estable `1.0.0`)*: alcance v1 completo, suite verde con `PASA`, auditoría `Alto` aprobada (`Frontera`), uso real sin fallos críticos y cero diferidas pendientes.
