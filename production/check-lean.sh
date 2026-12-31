#!/bin/sh
# Run with A_PULSO pointing to a built copy of the dependency in sources/mathematics.md.
set -eu
: "${A_PULSO:?Set A_PULSO to the built a-pulso checkout}"
project=$(cd "$A_PULSO" && pwd)
cd "$(dirname "$0")/.."
for proof in preproduction/machine-shop/work/Joint.lean \
             preproduction/sets/carrier/Carrier.lean \
             preproduction/garden/workshop/work/Section.lean \
             preproduction/matte/work/Coat.lean \
             preproduction/matte/easel/Tracing.lean
do
  path="$PWD/$proof"
  (cd "$project" && lake env lean "$path")
  echo "Checked $proof"
done
