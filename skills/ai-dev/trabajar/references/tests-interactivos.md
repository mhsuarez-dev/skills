# Tests Interactivos por Método — `/trabajar`

Objetivo: dar al usuario control sobre qué y cómo probar sin listas largas ni múltiples turnos extra.

## Presupuesto de Foco
- **Carril `Rápido`**: **2–3 tests clave** en **1 solo modal** (combinado en la pausa única).
- **Riesgo `Medio`**: **4–6 tests clave** en **1 sola llamada** al widget (máx. 2 si supera el límite del widget).
- **Riesgo `Alto`**: **5–8 tests clave** (incluyendo `ADV` de seguridad/permisos) en tandas de 3–4 preguntas.

## Formato Compacto
1. Antes del widget: lista de **1 línea por test** en lenguaje cotidiano (`T1 (C1) — Qué protege y qué fallo evita`, marcando `[ADV]` si aplica).
2. En el widget (opciones **≤ 6–8 palabras / ~45–50 chars**, recomendación primero):
   - Pregunta: `T1 (C1): ¿Cómo probamos <escenario corto>?`
   - Opciones: `(Recomendada) <Método A>` · `<Método B>` · `Explicar utilidad y diferencias` · `Omitir este test` *(3er método opcional solo si aporta valor real distinto, ej. Unitario vs Integración vs E2E)*.
3. Si pide `Explicar...`: aclara en 2–3 líneas llanas y re-pregunta **únicamente** esos tests pendientes. Registra los aprobados en `plan.md` (`G4`) antes de invocar al `tester`.
