#!/usr/bin/env python3
"""Our own drawing for an emoji that is wrong for us: the calendar of most devices says "July 17" in English (the owner, Jan 2 2027).
   It is a very small colour font with one picture, written into OWN in staging/m/emoji.js, and it is used on every device.
   pip install fonttools brotli, and then: python3 -I tools/emoji/own.py"""
import base64, io, os, re
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

JS = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'staging/m/emoji.js')
K = .5523


def box(pen, x, y, w, h, r, top=True, bottom=True):
    """a box with round corners. y is its bottom"""
    a, b = (r if top else 0), (r if bottom else 0)
    q = lambda c, p: pen.qCurveTo(c, p) if c != p else None
    pen.moveTo((x + b, y)); q((x, y), (x, y + b)) if b else None
    pen.lineTo((x, y + h - a)); q((x, y + h), (x + a, y + h)) if a else None
    pen.lineTo((x + w - a, y + h)); q((x + w, y + h), (x + w, y + h - a)) if a else None
    pen.lineTo((x + w, y + b)); q((x + w, y), (x + w - b, y)) if b else None
    pen.closePath()


# the picture, back to front: a page with a grey edge, a red top, two rings, the days, and one day marked. No words and no numbers
L = [('#a9b7cf', [(80, -130, 1040, 960, 150)]),
     ('#ffffff', [(125, -85, 950, 870, 110)]),
     ('#ff5a4f', [(125, 545, 950, 240, 110, True, False)]),
     ('#7f8cab', [(310, 690, 100, 230, 50), (790, 690, 100, 230, 50)]),
     ('#c3d3e6', [(x, y, 130, 130, 30) for y in (350, 160, -30) for x in (215, 428, 641, 854) if (x, y) not in ((641, 160), (854, -30))]),
     ('#1899d6', [(616, 135, 180, 180, 45)])]
glyphs, order = {}, ['.notdef', 'cal'] + ['l%d' % i for i in range(len(L))]
for n in ('.notdef', 'cal'):
    p = TTGlyphPen(None)
    box(p, 80, -130, 1040, 960, 150)
    glyphs[n] = p.glyph()
for i, (c, bx) in enumerate(L):
    p = TTGlyphPen(None)
    for b in bx:
        box(p, *b)
    glyphs['l%d' % i] = p.glyph()
f = FontBuilder(1000, isTTF=True)
f.setupGlyphOrder(order)
f.setupCharacterMap({0x1F4C5: 'cal'})
f.setupGlyf(glyphs)
for g in glyphs.values():
    g.recalcBounds(None)
f.setupHorizontalMetrics({g: (1200, glyphs[g].xMin) for g in order})
f.setupHorizontalHeader(ascent=950, descent=-250)
f.setupNameTable({'familyName': 'GsharimOwn', 'styleName': 'Regular'})
f.setupOS2(sTypoAscender=950, sTypoDescender=-250, usWinAscent=950, usWinDescent=250)
f.setupPost(keepGlyphNames=False)
f.setupCOLR({'cal': [('l%d' % i, i) for i in range(len(L))]})
f.setupCPAL([[tuple(int(c[k:k + 2], 16) / 255 for k in (1, 3, 5)) + (1,) for c, _ in L]])
f.font.flavor = 'woff2'
o = io.BytesIO()
f.save(o)
t = open(JS, encoding='utf8').read()
t, n = re.subn(r"OWN = '[^']*'", lambda m: "OWN = '" + base64.b64encode(o.getvalue()).decode() + "'", t)
assert n == 1
open(JS, 'w', encoding='utf8').write(t)
print(len(o.getvalue()), 'bytes')
