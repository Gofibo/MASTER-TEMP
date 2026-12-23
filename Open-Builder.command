#!/bin/sh
cd "$(dirname "$0")" || exit 1
command -v node >/dev/null || { echo 'Node.js is required.'; osascript -e 'display alert "Thiếu Node.js" message "Cần cài Node.js để chạy Proposal Builder."'; exit 1; }

PORT="${CNV_BUILDER_PORT:-8765}"
URL="http://127.0.0.1:${PORT}/proposal-builder/"

if curl -s -o /dev/null "$URL"; then
  open "$URL"
else
  CNV_WORKSPACE_DIR="$(pwd)/workspace" nohup node he-thong/proposal-builder/server.js >/tmp/cnv-proposal-builder.log 2>&1 &
fi

osascript -e 'tell application "Terminal" to close (every window whose name contains "Open-Builder")' >/dev/null 2>&1 &
exit 0
