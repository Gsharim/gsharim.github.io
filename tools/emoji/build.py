#!/usr/bin/env python3
"""The font that draws, on an old device, the emoji it does not know: staging/m/emoji-new.woff2, and the list in staging/m/emoji.js that says what is in it.
   In an empty folder: npm i twemoji-colr-font unicode-emoji-json && pip install fonttools brotli
   Then: python3 -I tools/emoji/build.py <that folder>/node_modules
   Emoji of version 5 (2017) and newer are taken whole. All the older ones are in a second file, staging/m/emoji-old.woff2: only a device with a very old or a cut emoji font, or with none at all, ever loads it (OLD, and VS = those that need U+FE0F after them to be in colour). SEQ are the joined ones (a cook, a teacher...) that the ready content uses: a new one is added here."""
import json, os, re, sys
from fontTools import subset
from fontTools.ttLib import TTFont

NM, ROOT = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'staging')
SEQ = '🧑‍🍳 🧑‍🏫 😮‍💨 👩‍🏫 👩‍⚕️ 👨‍⚕️ 👨‍🏫 👱‍♀️ 👨‍👩‍👧‍👦 👨‍👩‍👧 👨‍👧 👩‍🦱 👨‍🍳 👨‍🚀 👩‍🚀 🇮🇱'.split()
data = json.load(open(os.path.join(NM, 'unicode-emoji-json/data-by-emoji.json')))
font = TTFont(os.path.join(NM, 'twemoji-colr-font/twemoji.woff2'))
have = font.getBestCmap()
one = sorted({ord(k[0]) for k, v in data.items() if len(k.replace('\ufe0f', '')) == 1 and float(v['emoji_version']) >= 5 and ord(k[0]) > 0x1f000} & set(have))

old, vs = set(), set()
for k, v in data.items():
    c = k.replace('\ufe0f', '')
    if len(c) == 1 and float(v['emoji_version']) < 5 and ord(c) > 0x2000 and ord(c) in have:
        (vs if '\ufe0f' in k else old).add(ord(c))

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

def save(name, unicodes, glyphs=()):
    f = TTFont(os.path.join(NM, 'twemoji-colr-font/twemoji.woff2'))
    o = subset.Options()
    o.flavor = 'woff2'
    o.layout_features = ['*']
    o.layout_closure = False
    o.notdef_outline = True
    s = subset.Subsetter(o)
    s.populate(unicodes=unicodes, glyphs=glyphs)
    s.subset(f)
    out = os.path.join(ROOT, 'm', name)
    subset.save_font(f, out, o)
    print(name, os.path.getsize(out) // 1024, 'KB')


def runs(l):
    r = []
    for c in sorted(l):
        if r and r[-1][1] == c - 1:
            r[-1][1] = c
        else:
            r.append([c, c])
    return ' '.join('%x' % a + ('-%x' % b if b > a else '') for a, b in r)


save('emoji-new.woff2', set(one) | {ord(c) for q in SEQ for c in q}, names)
save('emoji-old.woff2', old | vs | {0xfe0f})
js = os.path.join(ROOT, 'm/emoji.js')
t = open(js, encoding='utf8').read()
for k, v in (('ONE', runs(one)), ('SEQ', ' '.join(SEQ)), ('OLD', runs(old)), ('VS', runs(vs))):
    t = re.sub(r"\b%s = '[^']*'" % k, lambda m: "%s = '%s'" % (k, v), t)
open(js, 'w', encoding='utf8').write(t)
print(len(one), 'new,', len(old) + len(vs), 'old,', len(SEQ), 'joined')
