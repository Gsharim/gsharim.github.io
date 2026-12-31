#!/usr/bin/env python3
"""The font that draws, on an old device, the emoji it does not know: staging/m/emoji-new.woff2, and the list in staging/m/emoji.js that says what is in it.
   In an empty folder: npm i twemoji-colr-font unicode-emoji-json && pip install fonttools brotli
   Then: python3 -I tools/emoji/build.py <that folder>/node_modules
   Emoji of version 5 (2017) and newer are taken whole. SEQ are the joined ones (a cook, a teacher...) that the ready content uses: a new one is added here."""
import json, os, re, sys
from fontTools import subset
from fontTools.ttLib import TTFont

NM, ROOT = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'staging')
SEQ = '🧑‍🍳 🧑‍🏫 😮‍💨 👩‍🏫 👩‍⚕️ 👨‍⚕️ 👨‍🏫 👱‍♀️ 👨‍👩‍👧‍👦 👨‍👩‍👧 👨‍👧 👩‍🦱 👨‍🍳 🇮🇱'.split()
data = json.load(open(os.path.join(NM, 'unicode-emoji-json/data-by-emoji.json')))
font = TTFont(os.path.join(NM, 'twemoji-colr-font/twemoji.woff2'))
have = font.getBestCmap()
one = sorted({ord(k[0]) for k, v in data.items() if len(k.replace('\ufe0f', '')) == 1 and float(v['emoji_version']) >= 5 and ord(k[0]) > 0x1f000} & set(have))

# the picture of every joined emoji in SEQ, found by following the ligatures
lig = {}
for lk in font['GSUB'].table.LookupList.Lookup:
    for st in lk.SubTable:
        st = getattr(st, 'ExtSubTable', st)
        for a, l in getattr(st, 'ligatures', {}).items():
            for x in l:
                lig[(a, *x.Component)] = x.LigGlyph
names = []
for q in SEQ:
    v = [tuple(have[ord(c)] for c in t) for t in (q, q.replace('\ufe0f', ''))]
    g = [lig[t] for t in v if t in lig]
    if not g:
        sys.exit('no picture for ' + q)
    names += g

o = subset.Options()
o.flavor = 'woff2'
o.layout_features = ['*']
o.layout_closure = False
o.notdef_outline = True
s = subset.Subsetter(o)
s.populate(unicodes=set(one) | {ord(c) for q in SEQ for c in q}, glyphs=names)
s.subset(font)
out = os.path.join(ROOT, 'm/emoji-new.woff2')
subset.save_font(font, out, o)

runs = []
for c in one:
    if runs and runs[-1][1] == c - 1:
        runs[-1][1] = c
    else:
        runs.append([c, c])
js = os.path.join(ROOT, 'm/emoji.js')
t = open(js, encoding='utf8').read()
t = re.sub(r"ONE = '[^']*'", lambda m: "ONE = '" + ' '.join('%x' % a + ('-%x' % b if b > a else '') for a, b in runs) + "'", t)
t = re.sub(r"SEQ = '[^']*'", lambda m: "SEQ = '" + ' '.join(SEQ) + "'", t)
open(js, 'w', encoding='utf8').write(t)
print(len(one), 'emoji,', len(SEQ), 'joined,', os.path.getsize(out) // 1024, 'KB')
