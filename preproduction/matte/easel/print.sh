#!/bin/sh
set -eu
cd "$(dirname "$0")"
case "$*" in
  "") permits=-W=plates ;;
  --check) permits=-R=plates ;;
  *) echo "Usage: sh print.sh [--check]" >&2
     exit 2 ;;
esac
deno run "$permits" plates.mjs "$@"
deno bundle --quiet --no-remote --no-npm --format iife --platform browser table.mjs |
  deno run -R=table.html,plates "$permits" bind.mjs "$@"
