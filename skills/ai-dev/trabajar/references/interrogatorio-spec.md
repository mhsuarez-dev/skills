# Validación Pre-Spec e `intent → spec → plan` — `/trabajar`

Principio: **lo verificable en código lo busca el agente; las reglas abiertas las decide el humano**. *(En `Directo` se omite; en `Rápido` se resume todo en 1 sola pausa).*

## 1. Validación Previa (antes de redactar Spec)
- En **`Rápido`**: pregunta solo las **1–3 dudas críticas** si existen (si el caso ya está claro, ve directo a la pausa única).
- En **`Medio` / `Alto`**: lanza **≥ 4 preguntas breves** (1 tanda en widget, opciones ≤ 6–8 palabras) cubriendo las 5 lentes que apliquen:
  1. **Entradas**: válidas, vacías, nulas, duplicadas, malformadas.
  2. **4 límites**: `mín-1`, `mín`, `máx`, `máx+1` (inclusivo vs exclusivo).
  3. **Combinaciones**: qué regla gana si chocan dos condiciones.
  4. **Prohibiciones**: qué transición/acción NO debe ocurrir nunca.
  5. **Fallos y contexto oculto**: red/timeout/dato inválido + reglas de negocio no escritas.

## 2. Separación de Artefactos (`init-feature.mjs`)
- Usa `node <ruta>/init-feature.mjs <slug> --risk <...>` para crear `tasks/<slug>/{intent,spec,plan}.md` sin leer plantillas.
- En **`Medio`/`Alto`**: rellena `intent.md` + `spec.md` (con auditoría `Lector Ingenuo`/`Saboteador`: en línea en `Medio`, subagente fresco en `Alto`) → **Pausa 1 (Solo Spec)** → tras aprobar, rellena `plan.md` → **Pausa 2 (Solo Plan)** → **Pausa 3 (Tests)**.
- Registra cualquier borde diferido en `Prohibido / No cubre` de `spec.md`.
