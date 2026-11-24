---
name: marca
description: >-
  Captura, define y documenta la identidad visual del proyecto en docs/MARCA.md
  y docs/marca/ (logo, manual, paleta, tipografías, referencias y tokens CSS),
  evaluando skills de diseño aplicables. Skill a demanda fuera de la cadena
  lineal; solo actualiza documentación de marca (nunca código ni estilos de la
  app). Usar ante /marca o al definir o actualizar identidad visual.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y agentes compatibles con Agent Skills).
metadata:
  version: "0.1.0-beta"
  suite: ai-dev
---

# `/marca` — Identidad Visual Documentada antes de Estilizar

Evita que los agentes improvisen colores, tipografías o logos. Produce únicamente `docs/MARCA.md`, activos en `docs/marca/` y referencias documentales (`AGENTS.md`, `docs/PRD.md`, `MEMORY.md`) — **cero ediciones de código o estilos de la aplicación**.

Reglas transversales (herramienta nativa de preguntas, Micro-Tutor, no auto-encadenar): ver [reglas.md](../trabajar/references/reglas.md).

## Reglas Propias

- **Jerarquía de fuentes**: el material oficial del usuario (manual, logo, HEX) es ley y no se altera por gusto del agente. Lo faltante queda `PENDIENTE` o `PROVISIONAL`; todo color muestreado de una imagen nace `EXTRAÍDO` hasta confirmación literal.
- **Privacidad**: prohibido subir logos o activos del usuario a servicios externos sin autorización explícita.

## Flujo

1. **Contexto mínimo**: lee solo encabezado + identidad visual de `docs/PRD.md`, `MEMORY.md`, `AGENTS.md` y `docs/MARCA.md` / `docs/marca/` (si existen). Usa `explorador` (con su modelo de `AGENTS.md`) solo si el repo es grande.
2. **Inventario del material**: clasifica logo, manual, paleta (HEX o captura), tipografías, mockups, referencias y accesibilidad. Si un enlace externo no es accesible, márcalo `NO REVISADO` y pide captura/exportación. Si dos fuentes se contradicen, resuelve con la herramienta nativa de preguntas ([reglas.md](../trabajar/references/reglas.md) § 1).
3. **Skills de diseño (si hace falta procesar activos/paleta)**: lista las skills instaladas aplicables en 1–2 líneas y pregunta con herramienta nativa cuál usar.
4. **Definir faltantes**:
   - *Identidad existente*: transcribe la fuente oficial; lo no cubierto queda `PENDIENTE`.
   - *Solo referencias*: propone logo/paleta/tipografía principal con Micro-Tutor (3–4 líneas c/u) para validación explícita.
   - *Sin material*: usa herramienta nativa para elegir entre definir identidad `PROVISIONAL`, aportar referencias ahora o diferir (registrando el costo de re-estilizar después).
5. **Checkpoint humano**: presenta inventario, tabla de estados (`CONFIRMADO`/`PROPUESTO`/`PROVISIONAL`/`PENDIENTE`), bloque de tokens CSS (`:root`) y archivos documentales a actualizar; pide aprobación con herramienta nativa (aprobar / ajustar / pausar).
6. **Escritura y modo retroactivo**:
   - Genera `docs/MARCA.md` desde [marca-template.md](./assets/marca-template.md), guarda activos en `docs/marca/`, añade `UI → docs/MARCA.md` en `AGENTS.md` y sincroniza `docs/PRD.md` (§ 6) y `MEMORY.md`.
   - Si ya existen pantallas construidas, registra en `docs/MARCA.md` y `MEMORY.md` la tarea `Adaptar interfaz a identidad visual` para `/trabajar` (sin editar código aquí).
7. **Cierre**: resumen conciso (activos, estado final, archivos actualizados, cápsula Micro-Tutor ≤ 150 palabras solo si aplica) y pregunta siguiente paso con herramienta nativa (`/esqueleto` / `/trabajar` / pausar).
