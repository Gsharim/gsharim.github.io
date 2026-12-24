#!/usr/bin/env python3
"""Changes the site's name from the old one to "גשרים" in everything people read, and lets the new address through.
Safe to run again: after taking newer files from main, run it once more. Technical names (storage keys, file endings) stay."""
import re, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[2]
FILES = [p + f for p in ('', 'staging/') for f in ('index.html', 'presentations/index.html', 'timer/index.html', 'legal/index.html', 'site-menu.js', 'a11y.js', 'legal.js', 'private.js')] + ['README.md']
HEB = 'א-ת'
for name in FILES:
    f = ROOT / name
    if not f.exists():
        continue
    s = old = f.read_text(encoding='utf-8')
    s = re.sub(r'גשר\s*<small[^>]*>רונה רמון</small>', 'גשרים', s)
    s = s.replace('גשר רונה רמון', 'גשרים')
    s = re.sub(rf'(?<![{HEB}])([בלמ]?)גשר(?![{HEB}])', r'\1גשרים', s)
    s = s.replace(r'/(^|\.)gesher-ronaramon\.github\.io$/.test(location.hostname)', r'/(^|\.)(gesher-ronaramon|gsharim)\.github\.io$/.test(location.hostname)')
    # links to pages follow the site; pictures under vendor/ stay at the old address, where saved games look for them
    s = re.sub(r"https://gesher-ronaramon\.github\.io/(?=['\"])", 'https://gsharim.github.io/', s)
    s = s.replace('>gesher-ronaramon.github.io/legal<', '>gsharim.github.io/legal<')
    if s != old:
        f.write_text(s, encoding='utf-8')
        print(name)
