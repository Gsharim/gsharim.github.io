#!/usr/bin/env python3
"""Old numbers that a teacher may have picked in the old live search and that were never drawn, but whose word we did draw.
Writes same-word.json: old number -> our drawing. Only when the first Hebrew word of the old number is exactly a word of ours.
Usage: python3 tools/symbols/same-word.py list.json     (the public list of numbers and Hebrew words, api.arasaac.org/v1/pictograms/all/he)
then:  node tools/symbols/build.js"""
import json, re, sys, os
here = os.path.dirname(os.path.abspath(__file__))
M = json.load(open(os.path.join(here, 'map.json'), encoding='utf-8'))
n = lambda t: re.sub(r'[\u0591-\u05c7?!.,"\'\u05f4\u05f3]', '', t).strip()
by = {}
for v in M.values():
    for i, w in enumerate(v['w']):
        c = by.setdefault(n(w), {}); c[v['d']] = c.get(v['d'], 0) + (3 if i == 0 else 1)
L = json.load(open(sys.argv[1], encoding='utf-8')); out = {}; skipped = set()
cat = {str(x['_id']): set(x.get('categories') or []) for x in L}
subj = {}   # the subjects of every number that shows a drawing: a word with two meanings (crab, cancer) must also share a subject
for k, v in M.items(): subj.setdefault(v['d'], set()).update(cat.get(k, ()))
for x in L:
    k = str(x['_id']); ws = [n(a['keyword']) for a in x.get('keywords', []) if a.get('keyword')]
    if k in M or not ws or not ws[0] or ws[0] not in by: continue
    c = {d: s for d, s in by[ws[0]].items() if cat[k] & subj[d]}
    if not c: skipped.add(ws[0]); continue
    out[k] = max(c, key=lambda d: (c[d], sum(d in by.get(w, {}) for w in ws)))
json.dump(out, open(os.path.join(here, 'same-word.json'), 'w'), separators=(',', ':'), sort_keys=True)
print(len(out), 'old numbers now show our drawing of the same word; left out, no common subject:', len(skipped), ' '.join(sorted(skipped)))
