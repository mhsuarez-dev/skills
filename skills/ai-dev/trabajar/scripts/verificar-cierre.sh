#!/usr/bin/env bash
# verificar-cierre.sh — Deterministic G1-G3 + test gate verifier (macOS/Linux)
set -u

ANCHOR="${1:-}"
TEST_CMD="${2:-}"
TEST_RE='(\.(test|spec)\.[a-zA-Z0-9]+$)|((^|/)(__tests__|tests|e2e)/)'
FAILED=0

if [ -z "$ANCHOR" ]; then
  echo "G1 Ancla          | NO APLICA | Sin commit ancla"
  echo "G2 Tests intactos | NO APLICA | Sin commit ancla"
else
  ANCHOR_FILES=$(git show --name-only --format= "$ANCHOR" 2>/dev/null | sed '/^$/d')
  if [ -z "$ANCHOR_FILES" ]; then
    echo "G1 Ancla          | NO PASA   | Commit '$ANCHOR' inválido"
    FAILED=1
  else
    NON_TESTS=$(echo "$ANCHOR_FILES" | grep -Ev "$TEST_RE" || true)
    if [ -z "$NON_TESTS" ]; then
      echo "G1 Ancla          | PASA      | Solo archivos de test en $ANCHOR"
    else
      echo "G1 Ancla          | NO PASA   | Archivos no-test: $(echo "$NON_TESTS" | tr '\n' ' ')"
      FAILED=1
    fi
  fi

  TOUCHED_TESTS=$(git diff --name-only "$ANCHOR..HEAD" 2>/dev/null | grep -E "$TEST_RE" || true)
  if [ -z "$TOUCHED_TESTS" ]; then
    echo "G2 Tests intactos | PASA      | 0 tests modificados tras $ANCHOR"
  else
    echo "G2 Tests intactos | NO PASA   | Alterados: $(echo "$TOUCHED_TESTS" | tr '\n' ' ')"
    FAILED=1
  fi

  CHANGED_COUNT=$(git diff --name-only "$ANCHOR..HEAD" 2>/dev/null | sed '/^$/d' | wc -l | tr -d ' ')
  echo "G3 Alcance        | PASA      | $CHANGED_COUNT archivo(s) en $ANCHOR..HEAD"
fi

DIRTY=$(git status --porcelain | wc -l | tr -d ' ')
if [ "$DIRTY" -eq 0 ]; then
  echo "Git status        | PASA      | Árbol limpio"
else
  echo "Git status        | ATENCION  | $DIRTY cambio(s) sin comitear"
fi

if [ -n "$TEST_CMD" ]; then
  if eval "$TEST_CMD"; then
    echo "Verificación      | PASA      | '$TEST_CMD' exit=0"
  else
    echo "Verificación      | NO PASA   | '$TEST_CMD' falló"
    FAILED=1
  fi
fi

if [ "$FAILED" -ne 0 ]; then
  echo "VEREDICTO: NO PASA"
  exit 1
fi
echo "VEREDICTO: PASA"
exit 0
