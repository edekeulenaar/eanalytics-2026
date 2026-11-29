#!/bin/bash
# Double-click this file to open the eAnalytics exercises on your Mac, with or without internet.
# Keep this window open while you use the site. Close it (or press Ctrl+C) when you are done.
cd "$(dirname "$0")" || exit 1
PORT=8765
while lsof -iTCP:$PORT -sTCP:LISTEN >/dev/null 2>&1; do PORT=$((PORT+1)); done
echo ""
echo "  eAnalytics 2026 exercises are running at http://localhost:$PORT/"
echo "  Keep this window open while you use the site. Close it when you are done."
echo ""
( sleep 1; open "http://localhost:$PORT/" ) &
exec /usr/bin/env python3 -m http.server "$PORT" --bind 127.0.0.1
