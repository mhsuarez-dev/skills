---
name: youtube-analyzer
description: >-
  Extrae transcripción literal de YouTube (+ texto en pantalla) a disco usando
  gemini-api con prioridad Flash-Lite y caché local para análisis por el
  modelo activo. Usar ante enlaces youtube.com/watch o youtu.be.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex). Requiere CLI gemini-api y API key personal.
metadata:
  version: "0.1.0-beta"
---

# Transcripción y Análisis Eficiente de YouTube (`gemini-api`)

Separa extracción de razonamiento: `gemini-api` (Flash-Lite/Flash) extrae la transcripción literal a `<carpeta>/yt_<id>.md` sin navegador ni scraping, y el modelo activo lee ese archivo para analizarlo.

## Ejecución en 1 Comando (Secuencial + Caché en Disco)

- **Windows**:
  ```powershell
  powershell -ExecutionPolicy Bypass -File "<ruta_skill>/scripts/analyze-youtube.ps1" -Urls "URL1","URL2" -OutDir "<carpeta>"
  ```
- **macOS / Linux**:
  ```bash
  bash "<ruta_skill>/scripts/analyze-youtube.sh" "<carpeta>" "URL1" "URL2"
  ```
- **Opcionales**: `-TimeoutSec 90` / `YOUTUBE_TIMEOUT_SEC=90`, `-Force` / `YOUTUBE_FORCE=1`.

## Lógica Integrada en los Scripts
- **Prioridad Free Tier**: `gemini-flash-lite-latest` → `gemini-3.1-flash-lite` → `gemini-3-flash-preview` → `gemini-flash-latest`.
- **Fail-fast + Sticky model + Caché**: ante `503`/`429` salta al siguiente modelo sin dormir (pausa `3 s` solo tras fallar toda la pasada 1); ante `401`/`403` aborta (`exit 3`); fija en cabeza el primer modelo exitoso; **reutiliza `yt_<id>.md` si existe (`> 500` B)** salvo `-Force`.

## Validación y Setup
1. Verifica `exit 0` y archivo `> 500` B antes de leer `yt_<id>.md` con el modelo activo.
2. Si `gemini-api` falta o falla por auth, lee [references/setup.md](./references/setup.md) y guía al usuario (o pregunta si usar web/navegador).
