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

## 2. Prioridad de modelos y reintentos (Free Tier)

Ejecutar **secuencialmente** (1 video por vez para evitar `429`/`503`) en este orden:
1. `gemini-flash-lite-latest` *(siempre primero)*
2. `gemini-flash-latest` *(segundo)*
3. `gemini-3-flash-preview` *(fallback probado en Free Tier)*
4. `gemini-3.1-flash-lite` *(último fallback)*

- Ante HTTP `503` (alta demanda) o `429` transitorio: **reintentar 1 vez** tras pausa breve (4–8 s) antes de pasar al siguiente modelo.
- Evitar modelos sin cuota gratuita (ej. `gemini-4-neon` en Free Tier).

## 3. Ejecución en 1 comando (transcripción literal por defecto)

- **Windows**: [scripts/analyze-youtube.ps1](./scripts/analyze-youtube.ps1)
  ```powershell
  powershell -ExecutionPolicy Bypass -File "<ruta_skill>/scripts/analyze-youtube.ps1" `
    -Urls "https://www.youtube.com/watch?v=ID1","https://www.youtube.com/watch?v=ID2" `
    -OutDir "<carpeta_salida>"
  ```
- **macOS / Linux**: [scripts/analyze-youtube.sh](./scripts/analyze-youtube.sh)
  ```bash
  bash "<ruta_skill>/scripts/analyze-youtube.sh" "<carpeta_salida>" \
    "https://www.youtube.com/watch?v=ID1" "https://www.youtube.com/watch?v=ID2"
  ```

Luego lee los archivos `<carpeta_salida>/yt_<ID>.md` y realiza el análisis con el modelo principal activo.

## 4. Validación y Fallback

- Verifica `exit code 0` y salida **> 500 bytes** antes de dar un video por transcrito.
- Si `gemini-api` no está configurado o falla tras agotar modelos, informa al usuario y pregunta si prefiere configurarlo o usar búsqueda web/navegador.
