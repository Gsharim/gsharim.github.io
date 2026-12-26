import json,os
o={}
for p in 'abBcdef':
  f=f'/tmp/w/gv/st/rc-{p}.json'
  if os.path.exists(f):
    for k,v in json.load(open(f)).items(): o[k]=v
open('/tmp/w/gv/rc.js','w').write('const RCX='+json.dumps(o,ensure_ascii=False)+";const Rr=(st,re,i=0)=>{const l=(RCX[st]||[]).filter(r=>typeof re=='string'?r[0]==re:re.test(r[0])),r=i<0?l[l.length+i]:l[i];if(!r){console.log('no rect',st,String(re),i);return[600,300,200,100]}return r.slice(1)};")
