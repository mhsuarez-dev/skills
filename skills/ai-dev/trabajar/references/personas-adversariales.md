# Personas Adversariales — Casos de Prueba con Contexto Fresco

Uso: **Etapa 2 de `/trabajar`** en dos momentos complementarios:
- **Antes de Pausa 1 (auditoría del borrador de `spec.md`)** — ver [interrogatorio-spec.md](./interrogatorio-spec.md):
  - **Riesgo Medio**: chequeo estructurado de **Lector Ingenuo** (ambigüedades) + **Saboteador de Supuestos** (huecos de fallo/error) antes de mostrar Pausa 1.
  - **Riesgo Alto**: subagente en contexto fresco con **Lector Ingenuo** + **Saboteador de Supuestos** sobre `tasks/<feature>/spec.md` antes de Pausa 1.
- **Después de Pausa 2 (antes de Pausa 3 — candidatos de tests)**:
  - **Riesgo Medio**: pasada ligera con **Cazador de Bordes** + casos de error del **Saboteador de Supuestos** (priorizando los 2–3 fallos de mayor impacto dentro del presupuesto total de **4–6 tests clave**).
  - **Riesgo Alto**: pasada completa con las **4 personas** (dentro del presupuesto objetivo de **5–8 tests clave**) + sugerir *property-based* (`fast-check`/`hypothesis`) para lógica pura o mutación acotada cuando aplique.

Objetivo: que los casos diseñados para romper la funcionalidad los proponga una mirada independiente antes de escribir código, **sin inflar la lista con relleno**.

## Mandatos Comunes (Toda Persona Adversarial)

1. **Contexto fresco y modelo asignado**: la ejecuta un subagente de solo lectura (modelo de `tester` en Medio o `revisor` en Alto según `AGENTS.md`). Recibe únicamente `tasks/<feature>/spec.md` y `plan.md` aprobados. Nunca recibe historial conversacional ni código de implementación. Si falta algo en el contrato, lo reporta como hueco.
2. **Solo lectura**: no escribe archivos ni tests. Solo devuelve candidatos priorizados.
3. **Formato de salida**: `ADV-<persona>-<n>` · qué ataca (criterio/contrato) · entrada o condición hostil · resultado esperado · fallo real que evita.
4. **Sin relleno**: descartar en silencio casos redundantes o que no pueden fallar; agrupar variantes triviales en un solo caso parametrizado.

## Las 4 Personas

1. **Cazador de Bordes** *(Riesgo Medio y Alto)*: ataca límites de datos y flujos: vacíos, nulos, cero, negativos, máximos, duplicados, orden invertido, doble envío, estados intermedios y los 4 valores límite (`mín-1`, `mín`, `máx`, `máx+1`).
2. **Saboteador de Supuestos** *(Riesgo Medio y Alto)*: lista cada supuesto implícito (el servicio responde, el dato llega, el formato cumple, la operación termina) y propone el caso donde falla (timeout, respuesta malformada, reintento, caída a mitad). Sin comportamiento definido en `spec.md` → hueco a resolver antes de aprobar.
3. **Usuario Hostil** *(Riesgo Alto)*: ataca superficie de entrada y permisos (inyección, caracteres de control, tamaños extremos, sin auth, rol indebido, acceso a datos ajenos) dentro de la sección de Seguridad de `tasks/<feature>/spec.md`.
4. **Lector Ingenuo** *(Riesgo Medio y Alto — auditoría de Spec)*: lee cada criterio como recién llegado. Si no puede convertirse en un fallo observable o deja transiciones sin prohibir, lo devuelve como criterio ambiguo con la pregunta exacta para desambiguarlo.

## Filtrado (a cargo del `coordinador`/`tester`)

- Caso derivable del contrato → entra con marca `[ADV]` al flujo de **aprobación interactiva por test con métodos alternativos (Pausa 3)** ([tests-interactivos.md](./tests-interactivos.md)).
- Caso que exige comportamiento no definido → vuelve a `spec.md` antes de aprobar tests; nunca se inventa comportamiento.
