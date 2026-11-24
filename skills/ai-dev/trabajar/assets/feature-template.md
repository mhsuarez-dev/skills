# Feature: [Nombre]

- **Estado**: `[en curso | cerrada y revisada | cerrada (sin /revisar) | reabierta]`
- **Riesgo**: `[Bajo | Medio | Alto]` — *Motivo*: [qué toca y qué impactaría un fallo]
- **Ruta y Estrategia**: `[Directa | Con flujo]` · `[Tests formales | Tests puntuales | E2E UI | Evals IA | Sin tests]`

## 1. Intent (El *para qué*, sin solución)

- **Problema**: [qué dolor o necesidad resuelve]
- **Resultado esperado (hipótesis)**: [qué cambia para el usuario y cómo se mide]
- **Afectados y restricciones**: [usuarios/módulos impactados, seguridad, límites]

## 2. Spec, Contrato y Plan (≤ 5 pasos — Pausa 1)

- **Criterios verificables** (máx. 3 por bloque):
  - `C1`: [condición observable + cómo se verifica]
  - `C2`: [condición observable + cómo se verifica]
- **Contrato técnico**: [firmas exactas de funciones/endpoints o selectores `data-testid`/`role`]
- **Archivos permitidos**: `[rutas exactas]` · **Patrón**: `[archivo modelo]`
- **Orden de trabajo (≤ 5 pasos)**:
  1. [ ] `T1` — [paso en 1 línea] · Ancla: `[hash]` · Impl: `[hash]`
  2. [ ] `T2` — [paso en 1 línea] · Ancla: `[hash]` · Impl: `[hash]`
- **Riesgos y Seguridad**: [checks aplicables o `No aplica`]
- **Setup de prueba**: `[comando exacto acotado]` · **Skill de dominio**: `[nombre o ninguna]`

## 3. Trazabilidad (`G4`) y Evidencia Real (Tests aprobados en Pausa 2)

| Criterio | Test / Recorrido / Eval (explicado en llano) | Estado |
| :--- | :--- | :--- |
| `C1` | `[nombre del test o eval]` | `[pendiente / VERDE]` |

- **ROJO post-ancla**: `[salida resumida del fallo esperado]`
- **VERDE + Build**: `[salida resumida]` · **UI / Manual**: `[resultado o pendiente]`
- **`verificar-cierre.mjs` (`G1–G4`)**: `[PASA / NO PASA — ancla <hash>, 0 tests alterados, autoría OK]`

## 4. Revisión (`/revisar`) y Notas

- **Veredicto**: `[no ejecutada | pendiente | APROBADO | APROBADO CON OBSERVACIONES | RECHAZADO]` (`[fecha]`)
- **Observaciones / diferidas**: `[detalle o ninguna]`
