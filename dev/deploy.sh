#!/bin/bash
# Veröffentlicht den aktuellen Stand auf GitHub Pages (commit + push auf main).
# NUR nach Absprache mit Lukas ausführen!  Aufruf: bash dev/deploy.sh "v1.3.2: kurze Beschreibung"
set -e
MSG="${1:?Commit-Nachricht fehlt}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; cd "$ROOT"
git pull -q --rebase origin main || true
git add -A
git commit -q -m "$MSG

Co-Authored-By: Claude <noreply@anthropic.com>" || { echo "nichts zu tun"; exit 0; }
git push origin HEAD:main 2>&1 | tail -2
