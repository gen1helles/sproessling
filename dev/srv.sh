#!/bin/bash
# Startet einen lokalen Webserver für das Spiel auf Port 8765 (Repo-Wurzel), falls noch keiner läuft.
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
curl -s -o /dev/null localhost:8765/index.html || { cd "$ROOT" && (setsid nohup python3 -m http.server 8765 >/tmp/srv.log 2>&1 < /dev/null &) ; sleep 1; }
echo "Server: http://localhost:8765/index.html?ns  (?ns überspringt Splash und Intro)"
