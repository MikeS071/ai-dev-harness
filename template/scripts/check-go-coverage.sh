#!/usr/bin/env bash
set -euo pipefail

threshold="${1:-80}"
mkdir -p coverage
profile="coverage/go-cover.out"

go test -coverprofile="$profile" ./... >/dev/null

total=$(go tool cover -func="$profile" | awk '/^total:/ {print substr($3, 1, length($3)-1)}')
awk -v total="$total" -v threshold="$threshold" 'BEGIN {
  if (total + 0 < threshold + 0) {
    printf("FAIL: Go coverage %.1f%% is below %.1f%%\n", total, threshold)
    exit 1
  }
  printf("PASS: Go coverage %.1f%% meets %.1f%%\n", total, threshold)
}'
