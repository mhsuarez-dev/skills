# Interrogatorio Activo y Auditoría de Spec — `/trabajar`

Principio rector: **la coherencia se hereda hacia abajo; la corrección no**. La IA no prueba el sistema, prueba lo que la especificación dice del sistema. Un hueco en la Spec produce un **test inexistente** con tablero en verde.

Aplica en **Riesgo Medio y Alto** antes de congelar `tasks/<feature>.md` (Pausa 1). *(Ruta Directa / cosmético lo omite).*

## 1. Hechos vs. Decisiones (Antes de Preguntar)

1. **Los hechos los busca el agente, nunca el usuario**: inspecciona primero el código, docs y tests existentes del área afectada. Prohibido preguntar algo verificable en el repo.
2. **Las decisiones las toma el humano**: prohibido rellenar huecos funcionales en silencio para avanzar más rápido.

## 2. Interrogatorio en Rondas (Frontera de Decisiones, 1–3 rondas)

Trabaja como un árbol de decisiones: en cada ronda pregunta solo las decisiones cuya respuesta aún no está cerrada y no depende de otra pregunta abierta en la misma ronda. Usa la herramienta nativa ([reglas.md](./reglas.md) § 1) con tu recomendación marcada primero cuando haya opciones, o lista numerada breve con recomendación (`→`) si son preguntas abiertas.

Cubre las **5 lentes obligatorias** (salta solo lo que genuinamente no aplica, declarándolo):

1. **Clases de entrada** *(Partición de equivalencia)*: ¿qué pasa con entradas válidas, vacías, nulas, duplicadas o malformadas?
2. **Valores límite exactos** *(Los 4 puntos)*: `mín-1`, `mín`, `máx`, `máx+1`. Aclarar siempre si un límite es inclusivo o exclusivo (ej. *«hasta 5.000»*: ¿5.000 entra o no?).
3. **Combinaciones de condiciones** *(Tabla de decisión)*: ¿qué regla gana si ocurren dos condiciones a la vez?
4. **Acciones y transiciones PROHIBIDAS** *(Transición de estados)*: ¿qué NO debe poder ocurrir nunca? Lo no prohibido lo inventa el modelo.
5. **Manejo de fallos y contexto no escrito**: qué ocurre ante error de red, timeout o dato inesperado + pregunta directa: *«¿Hay alguna regla de negocio, abuso, límite operativo o incidente pasado que no esté en los docs y deba entrar aquí?»*

## 3. Regla Anti-Chat (Todo Queda Escrito)

- Un hueco solo se resuelve **escribiéndolo en `tasks/<feature>.md`**, nunca dejándolo en el chat.
- Si el usuario decide no cubrir un borde ahora, regístralo explícitamente en `Prohibido / No cubre`.

## 4. Auditoría de Spec Antes de Pausa 1 y Separación Qué vs. Cómo

- Antes de mostrar **Pausa 1**, pasa el borrador de Spec por las 4 técnicas anteriores + **Lector Ingenuo** y **Saboteador de Supuestos** ([personas-adversariales.md](./personas-adversariales.md)):
  - **Riesgo Medio**: chequeo estructurado directo del borrador (si aparece hueco, pregúntalo antes de congelar).
  - **Riesgo Alto**: subagente en contexto fresco sobre el borrador de Spec antes de presentar Pausa 1.
- Presenta **Pausa 1** en dos bloques visibles:
  - **A) Spec (Qué)**: Intent, criterios verificables, `Prohibido / No cubre`, `Límites y fallos`.
  - **B) Diseño y Plan (Cómo)**: contrato técnico, rutas, tests existentes del área y ≤ 5 pasos — declarando explícitamente si alguna decisión técnica modifica comportamiento.
