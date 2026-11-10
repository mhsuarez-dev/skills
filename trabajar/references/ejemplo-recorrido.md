# Ejemplo de Recorrido — Una Feature de Principio a Fin (`/trabajar` → `/revisar`)

Recorrido ilustrativo y compacto de una feature sustancial de riesgo bajo, aplicando la **Separación Estricta de Turnos (Anti-Oclusión de UI)**, el ciclo con `tester` \+ `trabajador`, las puertas `G1–G4` y el cierre con `/revisar`.

**Pedido del usuario**: *«Quiero un botón para copiar el teléfono del cliente en su ficha.»*

## 1\. Fase 0 y Fase 1 — Autorizar, Análisis Previo y Exploración

- El `coordinador` lee `MEMORY.md`, las secciones pertinentes de `docs/PRD.md`, `docs/MARCA.md` y realiza lectura dirigida del componente de ficha.  
- **Turno 1 (Análisis y 2 preguntas directas en el chat)**: El `coordinador` presenta el análisis previo (archivos a tocar: `FichaCliente.tsx` y `FichaCliente.test.tsx`; riesgo preliminar: `Bajo`; **qué aprenderás en este bloque**: uso de la Clipboard API asíncrona del navegador y manejo de estados efímeros en React; estrategia: *Tests formales \+ verificación en navegador*; ruta recomendada: *Con flujo*) y explica brevemente qué aportaría la skill de frontend instalada. Como solo son 2 preguntas (confirmar ruta y skill), las formula directamente al final del mismo mensaje en el chat y el usuario responde ahí mismo sin turno intermedio.

## 2\. Fase 2 y Fase 3 — Incertidumbre y Clasificación

- No quedan huecos de producto abiertos. Se crea `tasks/copiar-telefono.md` con la spec `S1` y el `Contexto de tarea`.

## 3\. Fase 4 — Detalle Justo a Tiempo (con Turnos Separados)

- **Criterios de aceptación (3 opciones en selección múltiple → 2 turnos)**:  
  - **Turno N (Solo texto)**: Presenta el mini-plan (con el aprendizaje técnico del paso) y los 3 criterios:  
    - `C1`: ficha con teléfono copia y muestra «Copiado».  
    - `C2`: ficha sin teléfono oculta el botón.  
    - `C3`: si falla el permiso del portapapeles muestra aviso de error. Cierra el texto exactamente con: **«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»**.  
  - **Turno N+1 (Herramienta nativa — Selección múltiple)**: Tras la respuesta del usuario, lanza `C1`, `C2` y `C3` en la herramienta nativa con títulos cortos. El usuario aprueba los 3 → `CONFIRMADOS`.  
- **Contrato técnico**: Se fija en `tasks/copiar-telefono.md` el selector `data-testid="btn-copiar-telefono"` y la función `copiarAlPortapapeles(telefono: string): Promise<boolean>`.  
- **Lista de tests (3 opciones en selección múltiple → 2 turnos)**:  
  - **Turno N (Solo texto)**: Explica como profesor particular `T1`, `T2` y `T3` y qué fallo detectaría cada uno, cerrando con: **«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»**.  
  - **Turno N+1 (Herramienta nativa — Selección múltiple)**: El usuario aprueba los 3 tests. Se registra la tabla `criterio ↔ verificación` (`C1 ↔ T1`, `C2 ↔ T2`, `C3 ↔ T3`).

## 4\. Fase 5 — Implementación por Bloques

1. **Encargo al `tester` (Ancla y Rojo)**:  
   - El `tester` escribe `T1` y `T2` en `FichaCliente.test.tsx` y crea el **commit ancla** `a1b2c3d` (`test: pruebas para botón copiar teléfono`), que contiene únicamente `FichaCliente.test.tsx`.  
   - El `tester` ejecuta `npx vitest run src/components/FichaCliente.test.tsx` → **ROJO oficial** (`2 failed: Unable to find [data-testid="btn-copiar-telefono"]`) y entrega la salida cruda.  
2. **Encargo al `trabajador` (Implementación)**:  
   - El `trabajador` implementa `S1` en `FichaCliente.tsx` respetando el contrato y verifica que `npm run build` compile sin errores (sin tocar ni correr tests).  
3. **Verificación de Verde (`tester`) y Commit (`coordinador`)**:  
   - El `tester` re-ejecuta `npx vitest run src/components/FichaCliente.test.tsx` → **VERDE oficial (`2/2 passed`)** y corre el recorrido en Playwright (`0 errores de consola`, captura en `docs/evidencias-tests/`).  
   - El `coordinador` ejecuta el commit de implementación: `feat: botón para copiar teléfono en ficha de cliente`.

## 5\. Fase 6 — Cierre de `/trabajar` y Paso a `/revisar`

- El `coordinador` ejecuta en terminal las puertas preliminares:  
  - `G1 PASA` (el commit `a1b2c3d` solo contiene `FichaCliente.test.tsx`).  
  - `G2 PASA` (0 diffs en `FichaCliente.test.tsx` entre `a1b2c3d..HEAD`).  
  - `G3 PASA` (solo se modificaron archivos permitidos en `S1` y documentos de cierre).  
  - `G4 PASA` (tabla `criterio ↔ verificación` 100% cubierta en `tasks/copiar-telefono.md`).  
- El `coordinador` actualiza y comitea `tasks/copiar-telefono.md` y `MEMORY.md` (`Cambios sin publicar: [feature] botón copiar teléfono`), comprobando `git status` limpio.  
- **Reporte de cierre en el chat (con cápsula didáctica y 2 preguntas directas)**: Presenta archivos tocados, salidas de G1–G4, integridad verificada y autoverificación de tutor. Incluye la **cápsula de profesor particular** (explicando cómo se implementó `navigator.clipboard.writeText`), el **detalle justificado del nivel de riesgo Bajo** (acción de portapapeles en UI sin datos sensibles ni mutación en servidor) y la **sugerencia de ejecutar /revisar**. Al ser 1 o 2 preguntas finales (si desea ejecutar `/revisar` o cerrar directamente y hacer `push`), se formulan directamente al final del mensaje en el chat para responder sin pasos extra.

## 6\. Decisión sobre `/revisar` (Opcional) y Push Único

- **Si el usuario responde en el chat ejecutar `/revisar`**: El `revisor` (contexto limpio) ejecuta G1–G4 y la suite de tests, emite veredicto APROBADO, se actualizan y comitean `tasks/copiar-telefono.md` y `MEMORY.md`, y el `coordinador` presenta el reporte en el chat cerrando con la pregunta directa de `push`.  
- **Si el usuario responde cerrar directamente sin `/revisar`**: El `coordinador` formula directamente en el chat la confirmación de `push`, subiendo el ciclo en un único envío tras la respuesta.