#!/usr/bin/env bash
set -euo pipefail

tmpdir="$(mktemp -d)"
trap 'rm -rf "$tmpdir"' EXIT

pnpm exec redocly lint docs/openapi/openapi.yaml
pnpm exec redocly build-docs docs/openapi/openapi.yaml --output "$tmpdir/index.html" >/dev/null

if ! cmp -s "$tmpdir/index.html" docs/openapi/index.html; then
  echo "FAIL: docs/openapi/index.html is not up to date. Run 'pnpm run openapi:docs'." >&2
  exit 1
fi

echo "PASS: OpenAPI spec linted and generated docs are current"
