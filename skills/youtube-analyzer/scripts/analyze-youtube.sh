#!/usr/bin/env bash
# analyze-youtube.sh — Transcripción literal rápida de YouTube vía gemini-api CLI (macOS/Linux)
# Incluye timeout duro por intento, fail-fast horizontal ante 503/429 y modelo ganador pegajoso.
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

TIMEOUT_SEC="${YOUTUBE_TIMEOUT_SEC:-90}"
FORCE="${YOUTUBE_FORCE:-0}"
PROMPT="${YOUTUBE_TRANSCRIPT_PROMPT:-Transcribe de principio a fin y de forma literal (palabra por palabra) todo el audio de este video en su idioma original. Reglas estrictas: 1) NO resumas, NO omitas secciones ni parafrasees; 2) Inserta marcas de tiempo [MM:SS] al inicio de cada párrafo o cambio de idea; 3) Si en pantalla/diapositivas aparece texto clave no dicho en voz alta (nombres de archivos, comandos, URLs, esquemas), anótalo brevemente entre corchetes como [Pantalla: ...]; 4) Devuelve únicamente la transcripción completa, sin introducción ni comentarios finales.}"

mkdir -p "$OUT_DIR"

# Prioridad inicial: Flash-Lite primero, luego 3-Flash y flash-latest al final
MODELS=("gemini-flash-lite-latest" "gemini-3.1-flash-lite" "gemini-3-flash-preview" "gemini-flash-latest")
DEAD_MODELS=""
FAILED=0

is_dead() {
  case " $DEAD_MODELS " in
    *" $1 "*) return 0 ;;
    *) return 1 ;;
  esac
}

promote_model() {
  local target="$1"
  local next=("$target")
  local item
  for item in "${MODELS[@]}"; do
    [ "$item" != "$target" ] && next+=("$item")
  done
  MODELS=("${next[@]}")
}

demote_model() {
  local target="$1"
  local next=()
  local item
  for item in "${MODELS[@]}"; do
    [ "$item" != "$target" ] && next+=("$item")
  done
  next+=("$target")
  MODELS=("${next[@]}")
}

run_with_timeout() {
  local out_tmp="$1"
  local err_tmp="$2"
  shift 2
  if command -v timeout >/dev/null 2>&1; then
    timeout "$TIMEOUT_SEC" "$@" > "$out_tmp" 2> "$err_tmp"
    return $?
  elif command -v gtimeout >/dev/null 2>&1; then
    gtimeout "$TIMEOUT_SEC" "$@" > "$out_tmp" 2> "$err_tmp"
    return $?
  fi
  "$@" > "$out_tmp" 2> "$err_tmp" &
  local pid=$!
  ( sleep "$TIMEOUT_SEC" && kill -9 "$pid" 2>/dev/null ) &
  local killer=$!
  wait "$pid" 2>/dev/null
  local rc=$?
  kill "$killer" 2>/dev/null
  wait "$killer" 2>/dev/null
  [ "$rc" -eq 137 ] && return 124
  return "$rc"
}

classify_err() {
  local rc="$1"
  local err_file="$2"
  [ "$rc" -eq 124 ] && { echo "timeout"; return; }
  if grep -Eqi "401|403|API_KEY_INVALID|unauthenticated|permission_denied|not configured|configure --api-key" "$err_file"; then
    echo "auth"
  elif grep -Eqi "404|NOT_FOUND|not found|unsupported|invalid model|deprecated" "$err_file"; then
    echo "dead_model"
  elif grep -Eqi "503|429|service_unavailable|RESOURCE_EXHAUSTED|high demand|rate limit|overloaded" "$err_file"; then
    echo "transient"
  else
    echo "other"
  fi
}

for url in "$@"; do
  id=$(printf '%s' "$url" | sed -nE 's/.*(v=|youtu\.be\/)([A-Za-z0-9_-]{6,}).*/\2/p')
  [ -z "$id" ] && id="video_$(date +%s)"
  out="$OUT_DIR/yt_${id}.md"

  if [ "$FORCE" != "1" ] && [ -f "$out" ]; then
    existing_size=$(wc -c < "$out" | tr -d ' ')
    if [ "$existing_size" -gt 500 ]; then
      echo "<<< SKIP $id (ya transcrito: $existing_size bytes, usa YOUTUBE_FORCE=1 para rehacer)"
      continue
    fi
  fi

  done_flag=0
  transient_pass2=()
  tmp_out="$out.tmp"
  tmp_err="$out.err"

  # Pasada 1: fail-fast horizontal (1 intento por modelo, sin esperas muertas)
  current_models=("${MODELS[@]}")
  for m in "${current_models[@]}"; do
    is_dead "$m" && continue
    t0=$(date +%s)
    echo ">>> $id | $m (pasada 1, max ${TIMEOUT_SEC}s)..."
    run_with_timeout "$tmp_out" "$tmp_err" gemini-api analyze -m "$m" -i "$url" "$PROMPT"
    rc=$?
    dt=$(( $(date +%s) - t0 ))
    size=$( [ -f "$tmp_out" ] && wc -c < "$tmp_out" | tr -d ' ' || echo 0 )

    if [ "$rc" -eq 0 ] && [ "$size" -gt 500 ]; then
      mv -f "$tmp_out" "$out"
      rm -f "$tmp_err"
      echo "<<< OK $id ($m, ${dt}s) -> $out ($size bytes)"
      promote_model "$m"
      done_flag=1
      break
    fi

    kind=$(classify_err "$rc" "$tmp_err")
    echo "    x $m [$kind, ${dt}s] (exit=$rc, bytes=$size)"
    if [ "$kind" = "auth" ]; then
      echo "ERROR: API key no configurada o inválida. Ejecuta: gemini-api configure --api-key TU_CLAVE" >&2
      rm -f "$tmp_out" "$tmp_err"
      exit 3
    elif [ "$kind" = "dead_model" ]; then
      DEAD_MODELS="$DEAD_MODELS $m"
    elif [ "$kind" = "timeout" ]; then
      demote_model "$m"
    elif [ "$kind" = "transient" ]; then
      transient_pass2+=("$m")
    fi
  done

  # Pasada 2: solo si toda la pasada 1 falló por 503/429 transitorio
  if [ "$done_flag" -eq 0 ] && [ "${#transient_pass2[@]}" -gt 0 ]; then
    echo "    ... pausa 3s antes de pasada 2 (${transient_pass2[*]})"
    sleep 3
    for m in "${transient_pass2[@]}"; do
      t0=$(date +%s)
      echo ">>> $id | $m (pasada 2, max ${TIMEOUT_SEC}s)..."
      run_with_timeout "$tmp_out" "$tmp_err" gemini-api analyze -m "$m" -i "$url" "$PROMPT"
      rc=$?
      dt=$(( $(date +%s) - t0 ))
      size=$( [ -f "$tmp_out" ] && wc -c < "$tmp_out" | tr -d ' ' || echo 0 )
      if [ "$rc" -eq 0 ] && [ "$size" -gt 500 ]; then
        mv -f "$tmp_out" "$out"
        rm -f "$tmp_err"
        echo "<<< OK $id ($m, ${dt}s) -> $out ($size bytes)"
        promote_model "$m"
        done_flag=1
        break
      fi
      echo "    x $m [pasada 2, ${dt}s] falló"
    done
  fi

  rm -f "$tmp_out" "$tmp_err"
  if [ "$done_flag" -eq 0 ]; then
    echo "WARN: FAIL $id tras agotar modelos disponibles." >&2
    FAILED=$((FAILED + 1))
  fi
done

[ "$FAILED" -gt 0 ] && exit 1
exit 0
