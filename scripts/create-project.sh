#!/usr/bin/env bash
set -euo pipefail

usage() {
  cat <<'__USAGE__'
Usage:
  ./scripts/create-project.sh <slug> [--display-name "My Project"] [--module github.com/org/repo] [--github-owner your-handle] [--copyright "Your Name"] [--destination /path/to/project]
__USAGE__
}

if [[ $# -lt 1 ]]; then
  usage
  exit 1
fi

slug="$1"
shift

display_name=""
module=""
github_owner="your-github-handle"
copyright_holder="${USER:-Your Name}"
destination="${HOME}/projects/${slug}"
year="$(date +%Y)"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --display-name)
      display_name="$2"
      shift 2
      ;;
    --module)
      module="$2"
      shift 2
      ;;
    --github-owner)
      github_owner="$2"
      shift 2
      ;;
    --copyright)
      copyright_holder="$2"
      shift 2
      ;;
    --destination)
      destination="$2"
      shift 2
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Unknown argument: $1" >&2
      usage
      exit 1
      ;;
  esac
done

if [[ -z "$display_name" ]]; then
  display_name="$(printf '%s' "$slug" | tr '-' ' ' | awk '{for (i=1;i<=NF;i++) $i=toupper(substr($i,1,1)) substr($i,2)}1')"
fi

if [[ -z "$module" ]]; then
  module="github.com/your-org/${slug}"
fi

starter_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
template_root="$starter_root/template"

if [[ ! -d "$template_root" ]]; then
  echo "Template directory not found: $template_root" >&2
  exit 1
fi

if [[ -e "$destination" ]]; then
  echo "Destination already exists: $destination" >&2
  exit 1
fi

mkdir -p "$destination"
tar \
  --exclude='.git' \
  --exclude='node_modules' \
  --exclude='.svelte-kit' \
  --exclude='coverage' \
  --exclude='build' \
  --exclude='dist' \
  -C "$template_root" \
  -cf - . | tar -C "$destination" -xf -

escape_sed() {
  printf '%s' "$1" | sed 's/[&|]/\\&/g'
}

replace_token() {
  local token="$1"
  local value="$2"
  local escaped
  escaped="$(escape_sed "$value")"
  while IFS= read -r -d '' file; do
    sed -i "s|$token|$escaped|g" "$file"
  done < <(find "$destination" \
    \( -path '*/.git/*' \
    -o -path '*/node_modules/*' \
    -o -path '*/.svelte-kit/*' \
    -o -path '*/coverage/*' \
    -o -path '*/build/*' \
    -o -path '*/dist/*' \) -prune \
    -o -type f -print0)
}

replace_token "__PROJECT_SLUG__" "$slug"
replace_token "__PROJECT_NAME__" "$display_name"
replace_token "__GO_MODULE__" "$module"
replace_token "__GITHUB_OWNER__" "$github_owner"
replace_token "__COPYRIGHT_HOLDER__" "$copyright_holder"
replace_token "__YEAR__" "$year"

chmod +x "$destination/scripts/check-import-boundaries.sh"
chmod +x "$destination/scripts/bootstrap.sh"

if command -v git >/dev/null 2>&1; then
  git -C "$destination" init -b main >/dev/null 2>&1 || git -C "$destination" init >/dev/null 2>&1
fi

echo "Created project at: $destination"
echo "Suggested next steps:"
echo "  cd $destination"
echo "  cp .env.example .env"
echo "  ./scripts/bootstrap.sh"
echo "  make up"
echo "  make api-run"
