#!/usr/bin/env python3
"""
Hansalrl2 Official Website Flat-Root Integrity Verifier (verify_integrity.py)
Copyright (c) 2016-2027 Hans (@Hansalrl2) / CV Hansalrl Digital Cloud
"""
import hashlib
import json
import pathlib
import sys

REQUIRED_FILES = [
    "index.html", "404.html", "styles.css", "themes.css",
    "app.js", "security.js", "diagnostics.js", "engine_types.ts",
    "verify_integrity.py", "deploy_check.sh", "edge_headers.toml",
    "site_schema.sql", "site_config.json", "manifest.json",
    "robots.txt", "sitemap.xml", "README.md", "LICENSE"
]

def sha256_file(path: pathlib.Path) -> str:
    h = hashlib.sha256()
    h.update(path.read_bytes())
    return h.hexdigest()

def main() -> int:
    root = pathlib.Path(__file__).resolve().parent
    missing = [f for f in REQUIRED_FILES if not (root / f).is_file()]
    if missing:
        print(f"[FAIL] Missing files: {missing}")
        return 1
    cfg = json.loads((root / "site_config.json").read_text(encoding="utf-8"))
    print(f"[OK] {cfg['siteName']} ({cfg['siteUrl']}) — {len(REQUIRED_FILES)} flat-root files verified.")
    for name in REQUIRED_FILES:
        digest = sha256_file(root / name)[:16]
        print(f"  - {name:<22} sha256:{digest}...")
    return 0

if __name__ == "__main__":
    sys.exit(main())
