# Versionado Ligero — SemVer \+ Fase de Madurez

## 1\. SemVer (`MAYOR.MENOR.PARCHE`)

- **PARCHE (`1.9.0 → 1.9.1`)**: Correcciones de errores internos sin nuevas funcionalidades ni rupturas.  
- **MENOR (`1.9.0 → 1.10.0`)**: Funcionalidades nuevas compatibles hacia atrás.  
- **MAYOR (`1.9.0 → 2.0.0`)**: Cambios incompatibles (ruptura de contrato, migración destructiva de datos o cambio de comportamiento prometido).  
- **Serie `0.x` (`0.1.0`, `0.2.0`)**: Desarrollo inicial; el alcance y la estructura aún evolucionan.  
- **Versión `1.0.0`**: Declaración explícita del usuario tras superar el checklist completo de la **Puerta de 1.0** en `/revisar`.

## 2\. Fase de Madurez (Sufijo Independiente del Número)

Formato: `1.0.0-pre-alpha.1`, `1.0.0-alpha.1`, `1.0.0-beta.1`, `1.0.0-rc.1`; la fase `estable` no lleva sufijo (`1.0.0`).

- **`pre-alfa`**: Esqueleto y prototipo inicial en construcción interna.  
- **`alfa` (`alpha`)**: Funcionalidades principales en desarrollo; pruebas internas.  
- **`beta`**: Alcance de la versión completo; pruebas con usuarios/probadores externos centradas en corregir errores.  
- **`RC` (`Release Candidate`)**: Candidata final a lanzamiento; si no surgen fallos críticos, se promueve a estable.  
- **`estable`**: Disponible en producción general.

## 3\. Reglas Operativas en la Suite

1. **Fuente autoritativa**: El encabezado de `docs/PRD.md` manda sobre la versión y la fase; `MEMORY.md` mantiene un espejo sincronizado que `/estado` audita.  
2. **Acumulación en `/trabajar` (sin cambiar versión en cada bloque)**:  
   - En cada cierre de `/trabajar`, el `coordinador` clasifica el bloque (`ruptura` / `feature` / `arreglo` / `sin efecto visible`) y lo añade a `Cambios sin publicar` en `MEMORY.md`.  
   - Si un cambio introduce una `ruptura`, lo advierte en el reporte de texto (*«Esto implicará un salto MAYOR en el próximo hito»*), pero el número de versión solo se actualiza al cerrar un hito.  
3. **Definición de Hito**: Conjunto coherente de funcionalidades verificadas que entregan valor usable (definido en `docs/PRD.md` § Hitos previstos, emergente tras un cambio, o declarado por el usuario).  
4. **Cierre de Hito y Push en Turnos Separados (al final de la cadena)**:  
   - Al concluir `/revisar` con veredicto aprobado (o al cierre de `/trabajar` cuando el usuario decide cerrar directamente sin ejecutar `/revisar`), el `coordinador` verifica si se completó un hito previsto, emergente o diferido.  
   - **Cálculo del salto**: Si en `Cambios sin publicar` hay alguna `ruptura` → **MAYOR**; si no, si hay `feature` → **MENOR**; si no, si hay `arreglo` → **PARCHE**; si solo hay cambios `sin efecto visible` → sin salto numérico.  
   - **Secuencia estricta anti-oclusión**:  
     1. **Turno N (Solo texto)**: Presenta el reporte de cierre e incluye la explicación en modo tutor del salto SemVer propuesto.  
     2. **Turno N+1 (Herramienta nativa — Pregunta de Hito)**: El usuario aprueba, modifica o difiere el hito.  
        - *Si aprueba*: Se actualizan `docs/PRD.md` y `MEMORY.md` en una sola acción, se registra el hito en `MEMORY.md` (§ Decisiones), se vacía `Cambios sin publicar`, se hace el commit documental (`chore(release): hito <nombre> vX.Y.Z`, sin tocar código para no invalidar la revisión) y se crea el tag `git tag vX.Y.Z`.  
        - *Si difiere*: Se anota en `MEMORY.md` (§ Hitos diferidos pendientes de decisión) y se recuerda en el próximo fin de cadena.  
     3. **Turno N+2 (Herramienta nativa — Pregunta de Push)**: Sola en su turno, para que el único `push` suba código, documentos y el tag del hito juntos.