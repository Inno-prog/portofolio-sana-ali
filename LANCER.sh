#!/bin/sh
cd "$(dirname "$0")"
echo "Portfolio sur http://localhost:3000"
if command -v python3 >/dev/null; then python3 -m http.server 3000; else npx --yes serve . -p 3000; fi
