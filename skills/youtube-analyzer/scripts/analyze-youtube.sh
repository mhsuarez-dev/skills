#!/usr/bin/env bash
# analyze-youtube.sh — Extrae transcripción literal completa de YouTube usando gemini-api CLI (macOS/Linux)
set -u

if [ "$#" -lt 2 ]; then
  echo "Uso: $0 <carpeta_salida> <url_youtube_1> [url_youtube_2 ...]" >&2
  exit 2
fi

OUT_DIR="$1"
shift

if ! command -v gemini-api >/dev/null 2>&1; then
  echo "ERROR: gemini-api CLI no encontrado. Instálalo con: curl -fsSL https://raw.githubusercontent.com/google-gemini/gemini-api-cli/main/scripts/install.sh | bash" >&2
  exit 2
fi

PROMPT="${YOUTUBE_TRANSCRIPT_PROMPT:-Transcribe de principio a fin y de forma literal (palabra por palabra) todo el audio de este video en su idioma original. Reglas estrictas: 1) NO resumas, NO omitas secciones ni parafrasees; 2) Inserta marcas de tiempo [MM:SS] al inicio de cada párrafo o cambio de idea; 3) Si en pantalla/diapositivas aparece texto clave no dicho en voz alta (nombres de archivos, comandos, URLs, esquemas), anótalo brevemente entre corchetes como [Pantalla: ...]; 4) Devuelve únicamente la transcripción completa, sin introducción ni comentarios finales.}"

mkdir -p "$OUT_DIR"
MODELS=("gemini-flash-lite-latest" "gemini-flash-latest" "gemini-3-flash-preview" "gemini-3.1-flash-lite")
FAILED=0

for url in "$@"; do
  id=$(printf '%s' "$url" | sed -nE 's/.*(v=|youtu\.be\/)([A-Za-z0-9_-]{6,}).*/\2/p')
  [ -z "$id" ] && id="video_$(date +%s)"
  out="$OUT_DIR/yt_${id}.md"
  done_flag=0

  for m in "${MODELS[@]}"; do
    for try in 1 2; do
      echo ">>> $id | $m (intento $try)..."
      if gemini-api analyze -m "$m" -i "$url" "$PROMPT" > "$out"; then
        size=$(wc -c < "$out" | tr -d ' ')
        if [ "$size" -gt 500 ]; then
          echo "<<< OK $id ($m) -> $out ($size bytes)"
          done_flag=1
          break
        fi
      fi
      sleep $((4 * try))
    done
    [ "$done_flag" -eq 1 ] && break
  done

  if [ "$done_flag" -eq 0 ]; then
    echo "WARN: FAIL $id tras agotar modelos y reintentos." >&2
    FAILED=$((FAILED + 1))
  fi
done

[ "$FAILED" -gt 0 ] && exit 1
exit 0
