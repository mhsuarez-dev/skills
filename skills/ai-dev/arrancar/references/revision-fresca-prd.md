# Revisión Fresca de la PRD — `/arrancar` (Opcional)

Pasada adversarial opcional (recomendada solo en proyectos complejos o con integraciones/seguridad críticas; **omitir en proyectos simples** para ahorrar tokens). La ejecuta un subagente de solo lectura (modelo `Rápido` por defecto; `Frontera` solo si hay alto riesgo) recibiendo **únicamente `docs/PRD.md`**, sin historial de chat.

## Mandato y Salida
Audita: 1) supuestos sin evidencia (precios/límites), 2) huecos funcionales y reglas prohibidas ausentes, 3) contradicciones entre alcance, presupuesto y decisiones caras, 4) ambigüedades operativas.

Devuelve solo lista `RF-<n>` (hallazgo, sección y pregunta/ajuste). Sin elogios. El `coordinador` presenta los `RF` en el cierre de `/arrancar` y escribe lo resuelto en `docs/PRD.md` o `MEMORY.md`.
