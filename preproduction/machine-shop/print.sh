#!/bin/sh
# Run from any directory. Leave the reference plates untouched during a check.
set -eu
cd "$(dirname "$0")"
case "$*" in
  "") permissions=-W=inspection ;;
  --check) permissions=-R=inspection ;;
  *) echo "Usage: sh print.sh [--check]" >&2
     exit 2 ;;
esac
deno bundle --quiet --no-remote --no-npm --format iife --platform browser work/bench.mjs |
  deno run -R=work/bench.html,trials/panel.txt "$permissions" print.mjs "$@"
