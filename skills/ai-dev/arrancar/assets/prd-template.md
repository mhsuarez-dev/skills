# PRD — [Nombre del Proyecto]

- **Versión**: 0.1.0 · **Fase**: pre-alfa · **Última actualización**: [AAAA-MM-DD]
- **Origen**: [entrevista inicial | reconstruida por inspección (AAAA-MM-DD)]

> **Documento vivo (tope ~110 líneas)**: Base macro del proyecto y fuente autoritativa de versión/fase. Solo decisiones caras de revertir; el detalle `intent.md → spec.md → plan.md` de cada funcionalidad vive en `tasks/<feature>/`.

## 1. Problema y Usuarios

- [3 a 5 bullets: qué problema resuelve, para quién y cómo lo resuelven hoy]

## 2. Qué es Éxito (Hipótesis Medible) y Criterio de Fracaso

- **Éxito observable**: [3 a 5 señales medibles]
- **Criterio de fracaso**: [qué invalidaría el proyecto aunque funcione técnicamente]

## 3. Presupuesto e Infraestructura

- **Presupuesto**: [monto/periodicidad o "$0 — solo capas gratuitas verificadas"]
- **Servicios verificados**: [servicio · plan/precio · fecha]

## 4. Alcance v1, Exclusiones y Reuso

- **Dentro de v1**:
  - [ ] [Ítem confirmado]
- **Fuera de alcance**: [Exclusiones explícitas]
- **Reuso verificado**: [qué se resuelve con código/librerías/servicios existentes sin reinventar]

## 5. Backlog — Intenciones Verticales (bloques ≤ 5 ítems)

1. [Esqueleto mínimo funcional: versión más fina que funciona de punta a punta]
2. [Intención en 1 línea: qué problema resuelve / resultado esperado, sin recetar la solución]

## 6. Decisiones Caras de Revertir

- **[Plataforma / Datos / Auth / Pagos / Integraciones / Stack]** — [Decisión] · *Motivo*: [1 línea]

### Identidad Visual (Estado)

- **Estado**: [CON MATERIAL / SIN MATERIAL / PENDIENTE DE ENTREGA / NO APLICA] · **Ruta/Doc**: [`docs/MARCA.md` o pendiente]

## 7. Restricciones, Conectividad, Accesibilidad y Premisas

- **Dispositivos y conectividad**: [offline, gama baja, tolerancia a cortes]
- **Accesibilidad / restricciones**: [idioma, plazos, criterios]
- **Premisas a validar (spike en `/trabajar`)**: [supuesto incierto de alto impacto]

## 8. Seguridad (Security by Design & Default)

- **Auth y autorización**: [quién accede a qué]
- **Datos sensibles y minimización**: [qué se guarda y cómo se protege]
- **Secretos**: variables de entorno únicamente (prohibidos en cliente/repo)
- **Validación y límites de tasa**: [dónde aplican]
- **Retención/borrado y privacidad ante IA/terceros**: [política]

## 9. Preguntas Abiertas

- [PENDIENTE: qué falta decidir y cuándo se resolverá]

## 10. Hitos Previstos

- **[Hito]** — *Bloques*: [lista ≤ 5] · *Criterio de listo*: [condición] · *Estado*: [previsto | en curso | cerrado]

## 11. Changelog Mínimo y Aprendizajes

| Fecha | Versión | Cambio | Motivo |
| :--- | :--- | :--- | :--- |
| [AAAA-MM-DD] | 0.1.0 | Creación inicial | Arranque |

- **Aprendizajes**: `[AAAA-MM-DD] [Error observado → costo → regla local o candidato a ~/.ai-dev/APRENDIZAJES.md]`
