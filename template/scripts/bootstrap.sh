#!/usr/bin/env bash
set -euo pipefail

pnpm install --frozen-lockfile
./scripts/install-hooks.sh || true
