#!/bin/bash
# Launcher for the Quant Path tutor endpoint (subscription-backed, port 8788).
# Secrets live in .quant.env (gitignored) - never in this file or the plist.
set -e
cd "$(dirname "$0")"

# Load token + config if present.
if [ -f .quant.env ]; then
  set -a
  . ./.quant.env
  set +a
fi

export QUANT_PORT="${QUANT_PORT:-8788}"
export QUANT_MODEL="${QUANT_MODEL:-claude-sonnet-5}"
export QUANT_ALLOWED_ORIGINS="${QUANT_ALLOWED_ORIGINS:-https://vincebui1110.github.io}"

exec npx tsx src/quant-server.ts
