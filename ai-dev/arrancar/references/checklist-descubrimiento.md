# Checklist de Descubrimiento — `/arrancar`

Dominios obligatorios de la entrevista. Cada dominio cierra como `CONFIRMADO` / `PROPUESTO` / `PENDIENTE` / `NO APLICA`.

- **Regla Ágil de Preguntas (Chat Directo vs. Herramienta Nativa en 2 Turnos)**:  
  - **Herramienta nativa en 2 turnos**: Solo cuando se agrupen **más de 2 decisiones importantes (3 o más)** o un bloque de **selección múltiple de 3 o más opciones** (ej. señales de éxito, alcance v1 o backlog de historias). En el **Turno N (solo texto)** se presenta la explicación como profesor particular cerrando exactamente con: **«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»**; y en el **Turno N+1** se lanza la herramienta nativa (secuenciales `1/3`, `2/3`... o selección múltiple).  
  - **Chat directo en 1 solo turno**: Cuando un paso tenga solo **1 o 2 preguntas**, se formulan directamente al final del texto en el chat.  
- **Enfoque de Profesor Particular**: En cada dominio explica por qué importa técnicamente y, en el Backlog (dominio 5), indica en 1 línea **qué aprenderá el usuario al construir cada historia**.

## 1\. Problema y Usuarios (Nivel A)

- ¿Qué problema concreto resuelve y para qué roles de usuario?  
- ¿Cómo resuelven hoy ese problema sin este proyecto?

## 2\. Éxito Observable y Fracaso (Nivel B)

- 3 a 5 señales medibles u observables de éxito.  
- ¿Qué resultado constituiría un fracaso aunque la app «funcione» técnicamente?

## 3\. Presupuesto e Infraestructura (Nivel A)

- ¿Existe presupuesto para servicios pagos (monto único o mensual) o es presupuesto \$0?  
- **Prohibido asumir gratuidad**: Verificar precios/planes vigentes (vía `explorador`) antes de redactar la PRD.  
- **Revisión final alcance vs. presupuesto**: Al cerrar la entrevista, contrastar todo el alcance v1 contra el presupuesto; si algún ítem lo excede, proponer recortar, postergar o sustituir (Turno N explicación → Turno N+1 pregunta nativa).

## 4\. Alcance v1, Fuera de Alcance e Hitos Previstos (Nivel B)

- **Dentro de v1**: Mínimo indispensable para la primera versión usable.  
- **Fuera de alcance**: Exclusiones explícitas para proteger contra sobreingeniería.  
- **Pregunta de reuso (obligatoria, con respuesta escrita en esta sección)**: «¿Qué parte de este alcance se resuelve con lo que ya existe — código, librerías o servicios — sin escribir código nuevo?». Su respuesta alimenta Dentro/Fuera de v1.  
- **Hitos previstos**: Conjuntos coherentes de cierre (ej. prototipo usable, v1 completa). Cada hito (nombre \+ features \+ criterio de «listo») se valida como una unidad en su propia pregunta dentro de la secuencia.

## 5\. Funcionalidades → Backlog Vertical (Nivel B)

- Historias de usuario de **1 sola línea**, verticales (de punta a punta), nunca divididas por capas técnicas.  
- La Historia \#1 es siempre el **esqueleto mínimo funcional**.

## 6\. Decisiones Caras de Revertir (Nivel A — una por una)

- **Plataforma**: Web, móvil nativo, escritorio, PWA (Progressive Web App).  
- **Datos centrales**: Entidades principales y su relación conceptual (sin diseñar esquema detallado de tablas).  
- **Autenticación**: ¿Existen cuentas de usuario y roles?  
- **Pagos**: ¿Se procesan cobros y por qué pasarela?  
- **Integraciones externas**: APIs, MCPs, servicios de terceros o hardware.

## 7\. Restricciones, Conectividad y Accesibilidad (Nivel A/B)

- Plazos, dispositivos objetivo e idiomas.  
- **Conectividad (obligatorio)**: ¿Requiere modo offline? ¿Operará en dispositivos de gama baja o redes inestables? ¿Qué ocurre si se corta la red a mitad de una operación?  
- **Accesibilidad**: Criterios requeridos según el público del producto.  
- **Premisas inciertas de alto impacto**: Marcarlas para *challenge* (experimento/spike) en `/trabajar`.

## 8\. Seguridad Obligatoria (Security by Design & Default — Nivel A)

1. **Autenticación y autorización**: Control de acceso y mínimo privilegio.  
2. **Datos sensibles**: Minimización y cifrado en tránsito/reposo.  
3. **Secretos**: Exclusivamente en variables de entorno; prohibidos en cliente o repositorio.  
4. **Validación de entradas y rate limiting**: Dónde aplican.  
5. **Retención y borrado**: Política de ciclo de vida de datos.  
6. **Privacidad ante servicios externos e IA**: ¿Pueden salir datos a APIs externas o LLMs? Si no pueden, exigir plan empresarial sin entrenamiento o despliegue local.

## 9\. Datos e Integraciones Conceptuales (Nivel B)

- Origen, destino y fuente de verdad de los datos (los contratos y esquemas finos se postergan a `/trabajar`).

## 10\. Identidad Visual y Material de Diseño (Inventario)

- ¿Existe logo, manual de marca, paleta HEX, tipografías, diseños en Figma, mockups o referencias?  
- Registrar en la PRD solo el estado: `CON MATERIAL` (y su ruta/enlace), `SIN MATERIAL` (pendiente para `/marca`), `PENDIENTE DE ENTREGA` o `NO APLICA` (sin interfaz). No diseñar paleta en `/arrancar`.