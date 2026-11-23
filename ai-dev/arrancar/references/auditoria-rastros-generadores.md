# Auditoría de Rastros de Generadores IA — `/arrancar` (Modo Inspección)

Procedimiento de **solo lectura** ejecutado en el Paso 1 de Modo Inspección (por el `coordinador` o el subagente `explorador`) para detectar rastros de marca, metadatos y configuración residual de plataformas generadoras (Google AI Studio, Lovable, Bolt/StackBlitz, Replit, v0, etc.) **sin modificar ningún archivo del repositorio**.

## 1. Detección en Solo Lectura

Ejecutar búsqueda sobre archivos versionados (excluyendo `node_modules/` y `.git/`):

1. **Búsqueda de firmas en código, configuración y documentación**:
   - Comando sugerido:
     `git grep -inE "(ai.?studio|aistudio|applet|requestFramePermissions|majorCapabilities|DISABLE_HMR|lovable|bolt\.new|stackblitz|replit|v0\.dev|v0\.app|generator:\s*['\"]v0)" -- ':!*.lock' ':!package-lock.json' ':!pnpm-lock.yaml' ':!tsconfig.tsbuildinfo'`
2. **Inspección por plataforma (archivos y patrones característicos)**:
   - **Google AI Studio**:
     - `metadata.json` (`requestFramePermissions`, `majorCapabilities`).
     - `package.json` y lockfiles con `"name": "ai-studio-applet"`.
     - `README.md` con banners, badges o texto *"Run and deploy your AI Studio app"*.
     - `firebase-applet-config.json`, `firebase-blueprint.json`, `security_spec.md`.
     - `next.config.*` / `vite.config.*` con bloque `DISABLE_HMR` comentado para AI Studio.
     - Clientes HTTP/Gemini con cabecera `'User-Agent': 'aistudio-build'`.
   - **Lovable**:
     - `lovable-tagger` en `package.json` (`devDependencies`) y su plugin `componentTagger()` en `vite.config.*`.
     - `index.html` con `<meta>` / OpenGraph (`og:image`, `twitter:image`) apuntando a `lovable.dev` o `lovableproject.com`.
     - `README.md` con enlaces `lovable.dev/projects/...` o badges de Lovable.
     - Carpeta `.lovable/`.
   - **Bolt.new / StackBlitz**:
     - Carpeta `.bolt/` (`.bolt/prompt`, `.bolt/ignore`, `.bolt/config.json`) o `.stackblitzrc`.
     - `README.md` o `package.json` con referencias `bolt.new` / `stackblitz` o nombres plantilla (`vite-react-typescript-starter`).
   - **Replit**:
     - `.replit`, `replit.nix`, `.replit-agent/`, `replit.md`.
     - Plugins `@replit/vite-plugin-runtime-error-modal`, `@replit/vite-plugin-cartographer`, `@replit/vite-plugin-dev-banner` en `package.json` y `vite.config.*`.
   - **v0 (Vercel)**:
     - `generator: 'v0.dev'` o `'v0.app'` en `metadata` de `app/layout.tsx`.
     - Badges, enlaces `v0.dev` / `v0.app` o cabeceras *"Built with v0"* en `README.md`.
   - **Residuales transversales**:
     - Cachés de compilación versionados por error que retienen rutas antiguas (ej. `tsconfig.tsbuildinfo`).
3. **Verificación de referencias cruzadas**:
   - Antes de clasificar un archivo o dependencia como eliminable, comprobar con `git grep` si algún archivo del proyecto lo importa o depende de él en tiempo de ejecución.

## 2. Clasificación Obligatoria (Semáforo de Seguridad)

Todo hallazgo debe clasificarse estrictamente en uno de estos 3 niveles:

| Nivel | Criterio | Ejemplos típicos | Acción recomendada |
| :---- | :---- | :---- | :---- |
| **🟢 Seguro para eliminar/limpiar** | Rastros de marca, metadatos, plugins de edición en plataforma o workarounds sin impacto funcional en la app. | `metadata.json` sin imports; `"name": "ai-studio-applet"` en `package.json`/lockfile; banners/links del generador en `README.md`; `'User-Agent': 'aistudio-build'`; bloque `DISABLE_HMR` de AI Studio; `lovable-tagger` + `componentTagger()` en `vite.config.*`; `<meta>` de `lovable.dev` en `index.html`; `.bolt/`, `.stackblitzrc`, `.replit`, `replit.nix` y plugins `@replit/vite-plugin-*` (si ya no se despliega en Replit); `generator: 'v0.dev'` en `layout.tsx`; renombrar `firebase-applet-config.json` → `firebase-config.json` actualizando imports; eliminar `tsconfig.tsbuildinfo` versionado y añadir `*.tsbuildinfo` a `.gitignore`. | Listar explícitamente en **Acciones siguientes** para limpiar vía `/trabajar` (ruta Directa). |
| **🟡 Revisar antes de tocar** | Identificadores reales de infraestructura en la nube o documentación autogenerada que podría romper servicios o perder contexto si se borra sin validar. | `firestoreDatabaseId: "ai-studio-..."` (ID real de BD en Firebase: **no cambiar** salvo migración explícita); `firebase-blueprint.json`, `security_spec.md`, `replit.md` (documentación/esquema útil); `.replit` si el usuario sigue desplegando en Replit. | Advertir al usuario el riesgo concreto; **no incluir en limpieza automática**. |
| **🔴 No tocar** | Integraciones, SDKs y servicios reales que forman parte de la funcionalidad de la app. | `GoogleAuthProvider` / login con Google; `@google/genai` y `GEMINI_API_KEY`; `next/font/google`; endpoints de FCM (`googleapis.com`); clientes reales de Firebase, Supabase o Vercel Analytics. | Confirmar explícitamente que se conservan intactos para dar tranquilidad al usuario. |

## 3. Regla de Salida y Cero Ruido

- **Si no se detecta ningún rastro**: reportar en una sola línea en la radiografía (`Auditoría de rastros de generadores: sin rastros detectados`) y no añadir tareas en `MEMORY.md` ni en el cierre.
- **Si se detectan rastros**:
  1. **Paso 3 (Radiografía)**: indicar el generador o generadores detectados y presentar una tabla breve clasificada (🟢 / 🟡 / 🔴) con archivo, línea y explicación llana de por qué es seguro o riesgoso tocarlo.
  2. **Paso 4 (`MEMORY.md`)**: añadir en `## Próximos Pasos` un ítem concreto: `Limpiar rastros de <generador(es)> clasificados como 🟢 (sin impacto funcional) vía /trabajar`.
  3. **Paso 5 (Cierre — Acciones siguientes)**: incluir un bloque dedicado con la lista puntual de elementos 🟢 listos para eliminar sin afectar la app (y la advertencia breve de los 🟡 que no deben tocarse), sugiriendo ejecutarlo como primera tarea en `/trabajar` (ruta Directa).
