---
name: marca
description: >-
  Captura, define y documenta la identidad visual del proyecto en docs/MARCA.md
  y docs/marca/ (logo, manual, paleta, tipografías, referencias y tokens CSS),
  evaluando skills de diseño aplicables. Skill a demanda fuera de la cadena
  lineal; no escribe ni estiliza código de la aplicación. Usar ante /marca o al
  aportar, definir o actualizar identidad visual, logo, paleta o tipografías.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y agentes compatibles con Agent Skills).
metadata:
  version: "0.1.0-beta"
  suite: ai-dev
---

# `/marca` — Identidad Visual Documentada antes de Estilizar

Evita que los agentes improvisen colores, tipografías o logos. Produce únicamente `docs/MARCA.md` y activos en `docs/marca/` (**cero ediciones de código o estilos de la app**).

Reglas transversales (preguntas 1–2 en chat vs. ≥ 3 en 2 turnos, Micro-Tutor 3–4 líneas antes de decidir, no auto-encadenar): ver [agent-template.md](../trabajar/references/agent-template.md).

## Reglas Propias

- **Jerarquía de fuentes**: el material oficial del usuario (manual, logo, HEX) es ley y no se altera por gusto del agente. Lo faltante queda `PENDIENTE` o `PROVISIONAL`; todo color muestreado de una imagen nace `EXTRAÍDO` hasta confirmación literal.
- **Privacidad**: prohibido subir logos o activos del usuario a servicios externos sin autorización explícita.

## Flujo

1. **Contexto mínimo**: lee solo encabezado + identidad visual de `docs/PRD.md`, `MEMORY.md`, `AGENTS.md` y `docs/MARCA.md` / `docs/marca/` (si existen). Usa `explorador` solo si el repo es grande.
2. **Inventario del material**: clasifica logo, manual, paleta (HEX o captura), tipografías, mockups, referencias y accesibilidad. Si un enlace externo no es accesible, márcalo `NO REVISADO` y pide captura/exportación. Si dos fuentes se contradicen, resuelve directo en chat (1–2) o en 2 turnos (≥ 3).
3. **Skills de diseño (si hace falta procesar activos/paleta)**: lista las skills instaladas aplicables en 1–2 líneas y pregunta directo en chat cuál usar (o 2 turnos si hay ≥ 3 sub-tareas).
4. **Definir faltantes**:
   - *Identidad existente*: transcribe la fuente oficial; lo no cubierto queda `PENDIENTE`.
   - *Solo referencias*: propone logo/paleta/tipografía principal con Micro-Tutor (3–4 líneas c/u) para validación explícita.
   - *Sin material*: el usuario elige definir identidad `PROVISIONAL`, aportar referencias ahora o diferir (registrando el costo de re-estilizar después).
5. **Checkpoint humano**: presenta inventario, tabla de estados (`CONFIRMADO`/`PROPUESTO`/`PROVISIONAL`/`PENDIENTE`), bloque de tokens CSS (`:root`) y archivos a actualizar (directo en chat si son 1–2 puntos; 2 turnos si son ≥ 3 ítems propuestos).
6. **Escritura y modo retroactivo**:
   - Genera `docs/MARCA.md` desde [marca-template.md](./assets/marca-template.md), guarda activos en `docs/marca/`, añade `UI → docs/MARCA.md` en `AGENTS.md` y sincroniza `docs/PRD.md` (§ 6) y `MEMORY.md`.
   - Si ya existen pantallas construidas, registra en `docs/MARCA.md` y `MEMORY.md` la tarea `Adaptar interfaz a identidad visual` para `/trabajar` (sin editar código aquí).
7. **Cierre**: resumen conciso (activos, estado final, archivos actualizados, cápsula Micro-Tutor ≤ 150 palabras solo si aplica) y pregunta directo en chat si continúa con `/esqueleto` o `/trabajar`.
