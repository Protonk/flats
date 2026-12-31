#!/bin/sh
set -eu
cd "$(dirname "$0")"
deno run -R=plates drawing.mjs --check
deno run -R=plates print.mjs --check
