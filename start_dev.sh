#!/usr/bin/env bash
set -e

echo "Starting GeneX AI Backend (port 8000)..."
python3 backend/server.py &
BACKEND_PID=$!
trap "kill $BACKEND_PID 2>/dev/null || true" EXIT

cd frontend
if [ ! -d "node_modules" ]; then
  npm install
fi
npm run dev
