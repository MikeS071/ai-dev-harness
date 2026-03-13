#!/usr/bin/env bash
set -euo pipefail

usage() {
  cat <<'USAGE'
Usage:
  ./scripts/migrate.sh up
  ./scripts/migrate.sh down [steps]
  ./scripts/migrate.sh create <name>

Requires:
  - DATABASE_URL exported in the environment
  - migrate CLI installed: https://github.com/golang-migrate/migrate
USAGE
}

if [[ $# -lt 1 ]]; then
  usage
  exit 1
fi

if ! command -v migrate >/dev/null 2>&1; then
  echo "The 'migrate' CLI is required. Install with:" >&2
  echo "  go install github.com/golang-migrate/migrate/v4/cmd/migrate@latest" >&2
  exit 1
fi

command="$1"
shift

case "$command" in
  up)
    : "${DATABASE_URL:?DATABASE_URL must be set}"
    migrate -path migrations -database "$DATABASE_URL" up
    ;;
  down)
    : "${DATABASE_URL:?DATABASE_URL must be set}"
    steps="${1:-1}"
    migrate -path migrations -database "$DATABASE_URL" down "$steps"
    ;;
  create)
    name="${1:-}"
    if [[ -z "$name" ]]; then
      echo "Provide a migration name." >&2
      exit 1
    fi
    migrate create -ext sql -dir migrations -seq "$name"
    ;;
  *)
    usage
    exit 1
    ;;
esac
