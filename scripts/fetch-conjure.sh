#!/bin/sh
set -eu

# Tutor and essence-lang.org both bundle the solver from this directory.
cd "$(dirname "$0")/../src/lib/runners/wasm"

if [ "${1:-}" = "--if-missing" ] && [ -s conjure.mjs ] && [ -s conjure_oxide.wasm ]; then
  exit 0
fi

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

echo "Downloading the Conjure Oxide nightly release"
curl --fail --silent --show-error --location --retry 3 \
  https://github.com/conjure-cp/conjure-oxide/releases/download/nightly/wasm32-unknown-emscripten-conjure-oxide-nightly.zip \
  -o "$tmp/conjure.zip"

# Only replace the local files once both have been extracted successfully.
unzip -q "$tmp/conjure.zip" conjure.mjs conjure_oxide.wasm -d "$tmp"
mv "$tmp/conjure.mjs" "$tmp/conjure_oxide.wasm" .
