# APRENDIZAJES — Memoria Global de Errores y Reglas entre Proyectos

Ubicación canónica: raíz de la suite (`<suite_root>/APRENDIZAJES.md`), junto a las carpetas de skills. `/arrancar` lo lee en su Paso 0 e incorpora las reglas promovidas al `AGENTS.md` de cada proyecto nuevo.

## Vías de Entrada

1. **Vía observada (empírica)**:  
   - Un error o fricción ocurrido 1 vez se registra primero en `docs/PRD.md` (§ Aprendizajes) del proyecto activo y se menciona como candidato en el cierre de `/trabajar`.  
   - Si ocurre 2 o más veces, o si el usuario indica explícitamente que es una regla general, se propone registrarlo en este archivo.  
2. **Vía dictada por el usuario (directa)**:  
   - Cuando el usuario ordena en conversación crear o añadir una regla para un proyecto o skill, esa instrucción autoriza aplicarla de inmediato en el destino indicado.  
   - Tras aplicarla en el destino indicado, el agente confirma el cambio y pregunta directamente al final de ese mismo mensaje en el chat (al ser 1 sola pregunta) si desea registrarla también en `APRENDIZAJES.md` con alcance global (`todos los proyectos`).

>   
> **Regla de protección**: Ninguna skill o plantilla de la suite se modifica en silencio. Toda promoción a regla permanente requiere aprobación explícita del cambio concreto por el usuario.

## Formato de Entrada

\#\#\# \[AAAA-MM-DD\] \[Título corto del error o patrón\]

\- \*\*Origen\*\*: \[observado en proyecto X \| dictado por el usuario\]

\- \*\*Qué pasó\*\*: \[descripción concisa en 1-2 líneas\]

\- \*\*Costo\*\*: \[impacto concreto en tiempo, tokens, UX o retrabajo\]

\- \*\*Regla derivada\*\*: \[instrucción imperativa en 1 línea\]

\- \*\*Destino\*\*: \[AGENTS.md \| skill X § Y \| plantilla Z\]

\- \*\*Alcance\*\*: \[este proyecto \| todos los proyectos\]

## Entradas Registradas

### \[2026-10-29\] Equilibrio entre Anti-Oclusión de UI y Agilidad de Flujo en Preguntas

- **Origen**: dictado por el usuario  
- **Qué pasó**: Usar la herramienta nativa de preguntas en el mismo turno que una explicación ocluye el texto, pero separar en 2 turnos todas las preguntas simples de 1 o 2 decisiones ralentiza innecesariamente el flujo.  
- **Costo**: Fricción en la conversación cuando se usan 2 turnos para preguntas simples, u oclusión de lectura cuando se lanza el widget nativo junto a explicaciones densas.  
- **Regla derivada**: Usar la herramienta nativa de preguntas en 2 turnos (Turno N explicación cerrando con «¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?» y Turno N+1 preguntas secuenciales `1/3`, `2/3`... o selección múltiple) **únicamente** cuando sean **más de 2 decisiones importantes (3 o más)** o un bloque de **3 o más opciones en selección múltiple**. En el resto de casos (**1 o 2 preguntas**, incluyendo cierres, ruta, hito y push), formularlas directamente en texto al final del mismo turno en el chat.  
- **Destino**: `trabajar/references/agent-template.md`, `arrancar/templates/agents-template.md` y las 6 skills de la suite.  
- **Alcance**: todos los proyectos

### \[2026-11-12\] Allowlist estática incompleta al instanciar el `trabajador`

- **Origen**: observado en proyecto eye-care  
- **Qué pasó**: La plantilla define los permisos por `Contexto de tarea`, pero OpenCode los aplica por agente. Al traducir el contrato a una allowlist fija se enumeraron `src/`, `server/`, `shared/` y `public/`, omitiendo `index.html`, el shell de la UI que vive en la raíz del proyecto.  
- **Costo**: El `trabajador` quedó bloqueado a mitad de una tarea de UI; hubo que diagnosticar, reabrir la configuración de agentes y volver a publicar.  
- **Regla derivada**: Al instanciar permisos estáticos, enumerar todas las rutas editables (código, assets y shell de la UI) y verificar una ruta real de cada tipo antes de dar el rol por listo.  
- **Destino**: `trabajar/references/agent-template.md` § 3.  
- **Alcance**: todos los proyectos

## Reglas Promovidas (Punteros Activos para `/arrancar`)

- **Regla ágil de preguntas (Chat directo 1–2 vs. Herramienta nativa en 2 turnos para 3+)**: Herramienta nativa en 2 turnos (cerrando el texto con *«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»*) solo para 3 o más decisiones importantes (`1/3`, `2/3`...) o selección múltiple de 3 o más opciones; las preguntas de 1 o 2 decisiones se formulan y responden directo en el chat. \-\> *Vive en: `trabajar/references/agent-template.md` y `arrancar/templates/agents-template.md`.*  
- **Método de 3 Capas (Visión, Estructura, Requisitos) y Profesor Particular**: Aceptar ideas en bruto/divagaciones (Visión), mostrar qué aprende el usuario en cada paso de la estructura (Estructura) y explicar conceptos técnicos y el porqué del código como profesor particular (Requisitos). \-\> *Vive en: `trabajar/references/agent-template.md` y `arrancar/templates/agents-template.md`.*
- **Scoping estático de permisos al instanciar agentes**: si la plataforma aplica permisos por agente y no por tarea, la allowlist debe enumerar todas las rutas editables (código, assets y shell de la UI) y excluir solo tests, documentos y configuración de despliegue; verificar una ruta real de cada tipo antes de dar el rol por listo. \-\> *Vive en: `trabajar/references/agent-template.md` § 3.*