#!/usr/bin/env bash
set -euo pipefail

go run ./cmd/hash-password --password "$1"
