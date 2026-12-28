#!/bin/sh
# Publishes the tested staging copy to the live site. Run only when the owner says the staging version is ready for everyone.
#   index.html, app.js, app.css, h/, m/   the pages (built by tools/build-site.js from staging/app/)
#   core.html, legacy.js                  the engine with the account and the saved data, and the whole earlier site for old browsers
# To go back: revert the commit of the publish.
set -e
cd "$(dirname "$0")/.."
[ -n "$NOPULL" ] || git pull -q --rebase
node tools/build-site.js
for f in index.html app.js app.css fonts.css core.html heebo-he.woff2 heebo-la.woff2 site-menu.js a11y.js legal.js private.js sync.js sw.js logo.svg logo-192.png logo-512.png apple-touch-icon.png favicon.ico; do cp "staging/$f" "$f"; done
# the drawings and frames of the pages: copied whole, so that a file that was removed in staging goes away here too
for d in h m; do rm -rf "./$d"; cp -r "staging/$d" "$d"; done
# the films are not here: they have a repository of their own, Gsharim/films, and both sites play them from https://gsharim.github.io/films/
rm -f h/film/*.mp4
mkdir -p legal timer presentations
cp staging/legal/index.html legal/index.html
if grep -q 'data-todo>' legal/index.html; then echo "NOTE: legal/index.html still has details to fill in ([data-todo]). They are hidden on the live site: tell the owner."; fi
cp staging/timer/index.html timer/index.html
cp staging/presentations/index.html presentations/index.html
node tools/build-legacy.js
echo "Before the push: node tools/pics-test/run.js live   (the teacher's pictures in presentations are still kept, about five minutes)"
echo "The live files now match staging/. Review git diff --stat, then commit and push."
