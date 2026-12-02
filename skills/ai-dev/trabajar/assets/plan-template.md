# Plan: [Nombre de la feature]

- **Origen**: `./spec.md` · **Estado**: `[borrador | aprobado | en curso | cerrada y revisada | cerrada (sin /revisar)]`

## Diseño técnico y alcance
- **Contrato técnico**: [firmas, tipos o selectores `data-testid`/`role` — declarar si altera comportamiento]
- **Archivos permitidos**: `[rutas exactas]` · **Patrón**: `[archivo modelo]`
- **Tests existentes del área**: `[rutas de tests vecinos o "0 cobertura previa"]`
- **Riesgos y Seguridad**: [checks aplicables o `No aplica`] · **Setup**: `[comando acotado]` · **Skill**: `[nombre/ninguna]`

## Orden de trabajo (≤ 5 pasos)
1. [ ] `T1` — [paso en 1 línea] · Ancla: `[hash]` · Impl: `[hash]`
2. [ ] `T2` — [paso en 1 línea] · Ancla: `[hash]` · Impl: `[hash]`

## Trazabilidad (`G4`) y Evidencia Real (Tests elegidos en Pausa 3)

| Criterio | Test y método aprobado (en llano) | Estado |
| :--- | :--- | :--- |
| `C1` | `[escenario + método elegido]` | `[pendiente / VERDE]` |

- **ROJO post-ancla**: `[salida resumida del fallo esperado]`
- **VERDE + Regresión área**: `[salida resumida]` · **UI / Manual**: `[resultado o N/A]`
- **`verificar-cierre.mjs` (`G1–G4`)**: `[PASA / NO PASA — ancla <hash>, 0 tests alterados, autoría OK]`

## Revisión (`/revisar`) y Notas
- **Veredicto**: `[no ejecutada | pendiente | APROBADO | APROBADO CON OBSERVACIONES | RECHAZADO]` (`[fecha]`)
- **Observaciones / diferidas**: `[detalle o ninguna]`
