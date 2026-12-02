# Checklist de Descubrimiento Macro — `/arrancar`

Dominios de la base del proyecto. Cada dominio cierra como `CONFIRMADO` / `PROPUESTO` / `PENDIENTE` / `NO APLICA`. Trabaja en **rondas de frontera** (no preguntes hechos verificables; pregunta decisiones abiertas con recomendación marcada; ninguna decisión cara del Bloque 3 queda `PROPUESTO` sin confirmación explícita o `PENDIENTE`). Aplica las Reglas Transversales de [reglas.md](../../trabajar/references/reglas.md).

## Bloque 1 — Problema, Usuarios, Éxito y Reglas Prohibidas
1. **Problema y usuarios**: qué problema concreto resuelve, para qué roles y cómo lo resuelven hoy.
2. **Éxito observable y fracaso**: 3–5 señales medibles (hipótesis) + qué constituiría fracaso aunque la app funcione técnicamente.
3. **Reglas prohibidas y contexto oculto (pregunta humana obligatoria)**: *«¿Qué acción o estado NO debe ocurrir nunca, qué abuso/riesgo de negocio conoces o qué incidente previo habría que prevenir desde el inicio?»*

## Bloque 2 — Presupuesto, Conectividad y Seguridad
4. **Presupuesto e infraestructura**: monto/periodicidad o `$0`. **Prohibido asumir gratuidad**: verificar precios vigentes (vía `explorador`/web). Al cerrar alcance, contrastar alcance vs. presupuesto y recortar/sustituir lo que exceda.
5. **Conectividad y restricciones**: plazos, dispositivos objetivo, idiomas, accesibilidad, modo offline/gama baja/cortes de red y premisas inciertas de alto impacto (marcar para *spike* en `/trabajar`).
6. **Seguridad obligatoria (Security by Design & Default)**:
   - Auth y autorización (mínimo privilegio).
   - Datos sensibles (minimización y cifrado).
   - Secretos solo en variables de entorno (nunca cliente/repo).
   - Validación de entradas y rate limiting.
   - Retención/borrado y privacidad ante APIs externas o LLMs.

## Bloque 3 — Decisiones Caras y Datos Conceptuales
7. **Decisiones caras de revertir**: plataforma (web, móvil, escritorio, PWA), entidades centrales (nivel conceptual, sin esquema detallado), auth/roles, pagos/pasarela e integraciones externas/MCPs.
8. **Origen y fuente de verdad de datos** (los contratos finos se postergan a `/trabajar`).

## Bloque 4 — Alcance v1, Reuso y Backlog Vertical
9. **Dentro de v1 y Fuera de alcance** (exclusiones explícitas contra sobreingeniería).
10. **Pregunta de reuso (obligatoria)**: *«¿Qué parte de este alcance se resuelve con código, librerías o servicios existentes sin escribir código nuevo?»* (registrar respuesta en la PRD).
11. **Backlog e hitos**: intenciones verticales de 1 línea agrupadas en **bloques de ≤ 5 ítems** (sin recetar la solución ni exigir formato rígido). Ítem #1 = esqueleto mínimo funcional.

## Bloque 5 — Identidad Visual (Solo inventario)
12. **Material existente**: logo, manual, paleta HEX, tipografías, mockups o referencias. Registrar solo el estado (`CON MATERIAL` / `SIN MATERIAL` / `PENDIENTE DE ENTREGA` / `NO APLICA`). No diseñar paleta en `/arrancar`.
