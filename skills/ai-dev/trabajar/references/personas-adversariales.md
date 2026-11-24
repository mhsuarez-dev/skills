# Personas Adversariales — Casos de Prueba con Contexto Fresco

Uso: **Etapa 2 de `/trabajar`** en dos momentos complementarios:
- **Antes de Pausa 1 (auditoría del borrador de Spec)** — ver [interrogatorio-spec.md](./interrogatorio-spec.md):
  - **Riesgo Medio**: chequeo estructurado de **Lector Ingenuo** (ambigüedades) + **Saboteador de Supuestos** (huecos de fallo/error) antes de mostrar Pausa 1.
  - **Riesgo Alto**: subagente en contexto fresco con **Lector Ingenuo** + **Saboteador de Supuestos** sobre el borrador de Spec antes de Pausa 1.
- **Después de Pausa 1 (antes de Pausa 2 — candidatos de tests)**:
  - **Riesgo Medio**: pasada ligera con **Cazador de Bordes** + casos de error del **Saboteador de Supuestos** (2–4 casos clave).
  - **Riesgo Alto**: pasada completa con las **4 personas** + sugerir tests de propiedades (*property-based*, ej. `fast-check`/`hypothesis`) para lógica pura y mutación acotada (ej. Stryker/`mutmut`) cuando el stack lo soporte.

Objetivo: que los casos diseñados para romper la funcionalidad los proponga una mirada independiente antes de escribir el código.

## Mandatos Comunes (Toda Persona Adversarial)

1. **Contexto fresco y modelo asignado**: la ejecuta un subagente de solo lectura (usando el modelo de `tester` en Riesgo Medio o `revisor` en Riesgo Alto según `AGENTS.md`). Recibe únicamente la Spec aprobada, criterios, contrato técnico y `tasks/<feature>.md`. Nunca recibe el historial de diseño ni implementación. Si falta algo en el contrato, no lo supone: lo reporta como hueco.
2. **Solo lectura**: no escribe archivos ni tests. Solo devuelve candidatos.
3. **Formato de salida**: `ADV-<persona>-<n>` · qué ataca (criterio/contrato) · entrada o condición hostil · resultado esperado según contrato · fallo que detecta.
4. **Sin relleno**: un caso que no puede fallar se descarta en silencio.

## Las 4 Personas

1. **Cazador de Bordes** *(Riesgo Medio y Alto)*: ataca límites de datos y flujos: vacíos, nulos, cero, negativos, máximos, duplicados, orden invertido, doble envío, estados intermedios y los 4 valores límite (`mín-1`, `mín`, `máx`, `máx+1`).
2. **Saboteador de Supuestos** *(Riesgo Medio y Alto)*: lista cada supuesto implícito (el servicio responde, el dato llega, el formato cumple, la operación termina) y propone el caso donde falla (timeout, respuesta malformada, reintento, caída a mitad). Sin comportamiento definido en Spec → hueco a resolver antes de aprobar.
3. **Usuario Hostil** *(Riesgo Alto)*: ataca superficie de entrada y permisos (inyección, caracteres de control, tamaños extremos, sin auth, rol indebido, acceso a datos ajenos) dentro de la sección de Seguridad de `tasks/<feature>.md`.
4. **Lector Ingenuo** *(Riesgo Medio y Alto — auditoría de Spec)*: lee cada criterio como recién llegado. Si no puede convertirse en un fallo observable o deja transiciones sin prohibir, lo devuelve como criterio ambiguo con la pregunta exacta para desambiguarlo.

## Filtrado (a cargo del `coordinador`/`tester`)

- Caso derivable del contrato → entra con marca `ADV` a la **explicación en lenguaje llano de los tests (Pausa 2 de Etapa 2)** para aprobación del usuario.
- Caso que exige comportamiento no definido → vuelve a la Spec/Contrato antes de aprobar tests; nunca se inventa comportamiento.
