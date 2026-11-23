---
name: marca
description: "Captura, define y documenta la identidad visual del proyecto en docs/MARCA.md y docs/marca/ (logo, manual, paleta, tipografías, referencias y tokens CSS), evaluando skills de diseño aplicables. Skill a demanda fuera de la cadena lineal; no escribe ni estiliza código de la aplicación."
triggers:
  - "/marca"
  - "pedido del usuario de aportar, definir, revisar o actualizar la identidad visual, marca, logo, paleta o tipografías, con comando o en lenguaje natural con intención clara"
---
# `/marca` — Identidad Visual Documentada antes de Diseñar

Objetivo: evitar que los agentes improvisen colores, tipografías o logos. Documenta el material existente del usuario o guía la definición de lo faltante dejando tokens listos en `docs/MARCA.md` para `/esqueleto` o `/trabajar`.

## Activación y Reglas Duras

- Se activa a demanda por `/marca` o intención explícita. Nunca auto-encadena `/esqueleto` ni `/trabajar`.  
- **Regla de Preguntas (Chat Directo vs. Herramienta Nativa en 2 Turnos)**:  
  1. **Herramienta nativa en 2 turnos**: Únicamente cuando haya **más de 2 decisiones importantes (3 o más)** con varias opciones para elegir (ej. definir en conjunto logo \+ paleta \+ tipografía en Paso 3\) o un bloque de **selección múltiple de 3 o más opciones** (ej. aprobar 3 o más elementos propuestos en el Checkpoint). Primero va el **Turno N (explicación pura en texto como profesor particular)** cerrando exactamente con: **«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»**, y en el **Turno N+1** se lanza la herramienta nativa (preguntas secuenciales `1/3`, `2/3`... o selección múltiple).  
  2. **Chat directo en 1 solo turno (sin herramienta nativa)**: Cuando solo haya **1 o 2 preguntas/decisiones** (ej. resolver 1 contradicción entre fuentes en Paso 1, elegir 1 skill de diseño en Paso 2, o la pregunta final de cierre en Paso 7), se formulan directamente en texto al final del mismo turno en el chat.  
- **Jerarquía de fuentes**:  
  1. El material oficial aportado por el usuario (manual, logo, códigos HEX) es ley: se inventaría sin alterarlo por gusto del agente.  
  2. Ningún elemento se inventa en silencio: lo faltante se marca `PENDIENTE` o `PROVISIONAL`. Todo color muestreado de una imagen/captura se registra como `EXTRAÍDO` hasta que el usuario confirme el código exacto.  
- **Validación por niveles**:  
  - Lo aportado directamente por el usuario no se re-pregunta ítem por ítem (solo se consultan contradicciones entre fuentes).  
  - Lo propuesto por el agente que sea caro de cambiar en UI (**logo principal y reglas de uso, paleta principal y tipografía base**) se valida en **Nivel A** (1 decisión por ciclo Turno N explicación / Turno N+1 pregunta nativa).  
  - El resto de propuestas (tono visual, tokens secundarios, referencias) se valida en **Nivel B** (Turno N explicación del conjunto; Turno N+1 selección múltiple).  
- **Cero implementación de código**: `/marca` no edita componentes ni hojas de estilo de la app; solo produce `docs/MARCA.md` y guarda activos en `docs/marca/`.  
- **Privacidad de activos**: Prohibido subir logos o archivos del usuario a servicios externos sin autorización explícita.

## Flujo

### 0\. Contexto mínimo

Lee únicamente: encabezado y secciones de alcance/decisiones/identidad visual de `docs/PRD.md` (si existe), `MEMORY.md`, mapa de contexto de `AGENTS.md`, y `docs/MARCA.md` \+ `docs/marca/` (si existen). Si el repositorio es grande, delega el inventario de activos existentes al `explorador`. Si aún no existen documentos de la suite, crea solo `docs/MARCA.md` y `docs/marca/` y sugiere al cierre incorporar el proyecto con `/arrancar` en **Modo Inspección**.

### 1\. Inventario del material del usuario

Recoge y clasifica (Turno N explicación de qué se busca; Turno N+1 preguntas sobre material disponible):

- **Logo** (archivos, variantes, editables, restricciones) · **Manual de marca** · **Paleta** (HEX oficiales o imágenes para extracción) · **Tipografías** (familias, pesos, licencias) · **Diseños/Mockups** (Figma, capturas, bocetos) · **Referencias** (qué tomar de cada una) · **Restricciones y accesibilidad**.  
- Si un enlace externo no es accesible para el agente, decláralo `NO REVISADO` y solicita captura o exportación; jamás finjas haberlo leído.  
- Si dos fuentes del usuario se contradicen, expón la discrepancia en Turno N (texto) y pregunta qué fuente prevalece en Turno N+1 (herramienta nativa).

### 2\. Selección de skills de diseño (si hay sub-tareas técnicas)

Si se requiere extraer paleta, preparar iconos/activos o sistematizar dirección visual:

1. Inventaría las skills o capacidades de diseño realmente instaladas en el entorno.  
2. **Elección en 1 turno (caso general de 1 o 2 decisiones)**: Si es una única elección de skill para una sub-tarea (1 decisión), explica brevemente las opciones y formula la recomendación o pregunta directamente al final del mismo mensaje en el chat.  
3. **Herramienta nativa en 2 turnos (3 o más decisiones)**: Usa 2 turnos solo si hay 3 o más sub-tareas/decisiones simultáneas (Turno N de explicación y Turno N+1 con herramienta nativa). Sin aprobación, la sub-tarea queda `PENDIENTE` y se continúa con la documentación base.

### 3\. Definición de elementos faltantes

Según el punto de partida (elegido por el usuario si hay varios caminos):

- **Identidad existente**: Transcribe desde la fuente oficial; lo no cubierto queda `PENDIENTE`.  
- **Solo referencias**: Propón identidad derivada validando logo, paleta y tipografía principal en Nivel A (turnos separados de explicación y pregunta por pieza) y el resto en Nivel B.  
- **Sin material ni referencias**: El usuario elige entre: (a) definir identidad mínima `PROVISIONAL`, (b) aportar referencias ahora, o (c) diferir la identidad (registrando la advertencia del costo de re-estilizar pantallas después).  
- Toda propuesta del agente nace `PROPUESTA` y pasa a `DEFINIDA` solo cuando el usuario valida los valores concretos.

### 4\. Checkpoint humano (en 2 turnos)

- **Turno N (Solo texto)**: Presenta el resumen completo antes de escribir archivos:  
  1. Inventario de activos recibidos, rutas en `docs/marca/` y enlaces `NO REVISADOS`.  
  2. Tabla de identidad resultante con estado por ítem (`CONFIRMADO` / `PROPUESTO` / `PROVISIONAL` / `PENDIENTE`).  
  3. Bloque de tokens CSS (`:root`) a documentar.  
  4. Tarea de adaptación propuesta si ya existe interfaz (Paso 6\) y lista de archivos a actualizar (`docs/MARCA.md`, `AGENTS.md`, `docs/PRD.md`, `MEMORY.md`). Cierra exactamente con: **«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»**  
- **Aprobación (Herramienta nativa vs. Chat directo)**: Se pasa al Turno N+1 con herramienta nativa si hay 3 o más ítems propuestos a aprobar en selección múltiple; si se trata de una aprobación simple de 1 o 2 puntos, se confirma directamente en el chat.

### 5\. Escritura documental y preservación de activos

- Genera/actualiza `docs/MARCA.md` desde `templates/marca-template.md`.  
- Copia o referencia los activos originales en `docs/marca/` con nombres claros (sin inventar archivos placeholder para activos pendientes).  
- Asegura en `AGENTS.md` (§ Mapa de contexto) la regla: `Diseñar o tocar interfaz → leer docs/MARCA.md`.  
- Sincroniza el estado factual de identidad visual en `docs/PRD.md` (§ 6\) y `MEMORY.md`.

### 6\. Modo retroactivo (cuando la interfaz ya existe)

Si el proyecto ya tiene pantallas construidas, `/marca` no las edita: con la aprobación del checkpoint, registra en `docs/MARCA.md` (§ 8\) y en `MEMORY.md` (§ Próximos pasos) la tarea pendiente `Adaptar la interfaz a la identidad visual` (indicando tokens/activos nuevos y componentes afectados) para ejecutarse con `/trabajar`.

### 7\. Reporte de cierre

En un turno de solo texto: activos inventariados y su ruta, estado final (`DEFINIDA` / `PROVISIONAL` / `PENDIENTE`), skills de diseño evaluadas/usadas, archivos actualizados, las 2 líneas de autoverificación de tutor y el siguiente paso sugerido (`/esqueleto` o `/trabajar`).