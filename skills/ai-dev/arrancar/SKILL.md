---
name: arrancar
description: >-
  Inicia proyecto nuevo o adapta uno existente (Modo Inspección): entrevista
  macro, PRD en 2 turnos, AGENTS.md, MEMORY.md y 5 agentes con modelos por
  riesgo. Usar ante /arrancar o al iniciar/adaptar un repo.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y entornos Agent Skills).
metadata:
  version: "0.1.0-beta"
  suite: ai-dev
---

# `/arrancar` — Base Macro y Equipo Persistente

Reglas base (preguntas cortas, baja verbosidad, Micro-Tutor, caché, Git): [reglas.md](../trabajar/references/reglas.md). Roles y plataformas: [agent-template.md](../trabajar/references/agent-template.md).

Entregables: `docs/PRD.md`, `AGENTS.md` (≤ 25 líneas), `MEMORY.md`, `tasks/.gitkeep` y 5 agentes persistentes.

## Proyecto Nuevo

1. **Memoria global**: lee `~/.ai-dev/APRENDIZAJES.md` (si falta, créalo desde [aprendizajes-template.md](./assets/aprendizajes-template.md)) e integra reglas activas en `AGENTS.md`.
2. **Carpeta e idea**: acuerda ruta/nombre (pregunta abierta). Si la idea es difusa, ordénala en 2–3 caminos (3 líneas c/u) y confirma con widget nativo.
3. **Entrevista macro en rondas** ([checklist-descubrimiento.md](./references/checklist-descubrimiento.md)): pregunta solo decisiones abiertas (hechos los investiga el agente), salta lo `NO APLICA` y aplica Micro-Tutor breve (2–3 líneas por decisión). Ninguna decisión cara cierra como `PROPUESTO` sin confirmación explícita:
   - Problema, usuarios, éxito/fracaso y **reglas prohibidas**.
   - Presupuesto (verificar precios reales vía web; nunca asumir gratuidad), conectividad y seguridad base.
   - Decisiones caras (plataforma, datos, auth, pagos, integraciones).
   - Alcance v1, exclusiones, reuso y backlog vertical (`≤ 5` ítems/bloque; #1 = esqueleto mínimo).
   - Estado de identidad visual (`CON MATERIAL`/`SIN MATERIAL`/`PENDIENTE DE ENTREGA`/`NO APLICA`).
4. **Checkpoint del PRD (Protocolo obligatorio de 2 turnos)**:
   - **Turno N (texto)**: desglose completo con estados (`CONFIRMADO`/`PROPUESTO`/`PENDIENTE`/`NO APLICA`) y cierre exacto: *«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»*.
   - **Turno N+1**: tras ajustes, aprueba vía widget nativo (y ofrece [revision-fresca-prd.md](./references/revision-fresca-prd.md) en modelo `Rápido` **solo si es proyecto complejo**).
5. **Entorno, modelos y escritura**:
   - Corre `node <ruta_skill_trabajar>/scripts/detect-env.mjs` y lee **solo** la guía de tu plataforma activa en [agent-template.md](../trabajar/references/agent-template.md).
   - Traduce los perfiles económicos al catálogo real del entorno (`coordinador`: `Frontera` en diseño/Alto y `Rápido` en rutina; `trabajador`/`tester`: `Rápido`; `explorador`: `Ligero`; `revisor`: `Rápido` en Bajo/Medio y `Frontera` solo en Alto) y deja al usuario confirmar/ajustar en widget.
   - Escribe `docs/PRD.md` ([prd-template.md](./assets/prd-template.md)), `AGENTS.md` ([agents-template.md](./assets/agents-template.md)), `MEMORY.md` ([memory-template.md](./assets/memory-template.md)), `tasks/.gitkeep` y los 5 agentes validando `tools:` reales (sin pruebas de humo automáticas salvo que el usuario las pida).
6. **Cierre**: lista archivos, tabla de modelos elegidos, Micro-Tutor claro (sin jerga excesiva), consejo de **abrir chat nuevo para `/esqueleto` (caché limpio)** y widget (`/esqueleto` / `/marca` / pausar).

## Modo Inspección (Proyecto Existente)

1. Ejecuta en solo lectura `detect-env.mjs` y `audit-generators.mjs` ([auditoria-rastros-generadores.md](./references/auditoria-rastros-generadores.md)); corre tests actuales para línea base sin editar nada.
2. Resume hallazgos y tabla `🟢/🟡/🔴`; pregunta solo lo que el código no responde (problema, alcance v1, presupuesto, seguridad, marca).
3. Aplica Checkpoint PRD (2 turnos) + Paso 5, reconstruye `docs/PRD.md` (`Origen: reconstruida por inspección`), `AGENTS.md`, `MEMORY.md` y los 5 agentes, y cierra con widget (`/trabajar` limpieza 🟢 / `/esqueleto` / pausar).
