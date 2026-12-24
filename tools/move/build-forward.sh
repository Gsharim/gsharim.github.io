#!/bin/sh
# Makes the site for the OLD address: every page forwards to https://gsharim.github.io.
# Usage: sh tools/move/build-forward.sh <empty folder>
# vendor/ stays there for good: games that teachers already saved point at its pictures.
set -e
here="$(cd "$(dirname "$0")/../.." && pwd)"; out="$1"
[ -n "$out" ] || { echo "usage: build-forward.sh <folder>"; exit 1; }
mkdir -p "$out"
for p in . presentations timer legal staging staging/presentations staging/timer staging/legal; do
  mkdir -p "$out/$p"; cp "$here/tools/move/forward.html" "$out/$p/index.html"
done
cp "$here/tools/move/forward.html" "$out/404.html"
cp -R "$here/vendor" "$out/vendor"
for f in logo.svg logo-192.png logo-512.png apple-touch-icon.png favicon.ico sw.js; do cp "$here/$f" "$out/$f"; done
cp "$here/staging/sw.js" "$out/staging/sw.js"
printf '%s\n' '# הכתובת הישנה' '' 'כאן יש רק הפניה לאתר: https://gsharim.github.io' '' 'הקוד: https://github.com/gsharim/gsharim.github.io . לא מוחקים את `vendor/` ולא משנים את שם הארגון: משחקים וקישורים ישנים נשענים עליהם.' > "$out/README.md"
