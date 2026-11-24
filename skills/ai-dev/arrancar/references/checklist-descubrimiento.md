# Checklist de Descubrimiento Macro — `/arrancar`

Dominios de la base del proyecto. Cada dominio cierra como `CONFIRMADO` / `PROPUESTO` / `PENDIENTE` / `NO APLICA`. Aplica las Reglas Transversales (Micro-Tutor 3–4 líneas antes de decidir; herramienta nativa en preguntas con opciones; 2 turnos al aprobar el PRD) de [reglas.md](../../trabajar/references/reglas.md).

## Bloque 1 — Problema, Usuarios y Éxito
1. **Problema y usuarios**: qué problema concreto resuelve, para qué roles y cómo lo resuelven hoy.
2. **Éxito observable y fracaso**: 3–5 señales medibles (hipótesis) + qué constituiría fracaso aunque la app funcione técnicamente.

## Bloque 2 — Presupuesto, Conectividad y Seguridad
3. **Presupuesto e infraestructura**: monto/periodicidad o `$0`. **Prohibido asumir gratuidad**: verificar precios vigentes (vía `explorador`/web). Al cerrar alcance, contrastar alcance vs. presupuesto y recortar/sustituir lo que exceda.
4. **Conectividad y restricciones**: plazos, dispositivos objetivo, idiomas, accesibilidad, modo offline/gama baja/cortes de red y premisas inciertas de alto impacto (marcar para *spike* en `/trabajar`).
5. **Seguridad obligatoria (Security by Design & Default)**:
   - Auth y autorización (mínimo privilegio).
   - Datos sensibles (minimización y cifrado).
   - Secretos solo en variables de entorno (nunca cliente/repo).
   - Validación de entradas y rate limiting.
   - Retención/borrado y privacidad ante APIs externas o LLMs.

## Bloque 3 — Decisiones Caras y Datos Conceptuales
6. **Decisiones caras de revertir**: plataforma (web, móvil, escritorio, PWA), entidades centrales (nivel conceptual, sin esquema detallado), auth/roles, pagos/pasarela e integraciones externas/MCPs.
7. **Origen y fuente de verdad de datos** (los contratos finos se postergan a `/trabajar`).

## Bloque 4 — Alcance v1, Reuso y Backlog Vertical
8. **Dentro de v1 y Fuera de alcance** (exclusiones explícitas contra sobreingeniería).
9. **Pregunta de reuso (obligatoria)**: *«¿Qué parte de este alcance se resuelve con código, librerías o servicios existentes sin escribir código nuevo?»* (registrar respuesta en la PRD).
10. **Backlog e hitos**: intenciones verticales de 1 línea agrupadas en **bloques de ≤ 5 ítems** (sin recetar la solución ni exigir formato rígido). Ítem #1 = esqueleto mínimo funcional.

## Bloque 5 — Identidad Visual (Solo inventario)
11. **Material existente**: logo, manual, paleta HEX, tipografías, mockups o referencias. Registrar solo el estado (`CON MATERIAL` / `SIN MATERIAL` / `PENDIENTE DE ENTREGA` / `NO APLICA`). No diseñar paleta en `/arrancar`.
