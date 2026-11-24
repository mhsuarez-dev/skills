---
name: youtube-analyzer
description: >-
  Extrae la transcripción completa y literal de videos de YouTube (incluyendo
  texto clave en pantalla) sin navegador ni scraping usando el CLI oficial
  gemini-api con prioridad Flash-Lite y reintentos ante 503, para que el modelo
  activo (Antigravity, Claude Code, OpenCode o Codex) realice el análisis
  profundo. Usar siempre que el usuario comparta enlaces de YouTube
  (youtube.com/watch, youtu.be) o pida transcribir, resumir o analizar videos.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex). Requiere el CLI oficial gemini-api y la API key personal del usuario (Google AI Studio).
metadata:
  version: "0.1.0-beta"
---

# Transcripción y Análisis Eficiente de YouTube (`gemini-api`)

Principio clave: **separar extracción de razonamiento**.
1. El CLI oficial `gemini-api analyze` (con modelos Flash-Lite / Flash usando la API key del propio usuario) extrae la **transcripción literal completa** + anotaciones `[Pantalla: ...]` a disco (`yt_<id>.md`), sin navegador ni scrapers (`yt-dlp`, `youtube-transcript-api`).
2. **El modelo activo del agente** (Claude, Gemini, Codex, etc.) lee el archivo `yt_<id>.md` y realiza el análisis profundo solicitado.

## 1. Requisitos (una sola vez por usuario)

Cada usuario usa **su propia clave** de [Google AI Studio](https://aistudio.google.com/apikey) guardada en su *keychain* local (nunca en el chat ni en el repo):

- **Instalar CLI**:
  - Windows (PowerShell): `iwr -useb https://raw.githubusercontent.com/google-gemini/gemini-api-cli/main/scripts/install.ps1 | iex`
  - macOS / Linux: `curl -fsSL https://raw.githubusercontent.com/google-gemini/gemini-api-cli/main/scripts/install.sh | bash`
- **Configurar clave propia** (en la terminal local del usuario):
  ```bash
  gemini-api configure --api-key "TU_API_KEY"
  gemini-api whoami
  ```

## 2. Prioridad de modelos, fail-fast y anti-cuelgues (Free Tier)

Ejecutar **secuencialmente** (1 video por vez para evitar `429`/`503`) en este orden inicial:
1. `gemini-flash-lite-latest` *(siempre primero por costo/cuota)*
2. `gemini-3.1-flash-lite` *(segundo Flash-Lite)*
3. `gemini-3-flash-preview` *(fallback rápido probado en Free Tier)*
4. `gemini-flash-latest` *(último fallback)*

Reglas de eficiencia incorporadas en los scripts:
- **Timeout duro por intento (`90 s` por defecto, ajustable)**: evita cuelgues largos cuando un modelo se queda bloqueado bajo carga. Si agota tiempo, el modelo se degrada al final de la cola para el resto del lote.
- **Fail-fast horizontal (sin esperas muertas)**: en Pasada 1 hace 1 intento por modelo y ante `503`/`429` salta **de inmediato** al siguiente modelo sin dormir. Solo si toda la Pasada 1 falla por errores transitorios hace una pausa breve (`3 s`) y corre Pasada 2.
- **Modelo ganador pegajoso (*sticky model*)**: el primer modelo que transcribe con éxito pasa al inicio de la lista para los videos siguientes del lote.
- **Errores fatales y caché**: ante `401`/`403` aborta el lote al instante (`exit 3`); ante `404`/modelo inválido lo descarta toda la sesión; si `yt_<id>.md` ya existe (> 500 bytes), lo reutiliza salvo que se pase `-Force` (`YOUTUBE_FORCE=1`).
- Evitar modelos sin cuota gratuita (ej. `gemini-4-neon` en Free Tier).

## 3. Ejecución en 1 comando (transcripción literal por defecto)

- **Windows**: [scripts/analyze-youtube.ps1](./scripts/analyze-youtube.ps1) *(opcionales: `-TimeoutSec 90`, `-Force`)*
  ```powershell
  powershell -ExecutionPolicy Bypass -File "<ruta_skill>/scripts/analyze-youtube.ps1" `
    -Urls "https://www.youtube.com/watch?v=ID1","https://www.youtube.com/watch?v=ID2" `
    -OutDir "<carpeta_salida>"
  ```
- **macOS / Linux**: [scripts/analyze-youtube.sh](./scripts/analyze-youtube.sh) *(opcionales: `YOUTUBE_TIMEOUT_SEC=90`, `YOUTUBE_FORCE=1`)*
  ```bash
  bash "<ruta_skill>/scripts/analyze-youtube.sh" "<carpeta_salida>" \
    "https://www.youtube.com/watch?v=ID1" "https://www.youtube.com/watch?v=ID2"
  ```

Luego lee los archivos `<carpeta_salida>/yt_<ID>.md` y realiza el análisis con el modelo principal activo.

## 4. Validación y Fallback

- Verifica `exit code 0` y salida **> 500 bytes** antes de dar un video por transcrito.
- Si `gemini-api` no está configurado o falla tras agotar modelos, informa al usuario y pregunta si prefiere configurarlo o usar búsqueda web/navegador.
