#!/bin/sh
set -eu
cd "$(dirname "$0")"
case "$*" in
  "") permissions=-W=plates ;;
  --check) permissions=-R=plates ;;
  *) echo "Usage: sh print.sh [--check]" >&2
     exit 2 ;;
esac
for page in bench crossing; do
  deno bundle --quiet --no-remote --no-npm --format iife --platform browser "work/$page.mjs" |
    deno run "-R=work/$page.html" "$permissions" print.mjs "$page" "$@"
done
