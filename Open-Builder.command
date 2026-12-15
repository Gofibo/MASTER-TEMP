#!/bin/sh
cd "$(dirname "$0")" || exit 1
command -v node >/dev/null || { echo 'Node.js is required.'; exit 1; }
echo "Open http://127.0.0.1:${CNV_BUILDER_PORT:-8765}/proposal-builder/ in your browser."
exec node proposal-builder/server.js
