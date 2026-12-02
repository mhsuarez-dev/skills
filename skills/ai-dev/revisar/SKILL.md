---
name: revisar
description: >-
  Revisión independiente con contexto limpio (y modelo cruzado recomendado)
  del trabajo hecho con /trabajar: ejecuta oficialmente verificar-cierre.mjs
  (G1-G4, autoría Git y chequeo anti-tests-mentirosos) y la suite completa de
  tests, audita con política REVIEW.md (3 pasadas, semáforo 🔴🟡🟢 y máximo 5
  Nits) y emite veredicto. Incluye verificación de correcciones, Puerta de 1.0
  y Cierre de hito (SemVer + tag). Usar ante /revisar o al cerrar un hito.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y agentes compatibles con Agent Skills).
metadata:
  version: "0.1.0-beta"
  suite: ai-dev
---

# `/revisar` — Revisión Independiente (`REVIEW.md` · Semáforo · Contexto Limpio)

Al cerrar `/trabajar` siempre se detalla el riesgo y se sugiere `/revisar`, pero su ejecución es opcional (la decide el usuario). Se revisa un bloque/rango por vez, nunca una rama entera sin acotar.

Reglas transversales (herramienta nativa de preguntas, Micro-Tutor, autoría Git vía `git-identidad.mjs`, carga real de modelos): ver [reglas.md](../trabajar/references/reglas.md).

## Modos de Entrada

1. **Cierre de ciclo (desde `/trabajar`)**: entrega fija al subagente `revisor` (invocado con su modelo/rol exacto de `AGENTS.md`): `tasks/<feature>/` (`intent.md`, `spec.md`, `plan.md`), rango `<ancla>..HEAD` con su `git diff`, evidencia registrada y `REVIEW.md` (si no existe en el repo, aplicar [review-template.md](./assets/review-template.md)).
2. **Invocación suelta**: el `coordinador` declara primero el **encuadre** (Objeto + Criterios + Qué puertas aplican) en 3–4 líneas claras y confirma con el usuario antes de delegar al `revisor`.

## Protocolo del Revisor (Contexto Limpio + Modelo Cruzado)

1. **Independencia real y modelo explícito**: el `revisor` recibe **solo la obra y la evidencia**, jamás el historial conversacional ni justificaciones de quien implementó. Cumplir [reglas.md](../trabajar/references/reglas.md) § 4: usar el **modelo cruzado** configurado en `AGENTS.md` cuando el entorno soporte varios proveedores.
2. **Nivel de riesgo ([matriz-riesgo.md](./references/matriz-riesgo.md))**: el `revisor` puede **subirlo, nunca bajarlo**.
3. **Verificación determinista oficial**: ejecuta el comando `verificar-cierre.mjs` de `AGENTS.md` (validando `G1–G4`, autoría Git, candado limpio y `--verify-red` en Riesgo Medio/Alto) y la **suite completa de tests** (+ recorrido E2E/consola limpia si toca UI). En Riesgo Alto, verifica además mutación acotada o cobertura de casos adversariales.
4. **3 pasadas etiquetadas (`REVIEW.md`)**:
   - **`[Bugs]`**: errores lógicos, casos borde, regresiones, estados vacíos o fallos de red.
   - **`[Seguridad]`**: secretos, inyección, auth/autorización, fuga de PII/datos sensibles.
   - **`[Cumplimiento]`**: el diff coincide con `intent.md`, `spec.md` y `plan.md` (`tasks/<feature>/`) y legibilidad.
5. **Semáforo, tope de ruido y regla de veredicto**:
   - `🔴 Bloqueante`: rompe contrato/criterio principal, provoca crash, fuga de datos o viola política/seguridad.
   - `🟡 Atención`: caso borde defensivo sin cubrir, debilidad de robustez, test permisivo o deuda relevante (sin romper el flujo principal).
   - `🟢 Nit`: estilo, formato o naming → **máximo 5 Nits** visibles por revisión (resumir el resto solo como conteo). No reportar ni contar archivos generados ni lo que ya valida el linter/CI.
6. **Veredicto (mapeo obligatorio)**:
   - `≥ 1 🔴` → **`RECHAZADO`** (nunca aprobar con bloqueantes).
   - `0 🔴` y `≥ 1 🟡` → **`APROBADO CON OBSERVACIONES`**.
   - `0 🔴` y `0 🟡` → **`APROBADO`**.
   - Citar archivo, línea y evidencia por cada hallazgo.

## Gestión del Veredicto y Realimentación

1. **Reporte claro y Micro-Tutor**: el `coordinador` registra el veredicto en `tasks/<feature>/plan.md` y `MEMORY.md`, y explica cada hallazgo `🔴`/`🟡` en lenguaje llano y compacto (3–4 líneas: *qué pasó, por qué importa, cómo prevenirlo*).
2. **Regla de la 2ª vez**: si una observación se repite por segunda vez, proponer en 1 línea añadirla a `AGENTS.md` (y/o `~/.ai-dev/APRENDIZAJES.md`).
3. **Correcciones**: si es `RECHAZADO` o el usuario decide corregir observaciones, se reabre `tasks/<feature>/` y tras corregir en `/trabajar` vuelve a `/revisar` para **Verificación de Correcciones** (el `revisor` audita solo la observación original + diff de corrección + tests afectados → `confirmado / no confirmado`). No proponer hito ni `push` con correcciones sin confirmar.
4. **Observaciones diferidas**: si el usuario difiere hallazgos de `APROBADO CON OBSERVACIONES`, se registran en `MEMORY.md` (bloquean Puerta 1.0 hasta resolverse o aceptarse).

## Cierre de Hito y `push`

Con veredicto aprobado y sin correcciones pendientes:
1. Evalúa si se completó un hito previsto, conjunto usable o diferido ([versionado.md](../trabajar/references/versionado.md)) y calcula el salto SemVer desde `Cambios sin publicar` en `MEMORY.md`.
2. Presenta el resumen (salto SemVer + `Commits sin pushear: N · Remoto: conectado/local · git status limpio`) y consulta la decisión con la herramienta nativa de preguntas (ej. cerrar hito + tag + `push` / solo `push` / diferir). Si aprueba, actualiza `docs/PRD.md` y `MEMORY.md`, crea commit documental vía `git-identidad.mjs --commit`, etiqueta `git tag vX.Y.Z` y ejecuta un único `git-identidad.mjs --push --follow-tags`.

## Puerta de 1.0 (Versión Estable)

Verificar 100% antes de declarar `1.0.0`:
- [ ] Alcance v1 de `docs/PRD.md` completado.
- [ ] Suite completa en verde con integridad `PASA` en todos los cierres.
- [ ] Auditoría de seguridad nivel `Alto` aprobada.
- [ ] Uso real verificado sin fallos críticos.
- [ ] Anomalías documentadas en `MEMORY.md` y cero observaciones diferidas pendientes.
