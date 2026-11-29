#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"

run_pkg() {
  local dir="$1"
  echo "━━━ $dir ━━━"
  cd "$ROOT/$dir"
  rm -rf node_modules package-lock.json 2>/dev/null || true
  npm install --legacy-peer-deps --silent 2>&1 | tail -3
  if grep -q '"build"' package.json; then npm run build; fi
  npm test
}

run_pkg mcp-audit-core
# audit-core must be built before sibling file: deps resolve
(cd "$ROOT/mcp-audit-core" && npm run build)

run_pkg_with_local_audit() {
  local dir="$1"
  echo "━━━ $dir (local @oomdaa/mcp-audit-core) ━━━"
  cd "$ROOT/$dir"
  rm -rf node_modules package-lock.json 2>/dev/null || true
  npm install "@oomdaa/mcp-audit-core@file:../mcp-audit-core" --legacy-peer-deps --silent 2>&1 | tail -5
  if grep -q '"build"' package.json; then npm run build; fi
  npm test
}

run_pkg_with_local_audit mcp-doctor
run_pkg lobehub-listing-kit
run_pkg http-mcp-starter
run_pkg whatsapp-dev-cli
run_pkg bulk-dry-run
run_pkg template-linter
run_pkg api-key-auditor
run_pkg geo-link-cli
run_pkg mail-dev-cli
echo "✅ All developer tools tests passed"