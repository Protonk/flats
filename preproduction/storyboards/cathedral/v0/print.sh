#!/bin/sh
# Rebuild The Cathedral with the studio that made the prints. Leave both checkouts in place.
set -eu
here=$(CDPATH='' cd "$(dirname "$0")" && pwd)
studio=${GRAINSTACKS:-"$here/../../../../../grainstacks"}
rev=d47b048dd3e0d6f979f5c383e96149a34ea661c8
case "$*" in
  ""|--check) ;;
  *) echo 'Usage: sh print.sh [--check]' >&2; exit 2 ;;
esac
temp=$(mktemp -d "${TMPDIR:-/tmp}/flats-cathedral.XXXXXXXX")
trap 'rm -rf "$temp"' EXIT
git -C "$studio" archive --output="$temp/studio.tar" "$rev" studio/boards
tar -xf "$temp/studio.tar" -C "$temp"
boards="$temp/studio/boards"
deno run --no-config --cached-only -R="$boards" -W="$temp/prints" \
  "$here/print.mjs" "$boards" "$temp/prints" fine 01 02 03 covered
if [ "$*" = "--check" ]; then
  diff -rq "$here/prints" "$temp/prints"
  echo 'The Cathedral matches the three saved sittings.'
else
  mkdir -p "$here/prints"
  cp "$temp"/prints/* "$here/prints/"
fi
