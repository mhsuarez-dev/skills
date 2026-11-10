# Feature: \[Nombre de la Feature\]

- **Estado**: `[en curso | cerrada y revisada | cerrada (sin /revisar) | reabierta]`  
- **Nivel de riesgo detallado**: `[Bajo | Medio | Alto]` — *Justificación obligatoria al cierre*: `[qué áreas toca y qué impacto tendría un fallo según matriz de /revisar]`  
- **Ruta y Estrategia de verificación**: `[Con flujo / Directa asistida / Directa]` · `[Tests formales / Tests puntuales / Sin tests automatizados]`

## 1\. Por Qué (Objetivo)

\[Problema u objetivo de negocio tal como surgió de la conversación.\]

## 2\. Specs y Criterios de Aceptación (`PROPUESTOS` → `CONFIRMADOS`)

- **`S1`**: \[Redacción fiel al pedido\]  
  - **Criterio `C1`**: `Dado` \[contexto\], `Cuando` \[acción\], `Entonces` \[resultado verificable\].  
- **`S2`**: \[Redacción fiel al pedido\]  
  - **Criterio `C2`**: `Dado` \[...\], `Cuando` \[...\], `Entonces` \[...\].

## 3\. Alcance (Scope) y Archivos Permitidos

- **Sí hace**: `[ ]`  
- **No hace (sobreingeniería prohibida)**: `[ ]`  
- **Archivos permitidos**: `[lista exacta; tocar cualquier archivo fuera de esta lista exige detenerse y consultar]`

## 4\. Contexto de Tarea (Insumo Obligatorio para Subagentes)

- **Archivos de código a tocar**: `[ruta — cambio específico en cada uno]`  
- **Archivo patrón de código**: `[ruta del archivo modelo]`  
- **Contrato técnico acordado**: `[firmas exactas de funciones/módulos en lógica | selectores data-testid y roles en interfaz]`  
- **Archivos de test a crear/tocar**: `[rutas]` · **Patrón de test**: `[ruta]`  
- **Setup de ejecución acotada**: `[comando exacto por archivo, ej. npx vitest run <ruta>; rutas a vitest.config / playwright.config]`  
- **Skill de dominio elegida por el usuario**: `[nombre de la skill o "ninguna"]`  
- **Incógnitas o spikes resueltos**: `[veredicto de challenge de premisas si aplicó]`

## 5\. Seguridad (Obligatorio si toca Datos, Auth, Pagos o APIs)

- `[Checks aplicables de Security by Design & Default (secretos, validación, autorización, cifrado) o justificación de por qué no aplica]`

## 6\. Tareas y Bloques

- [ ] **`T1`** — `[descripción en 1 línea]` (`S1`) · Commit ancla: `[hash]` · Commit implementación: `[hash]`  
- [ ] **`T2`** — `[descripción en 1 línea]` (`S2`) · Commit ancla: `[hash]` · Commit implementación: `[hash]`

## 7\. Trazabilidad `Criterio ↔ Verificación` (Puerta `G4`)

| Criterio | Test Automatizado / Recorrido Playwright / Chequeo Manual | Estado |
| :---- | :---- | :---- |
| `C1` | `[nombre del test o recorrido]` | `[pendiente / VERDE]` |
| `C2` | `[nombre del test o recorrido]` | `[pendiente / VERDE]` |

## 8\. Evidencia Real de Ejecución

- **Corrida en ROJO (post-ancla)**: `[salida cruda resumida demostrando fallo esperado]`  
- **Corrida en VERDE y Build**: `[salida cruda de tests del bloque y compilación]`  
- **Verificación de Interfaz (Playwright / Consola / Capturas en `docs/evidencias-tests/`)**: `[resultado y rutas]`  
- **Verificación Manual del Usuario**: `[qué debe probar]` · *Resultado*: `[pendiente | OK + fecha]`

## 9\. Puertas Mecánicas (`G1–G4`) e Integridad de Tests

- **`G1` (Ancla íntegra — solo archivos de test)**: `[PASA / NO PASA / No aplica — salida de git show --name-only <ancla>]`  
- **`G2` (Tests intactos post-ancla)**: `[PASA / NO PASA / No aplica — salida de git diff <ancla>..HEAD -- <tests>]`  
- **`G3` (Alcance cerrado)**: `[PASA / NO PASA — salida de git diff --name-only <ancla>..HEAD]`  
- **`G4` (Trazabilidad completa)**: `[PASA / NO PASA — tabla § 7 cubierta]`  
- **Veredicto de integridad**: `[✅ tests intactos desde <hash>, ejecutados en HEAD, X/X en verde | ⚠️ INCIDENTE: detalle, reversión o commit de corrección aprobado <hash>]`

## 10\. Revisión Independiente (`/revisar`) y Observaciones

- **Veredicto oficial del `revisor`**: `[no ejecutada (cerrada directo en /trabajar) | pendiente | APROBADO | APROBADO CON OBSERVACIONES | RECHAZADO]` (`[fecha]`)  
- **Observaciones y verificación de correcciones**: `[detalle o "ninguna"]`  
- **Observaciones diferidas por decisión del usuario**: `[detalle o "ninguna"]`

## 11\. Fallas Conocidas Previas y Progreso

- **Fallas previas ajenas a esta feature**: `[detalle]`  
- **Historial de progreso**:  
  - `[AAAA-MM-DD]`: `[avance registrado]`