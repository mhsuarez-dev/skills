# PRD — \[Nombre del Proyecto\]

- **Versión**: 0.1.0 · **Fase**: pre-alfa · **Última actualización**: \[AAAA-MM-DD\]  
- **Origen**: \[entrevista inicial \| reconstruida por inspección (AAAA-MM-DD)\]

>   
> **Regla de documento vivo (tope \~120 líneas)**: Este encabezado es la fuente autoritativa de versión y fase. Solo entran decisiones caras de revertir; los detalles de pantallas, campos y flujos viven en `tasks/<feature>.md`.

## 1\. Problema y Usuarios

- \[3 a 5 bullets concisos: qué problema resuelve y para quién\]

## 2\. Qué es Éxito (y Criterio de Fracaso)

- **Éxito observable**: \[3 a 5 señales medibles\]  
- **Criterio de fracaso**: \[qué invalidaría el resultado aunque funcione técnicamente\]

## 3\. Presupuesto e Infraestructura

- **Presupuesto disponible**: \[monto/periodicidad o "\$0 — solo capas gratuitas verificadas"\]  
- **Servicios con costo verificados**: \[servicio · plan/precio · fecha de verificación\]

## 4\. Alcance v1 y Fuera de Alcance

**Dentro de v1:**

- [ ] \[Ítem confirmado\]

**Fuera de alcance (explícito):**

- \[Exclusión confirmada\]

## 5\. Backlog — Historias Verticales de 1 Línea

1. \[Esqueleto mínimo funcional: versión más fina que funciona de punta a punta\]  
2. \[Como , quiero para \]

## 6\. Decisiones Caras de Revertir

- **\[Categoría: Plataforma / Datos / Auth / Pagos / Stack\]** — \[Decisión tomada\] · *Motivo*: \[1 línea\]

### Identidad Visual (Estado)

- **Estado**: \[CON MATERIAL / SIN MATERIAL / PENDIENTE DE ENTREGA / NO APLICA\]  
- **Material y ubicación**: \[rutas o enlaces\]  
- **Documento de marca**: \[`docs/MARCA.md` o pendiente de `/marca`\]

## 7\. Restricciones, Conectividad, Accesibilidad y Riesgos

- **Dispositivos y conectividad**: \[offline, gama baja, tolerancia a cortes\]  
- **Accesibilidad y otras restricciones**: \[criterios, idioma, plazos\]  
- **Premisas a desafiar (Challenge en `/trabajar`)**: \[premisa incierta de alto impacto\]

## 8\. Seguridad (Security by Design & Default)

- **Autenticación y autorización**: \[quién accede a qué\]  
- **Datos sensibles y minimización**: \[qué se guarda y cómo se protege\]  
- **Secretos**: \[variables de entorno; prohibidos en cliente/repo\]  
- **Validación de entradas y límites de tasa**: \[dónde aplican\]  
- **Retención y borrado**: \[política\]  
- **Privacidad frente a IA y terceros**: \[qué datos pueden salir y bajo qué garantías\]

## 9\. Preguntas Abiertas

- \[PENDIENTE: qué falta decidir y en qué momento se resolverá\]

## 10\. Hitos Previstos

- **\[Nombre del hito\]** — *Features*: \[lista\] · *Criterio de listo*: \[condición\] · *Estado*: \[previsto \| en curso \| cerrado\]

## 11\. Historial de Cambios (Changelog Mínimo)

| Fecha | Versión | Cambio | Motivo |
| :---- | :---- | :---- | :---- |
| \[AAAA-MM-DD\] | 0.1.0 | Creación inicial de la PRD | Arranque del proyecto |

## Aprendizajes de este Proyecto

- \[AAAA-MM-DD\] \[Error o patrón observado → costo → regla local o candidato a `APRENDIZAJES.md`\]