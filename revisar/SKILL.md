---
name: revisar
description: "Revisión independiente con contexto limpio del trabajo hecho con /trabajar, con profundidad proporcional al riesgo: ejecuta oficialmente las puertas G1–G4 y la suite completa de tests, audita e intenta refutar la evidencia y emite veredicto. Incluye verificación de correcciones, Puerta de 1.0 y Cierre de hito (SemVer + tag). Al cierre de /trabajar es obligatorio detallar el riesgo y sugerir esta skill; su ejecución es opcional a decisión del usuario."
triggers:
  - "/revisar"
  - "pedido del usuario de revisar un bloque o trabajo cerrado, con comando o en lenguaje natural con intención clara"
  - "pedido del usuario de cerrar un hito o declarar la versión 1.0/estable, con comando o en lenguaje natural con intención clara"
---
# `/revisar` — Revisión Independiente con Contexto Limpio (Proporcional al Riesgo)

En todo cierre de trabajo es **obligatorio detallar el nivel de riesgo y sugerir al final ejecutar /revisar**, pero su ejecución **no es obligatoria**: la decide el usuario. Cuando el usuario decide ejecutarla, el revisor actúa con contexto limpio y su profundidad de análisis se adapta al nivel de riesgo (Bajo, Medio, Alto), manteniendo siempre la ejecución oficial de las puertas G1–G4 y la suite completa de tests. Se revisa un bloque/rango por vez, nunca la rama acumulada entera sin acotar.

## Activación y Regla de Preguntas

- Se activa por `/revisar` o confirmación del usuario tras el cierre de `/trabajar`. Nunca auto-encadena otra skill.  
- **Regla de Preguntas (Chat Directo vs. Herramienta Nativa en 2 Turnos)**:  
  - **Herramienta nativa en 2 turnos**: Únicamente cuando haya **más de 2 decisiones importantes (3 o más)** sobre observaciones del revisor o una lista de **3 o más ítems en selección múltiple**. Primero va el **Turno N (explicación pura en texto como profesor particular)** cerrando exactamente con: **«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»**, y en el **Turno N+1** se lanza la herramienta nativa (preguntas secuenciales `1/3`, `2/3`... o selección múltiple).  
  - **Chat directo en 1 solo turno (sin herramienta nativa)**: Cuando solo haya **1 o 2 preguntas/decisiones** (ej. confirmar el encuadre en invocación suelta, decidir sobre 1 o 2 observaciones, o las preguntas finales de cierre de hito y `push`), se formulan en texto directamente al final del mismo turno para que el usuario responda en el chat sin pasos intermedios.

## Nivel de Riesgo (`references/matriz-riesgo.md`)

Lo determina el impacto real de lo que el código toca (no la cantidad de líneas). Lo propone el `coordinador` y lo confirma el `revisor` al abrir (pudiendo **subirlo, nunca bajarlo**; ante duda, aplica el mayor):

- **Bajo**: Al cierre de /trabajar se detalla por qué es riesgo bajo y se sugiere /revisar como opción disponible. Si el usuario decide ejecutarla, el subagente revisor hace análisis ligero \+ ejecución oficial de puertas G1–G4 y suite completa.  
- **Medio**: Al cierre de /trabajar se detalla el riesgo medio y se sugiere /revisar (recomendada). Si el usuario decide ejecutarla, el subagente revisor realiza análisis estándar en las 4 dimensiones \+ G1–G4 y suite completa.  
- **Alto**: Al cierre de /trabajar se detalla el riesgo alto y se sugiere /revisar (fuertemente recomendada). Si el usuario decide ejecutarla, el subagente revisor realiza auditoría exhaustiva de seguridad \+ G1–G4 y suite completa \+ aprobación explícita del usuario para dar por buena la revisión.

## Dos Modos de Entrada

1. **Cierre de ciclo (desde `/trabajar`)**: El paquete de encargo al `revisor` es fijo e innegociable: documento de la feature (`tasks/<feature>.md` con criterios y specs `S#`), rango git `<ancla>..HEAD` con su `git diff` completo y la evidencia registrada (incluyendo el autochequeo preliminar de puertas).  
2. **Invocación suelta (pedido directo sin cierre previo)**: Si el usuario pide revisar commits sueltos, una spec o un documento sin ciclo previo, el `coordinador` define primero el **encuadre** (Objeto \+ Criterios \+ Verificaciones que aplican y cuáles no, ej. `G1/G2: no aplica — sin ancla`).  
   - **Turno N (Texto)**: Declara el encuadre propuesto en el chat.  
   - **Turno N+1 (Herramienta nativa)**: Pide confirmación del encuadre antes de delegar al `revisor`. Sin encuadre declarado, el `revisor` rechaza el encargo.

## Protocolo del Revisor (Higiene de Contexto)

1. **Contexto limpio**: El `coordinador` suministra al subagente `revisor` (`trabajar/references/agent-template.md`) **únicamente la obra y la evidencia**, jamás el historial conversacional ni los argumentos de quien implementó.  
2. **Ejecución oficial independiente**: El `revisor` construye su checklist desde los criterios antes de mirar la evidencia, ejecuta por su cuenta en terminal las puertas **`G1–G4`** y corre la **suite de tests completa** (más validación de recorrido funcional/consola limpia si toca UI web).  
3. **Cuatro dimensiones de refutación**:  
   - **Confiabilidad**: ¿La evidencia y los tests prueban realmente la spec `S#` o prueban otra cosa?  
   - **Robustez**: Entradas límite, estados vacíos, fallos de red/conexión.  
   - **Legibilidad**: Claridad del código para que el usuario pueda comprenderlo.  
   - **Seguridad**: Cumplimiento de Security by Design/Default (secretos, validación de entradas, autorización, datos sensibles).  
4. **Veredicto oficial**: `APROBADO` / `APROBADO CON OBSERVACIONES` / `RECHAZADO`. Toda observación cita archivo, línea o salida concreta.

## Gestión del Veredicto y Ciclo de Correcciones

1. **Registro y explicación (Turno N — Solo texto)**: El `coordinador` registra el veredicto en `tasks/<feature>.md` (y `MEMORY.md`) y presenta el reporte en lenguaje llano actuando como **profesor particular**, enseñándole al usuario por qué ocurrió cada hallazgo técnico y cómo prevenirlo en futuros bloques (modo tutor esencial: qué se halló, por qué importa y qué riesgo implica).  
2. **Si el veredicto es `RECHAZADO` o el usuario decide corregir observaciones**:  
   - Se reabre la tarea en `tasks/<feature>.md`.  
   - Si son 1 o 2 observaciones, se pregunta el paso a `/trabajar` directo en el chat para corregir; si son 3 o más observaciones a decidir, se usan los 2 turnos con herramienta nativa (Turno N+1).  
   - **Regla de cierre del revisor**: Tras corregir en `/trabajar`, el bloque **debe volver a `/revisar` para Verificación de Correcciones** (el revisor recibe solo la observación original, el `diff` de corrección y re-ejecuta únicamente los tests de los ítems corregidos para dictaminar `confirmado / no confirmado`). Mientras existan correcciones sin confirmar por el revisor, **está prohibido proponer hito o preguntar por `push`**.  
3. **Si es `APROBADO CON OBSERVACIONES` y el usuario decide diferirlas**:  
   - Se registran en `tasks/<feature>.md` y en `MEMORY.md` como **Observaciones diferidas** (se recuerdan en cada cierre posterior y bloquean la Puerta de `1.0` hasta resolverse o aceptarse expresamente).

## Cierre de Hito y Pregunta de Push (Secuencia Estricta de Turnos)

Cuando el veredicto es `APROBADO` (o observaciones diferidas explícitamente) y no quedan correcciones pendientes:

1. **Chequeo de Hito (`trabajar/references/versionado.md`)**:  
   - Evalúa si se completó un hito previsto en la PRD, un conjunto usable coherente, el alcance de una fase o un hito emergente (más los hitos diferidos en `MEMORY.md`).  
   - Calcula el salto SemVer desde `Cambios sin publicar` en `MEMORY.md` (`ruptura` → MAYOR; `feature` → MENOR; `arreglo` → PARCHE).  
2. **Preguntas finales ágiles en el chat**: Como al cierre de una revisión aprobada solo quedan **1 o 2 decisiones finales** (aprobar/diferir el hito si aplica, y ejecutar el `push` final), el `coordinador` presenta el reporte completo (con la explicación del salto SemVer si aplica hito y la línea obligatoria `Commits sin pushear: N · Remoto: conectado/solo local · git status limpio`) y formula la pregunta de hito y/o `push` directamente al final del reporte en el chat para que el usuario responda sin turno intermedio. Si aprueba hito y push, el `coordinador` actualiza `PRD.md` y `MEMORY.md`, crea el commit documental y el tag (`git tag vX.Y.Z`) y ejecuta el único `git push`.

## Puerta de 1.0 (Declarar Versión Estable)

Cuando el usuario solicita pasar a `1.0` o fase `estable`, verifica y reporta cada ítem:

- [ ] Alcance v1 de `docs/PRD.md` 100% completado.  
- [ ] Suite completa de tests en verde con integridad `✅` en todos los cierres.  
- [ ] Auditoría de seguridad completa (nivel `Alto` aprobado).  
- [ ] Uso real verificado por al menos un usuario/cliente sin fallos críticos.  
- [ ] Anomalías conocidas documentadas en `MEMORY.md`.  
- [ ] Cero observaciones diferidas del revisor pendientes de decisión.

Si falla algún requisito, no se declara `1.0`: los faltantes se escriben en `MEMORY.md` (§ Próximos pasos) para ser abordados con `/trabajar`.