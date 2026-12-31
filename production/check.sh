#!/bin/sh
# Run from any directory. Check the departments in series on the shared Mac.
set -eu
cd "$(dirname "$0")/.."
python3 preproduction/tools/print_mood.py --check
python3 preproduction/tools/seats.py --check
deno lint preproduction production
deno test -R=preproduction/photography/work preproduction
deno run -R=preproduction/photography/plates preproduction/photography/print.mjs --check
for department in machine-shop matte ocean-science civil-engineering lighting sets
do
  sh "preproduction/$department/print.sh" --check
done
sh preproduction/garden/overhead/check.sh
sh preproduction/matte/easel/print.sh --check
deno run -R=preproduction,production/wall.html production/wall.mjs --check
