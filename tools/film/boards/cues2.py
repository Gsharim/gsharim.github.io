# the start of every phrase, from the words as they are heard (transcript with times) and then moved to the end of the nearest pause
import sys,json,subprocess,re,difflib,numpy as np
sys.path.insert(0,'/tmp/w/asr');sys.argv=['x'];import asr
l=__import__('os').environ['LG'];L=json.loads(subprocess.check_output(['node','-e','console.log(JSON.stringify(require("/tmp/w/gv/script.js").L))']))
n=lambda s:re.sub(r'[^\w]','',s.lower());NUM={'1':'one','2':'two','3':'three','4':'four','5':'five','6':'six'}
O=json.load(open('cues.json'))[l];out=[]
for i,s in enumerate(L):
  P=[p.strip() for p in s[1+['he','en','ru'].index(l)].split('|')];f=f"vo/{l}-{i}-{'Leda' if len(s)>4 and s[4] else 'Aoede'}.mp3"
  t,W=asr.run(f,l);h='';st=[]
  for w,a,b,_ in W:
    w=n(w);w=NUM.get(w,w) if l=='en' else w
    for _c in w:h+=_c;st.append(a)
  c='';pos=[]
  for p in P:pos.append(len(c));c+=n(p)
  m=difflib.SequenceMatcher(None,c,h,False).get_matching_blocks();res=[]
  for p in pos:
    b=min(m[:-1],key=lambda b:0 if b.a<=p<b.a+b.size else min(abs(b.a-p),abs(b.a+b.size-p)),default=None);q=min(len(st)-1,max(0,b.b+p-b.a)) if b else 0;res.append(st[q] if st else 0)
  x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-']),'f4');k=160;e=np.sqrt((x[:len(x)//k*k].reshape(-1,k)**2).mean(1)+1e-12);e=np.convolve(e,np.ones(3)/3,'same');on=e>e.max()*.035
  E=[j/100 for j in range(3,len(on)) if on[j] and not on[j-1] and not on[max(0,j-3)]];fin=[O[i]['a']]
  for r in res[1:]:
    z=min(E,key=lambda v:abs(v-r),default=r);fin.append(round(z if abs(z-r)<.3 else r,2))
  out.append({**O[i],'p':fin});print(l,s[0],O[i]['p'],fin,flush=True)
json.dump(out,open(f'cues-{l}.json','w'))
