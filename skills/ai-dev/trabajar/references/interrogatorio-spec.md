# Interrogatorio Activo y Validación Pre-Spec — `/trabajar`

Principio rector: **la coherencia se hereda hacia abajo; la corrección no**. La IA no prueba el sistema, prueba lo que la especificación dice del sistema. Un hueco en la Spec produce un **test inexistente** con tablero en verde.

Aplica en **Riesgo Medio y Alto** antes de redactar `tasks/<feature>/spec.md` (Pausa 1). *(Ruta Directa / cosmético lo omite).*

## 1. Hechos vs. Decisiones (Antes de Preguntar)

1. **Los hechos los busca el agente, nunca el usuario**: inspecciona primero el código, docs y tests existentes del área afectada. Prohibido preguntar algo verificable en el repo.
2. **Las decisiones las toma el humano**: prohibido rellenar huecos funcionales en silencio para avanzar más rápido.

## 2. Validación Previa (Mínimo 4 Preguntas en 1–2 Tandas)

Antes de redactar la Spec, lanza **al menos 4 preguntas breves de validación** (salvo que la tarea sea una corrección obvia ya cerrada) usando la herramienta nativa ([reglas.md](./reglas.md) § 1) con **opciones ultra-cortas (≤ 6–8 palabras)** y tu recomendación primero. Trabaja como un árbol de decisiones: pregunta solo lo abierto que no dependa de otra respuesta pendiente.

Cubre las **5 lentes obligatorias** (salta solo lo que genuinamente no aplica, declarándolo):

1. **Clases de entrada** *(Partición de equivalencia)*: ¿qué pasa con entradas válidas, vacías, nulas, duplicadas o malformadas?
2. **Valores límite exactos** *(Los 4 puntos)*: `mín-1`, `mín`, `máx`, `máx+1`. Aclarar si un límite es inclusivo o exclusivo (ej. *«hasta 5.000»*: ¿5.000 entra o no?).
3. **Combinaciones de condiciones** *(Tabla de decisión)*: ¿qué regla gana si ocurren dos condiciones a la vez?
4. **Acciones y transiciones PROHIBIDAS** *(Transición de estados)*: ¿qué NO debe poder ocurrir nunca? Lo no prohibido lo inventa el modelo.
5. **Manejo de fallos y contexto no escrito**: qué ocurre ante error de red, timeout o dato inesperado + pregunta directa: *«¿Hay alguna regla de negocio, abuso, límite operativo o incidente pasado que no esté en los docs?»*

## 3. Regla Anti-Chat y Separación `intent.md` → `spec.md` → `plan.md`

- Un hueco solo se resuelve **escribiéndolo en los artefactos de `tasks/<feature>/`**, nunca dejándolo perdido en el chat.
- Si el usuario decide no cubrir un borde ahora, regístralo explícitamente en `Prohibido / No cubre` de `spec.md`.
- **Paso 1 (`intent.md`)**: vuelca el problema, resultado esperado, afectados, restricciones y acuerdos de las preguntas en `tasks/<feature>/intent.md`.
- **Paso 2 (`spec.md` + Auditoría → Pausa 1)**: redacta `tasks/<feature>/spec.md` aplicando las skills de dominio (marca/seguridad/UX) y pásalo por **Lector Ingenuo** + **Saboteador de Supuestos** ([personas-adversariales.md](./personas-adversariales.md)) — chequeo estructurado en Medio; subagente fresco en Alto.
  - En **Pausa 1 (Solo Spec)**, entrega en chat un **resumen compacto y en lenguaje claro** (qué sí, qué NO, límites/fallos y alertas) lo bastante completo para decidir sin leer el archivo técnico entero, indicando la ruta por si quiere inspeccionarlo.
- **Paso 3 (`plan.md` → Pausa 2)**: **solo tras aprobar `spec.md`**, redacta `tasks/<feature>/plan.md` (contrato técnico, rutas, tests existentes del área, riesgos y ≤ 5 pasos) y entrégalo en 1 bloque compacto para aprobación antes de pasar a tests.
