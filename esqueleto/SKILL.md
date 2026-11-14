---
name: esqueleto
description: "Decisión de stack asistida y creación del esqueleto mínimo funcional del proyecto que ya levanta y pasa verificación inicial, con git local y remoto opcional configurados. Usar después de /arrancar o sobre un PRD existente."
triggers:
  - "/esqueleto"
  - "pedido del usuario de elegir el stack o crear el esqueleto inicial del proyecto, con comando o en lenguaje natural con intención clara"
---
# `/esqueleto` — Stack Asistido \+ Esqueleto Mínimo Funcional

Objetivo: guiar al usuario hacia una elección de stack fundamentada en las restricciones de `docs/PRD.md` y entregar el proyecto base funcionando, con runner de tests y verificación inicial en verde.

## Activación y Regla de Turnos

- Se activa por `/esqueleto` o intención explícita. Nunca auto-encadena `/trabajar`.  
- **Regla de Preguntas (Chat Directo vs. Herramienta Nativa en 2 Turnos)**:  
  - **Herramienta nativa en 2 turnos**: Únicamente cuando haya **más de 2 decisiones importantes (3 o más)** con varias opciones para elegir (ej. elegir las 3 o más piezas del stack en el Paso 2\) o un bloque de **selección múltiple de 3 o más opciones**. Primero va el **Turno N (explicación pura en texto)** cerrando exactamente con: **«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»**; y en el **Turno N+1** se lanzan en la herramienta nativa las preguntas secuenciales numeradas (`1/3`, `2/3`, `3/3`..., cada una con sus opciones y la recomendada marcada) o la selección múltiple.  
  - **Chat directo en 1 solo turno (sin herramienta nativa)**: Cuando sean **1 o 2 preguntas** (ej. confirmar instalación en Paso 0, resolver 1 o 2 restricciones abiertas en Paso 1, decidir modo prototipo, checkpoint de marca, conectar remoto o las preguntas finales de push y paso a `/trabajar` en el Paso 7), se formulan en texto al final del mismo turno y el usuario las responde directamente en el chat.  
- **Requisito previo**: Debe existir `docs/PRD.md`. Si el usuario trae un PRD externo, audítalo primero contra `arrancar/references/checklist-descubrimiento.md` y complétalo. Si no hay PRD, detente y sugiere `/arrancar`.

## Flujo Paso a Paso

### 0\. Entorno y dependencias base

Verifica `git`, el runtime requerido (ej. Node/Python) y la disponibilidad de Context7, el MCP de documentación sugerido de la suite. Si falta algo, explícalo en modo tutor (Turno N) y pide confirmación (Turno N+1) antes de guiar su instalación paso a paso (1 comando por vez). Si lo que falta es Context7, sugiérele siempre al usuario instalarlo antes de lanzar cualquier búsqueda web: la búsqueda web solo se usa si el usuario decide no instalarlo.

### 1\. Extraer restricciones de la PRD

- **Turno N (Texto)**: Lista en 1 línea por ítem las restricciones ya cerradas en `docs/PRD.md` (plataforma, datos, auth, pagos, presupuesto, conectividad, seguridad) y las incógnitas abiertas que afecten al stack.  
- **Turno N+1 (Pregunta nativa, solo si hay incógnitas abiertas)**: Resuelve las incógnitas según su nivel de validación (`Recomendada` primero).

### 2\. Propuesta de stack puntuada y elección por piezas

1. **Investigación vigente**: Encarga al subagente `explorador` (creado al cerrar `/arrancar` desde `<suite_root>/trabajar/references/agent-template.md`; o directo solo si el entorno no soporta subagentes) verificar versiones estables/LTS actuales, compatibilidad y precios reales de hosting/servicios frente al presupuesto de la PRD. Prohibido usar datos de entrenamiento sin verificar.  
2. **Presentación en turnos de texto separados**:  
   - **Turno A (Matriz, costos y qué aprenderás)**: Presenta las 2 o 3 combinaciones puntuadas sobre 60, costos verificados y explicación como **profesor particular** (qué función cumple cada pieza y qué aprenderá el usuario al trabajar con ese stack).  
   - **Turno B (Tabla de seguridad y preparación de elección)**: Presenta la tabla de seguridad por opción y explica las piezas del stack a decidir, cerrando el texto con: **«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»**.  
   - **Turno C (Herramienta nativa — Preguntas secuenciales 1/N)**: Al ser 3 o más piezas de stack a elegir, lanza en el turno siguiente las preguntas secuenciales numeradas (`1/N`, `2/N`...) con la herramienta nativa, cada una con sus opciones cortas y la recomendada marcada. (La pregunta de modo prototipo vs. producción, si queda sola, se responde directo en el chat).

### 3\. Checkpoint de identidad visual

Si el proyecto tiene interfaz gráfica, verifica `docs/MARCA.md` y la PRD:

- **Existe `docs/MARCA.md`**: Usa sus tokens y activos como tema base.  
- **No existe y falta identidad**: Advierte en modo tutor (Turno N) el retrabajo de estilizar pantallas sin marca y pregunta en Turno N+1 si desea pausar e invocar `/marca` o continuar con un tema neutro provisional (registrando el pendiente en `PRD.md` y `MEMORY.md`).  
- **Sin interfaz**: Declara `NO APLICA`.

### 4\. Generación del esqueleto mínimo

- **Git y remoto**: Ejecuta `git init` si no existe repo (conservando `docs/`, `AGENTS.md`, `MEMORY.md`, `tasks/`). Explica en Turno N qué implica conectar un repositorio remoto y pregunta en Turno N+1 si se configura ahora o queda solo local (si queda local, regístralo como pendiente visible en `MEMORY.md`).  
- **Generador oficial**: Ejecuta el scaffolding oficial vigente del stack elegido (nunca estructura inventada a mano) con el mínimo viable sin capas prematuras.  
- **Seguridad base**: Configura `.gitignore` (excluyendo secretos/entornos), `.env.example` y `.env.local` (solo claves vacías, sin secretos reales).  
- **Documentación para terceros**: Crea/actualiza el `README.md` raíz del proyecto (propósito, stack, estructura, comandos de instalación/dev/test/build y versión/fase).  
- **Runner de tests y navegador automatizado**:  
  - Asegura que el runner de tests unitarios/integración esté instalado y configurado.  
  - Si es aplicación web, instala y configura automatización de navegador (Playwright con `--reporter=list`) para verificación funcional/humo.  
  - Si el esqueleto incluye un test de humo inicial, explica en Turno N qué verifica y pide aprobación en Turno N+1 antes de comitearlo y ejecutarlo.

### 5\. Verificación real (evidencia cruda)

Ejecuta y pega la salida real de: instalación limpia → build o servidor de desarrollo levantando → comando de tests ejecutando → recorrido de humo en navegador (0 errores de consola si es web). Si algo falla, corrígelo antes de cerrar.

### 6\. Actualización documental y commits iniciales

- Actualiza `docs/PRD.md` (§ Decisiones caras con el stack elegido), `AGENTS.md` (comandos reales) y `MEMORY.md`.  
- Realiza los commits iniciales en español (Conventional Commits): `docs: arranque del proyecto` (si aún no estaban comiteados) y `chore: esqueleto inicial con <stack>`.

### 7\. Reporte de cierre y pregunta de push

- **Reporte de cierre y preguntas finales en el chat**: Entrega el reporte con el stack elegido, salidas reales de verificación, cápsula de profesor particular (explicando cómo quedó organizado el esqueleto generado y para qué sirve cada carpeta clave), pendientes, autoverificación de tutor y estado de `git status` limpio. Como al cierre solo quedan 1 o 2 preguntas finales (si desea hacer el `push` inicial y pasar a `/trabajar`), formúlalas directamente al final del reporte en el chat para que el usuario responda sin turno intermedio.