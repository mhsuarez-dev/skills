# Feature: [Nombre]

- **Estado**: `[en curso | cerrada y revisada | cerrada (sin /revisar) | reabierta]`
- **Riesgo**: `[Bajo | Medio | Alto]` — *Motivo*: [qué toca y qué impactaría un fallo]
- **Ruta y Estrategia**: `[Directa | Con flujo]` · `[Tests formales | Tests puntuales | E2E UI | Evals IA | Sin tests]`

## 1. Intent (El *para qué*, sin solución)

- **Problema**: [qué dolor o necesidad resuelve]
- **Resultado esperado (hipótesis)**: [qué cambia para el usuario y cómo se mide]
- **Afectados y restricciones**: [usuarios/módulos impactados, seguridad, límites]

## 2. Spec (Qué) + Diseño y Plan (Cómo, ≤ 5 pasos — Pausa 1)

- **Criterios verificables** (máx. 3 por bloque):
  - `C1`: [condición observable + cómo se verifica]
  - `C2`: [condición observable + cómo se verifica]
- **Prohibido / No cubre**: [transiciones/acciones prohibidas que nunca deben ocurrir + exclusiones]
- **Límites y fallos**: [fronteras exactas `mín/máx` inclusivas/exclusivas + qué ocurre ante error/timeout/dato inválido]
- **Contrato técnico**: [firmas exactas o selectores `data-testid`/`role` — declarar si altera comportamiento]
- **Archivos permitidos**: `[rutas exactas]` · **Patrón**: `[archivo modelo]`
- **Tests existentes del área**: `[rutas de tests vecinos que cubren estos archivos, o "0 cobertura previa"]`
- **Orden de trabajo (≤ 5 pasos)**:
  1. [ ] `T1` — [paso en 1 línea] · Ancla: `[hash]` · Impl: `[hash]`
  2. [ ] `T2` — [paso en 1 línea] · Ancla: `[hash]` · Impl: `[hash]`
- **Riesgos y Seguridad**: [checks aplicables o `No aplica`] · **Setup de prueba**: `[comando acotado]` · **Skill**: `[nombre/ninguna]`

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
