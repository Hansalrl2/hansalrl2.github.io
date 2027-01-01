#!/usr/bin/env bash
# Hansalrl2 Official Website Pre-Publish Health Check (deploy_check.sh)
# Copyright (c) 2016-2027 Hans (@Hansalrl2) / CV Hansalrl Digital Cloud
set -euo pipefail

echo "=== Hansalrl2 Flat-Root Pre-Deploy Check ==="
for f in index.html 404.html styles.css themes.css app.js security.js diagnostics.js site_config.json LICENSE; do
  if [[ ! -f "$f" ]]; then
    echo "[ERROR] Required file missing: $f"
    exit 1
  fi
done

if command -v node >/dev/null 2>&1; then
  node --check security.js
  node --check diagnostics.js
  node --check app.js
  echo "[OK] JavaScript syntax check passed."
fi

if command -v python3 >/dev/null 2>&1; then
  python3 verify_integrity.py
fi

echo "[PASS] Ready to publish to https://hansalrl2.github.io/"
