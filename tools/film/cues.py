# phrase start times inside every narration file: the pauses are found in the sound and matched to the | marks by expected length
import subprocess,json,numpy as np,itertools
L=json.loads(subprocess.check_output(['node','-e','console.log(JSON.stringify(require("/tmp/w/fv/script.js").L))']))
o={}
for li,l in enumerate(['he','en','ru']):
  R=[]
  for i,s in enumerate(L):
    f=f"/tmp/w/fv/vo/{l}-{i}-{'Leda' if len(s)>4 and s[4] else 'Aoede'}.mp3"
    x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-']),'f4')
    n=160;e=np.sqrt((x[:len(x)//n*n].reshape(-1,n)**2).mean(1)+1e-12);e=np.convolve(e,np.ones(3)/3,'same');on=e>e.max()*.035
    a=on.argmax()/100;b=(len(on)-on[::-1].argmax())/100
    P=[p.strip() for p in s[1+li].split('|')];w=np.cumsum([len(p)+2 for p in P]);est=[a+(b-a)*v/w[-1] for v in w[:-1]]
    g=[];k=None
    for j in range(int(a*100),int(b*100)):
      if not on[j]: k=j if k is None else k
      elif k is not None: g.append((k/100,j/100));k=None
    best=[];
    if est:
      c=[z for z in g if z[1]-z[0]>=.03]; m=len(est); bs=-1e9
      c=sorted(sorted(c,key=lambda z:z[0]-z[1])[:12])
      for q in itertools.combinations(c,min(m,len(c))):
        sc=sum(min(z[1]-z[0],.4)*6-abs(z[1]-t)*1.6 for z,t in zip(q,est))
        if sc>bs: bs=sc;best=[z[1] for z in q]
      if len(best)<m: best=est
    R.append({'k':s[0],'a':round(a,2),'b':round(b,2),'p':[round(a,2)]+[round(z,2) for z in best]})
  o[l]=R
json.dump(o,open('/tmp/w/fv/cues.json','w'))
for r in zip(o['he'],o['en'],o['ru']): print(r[0]['k'],*[(z['b'],z['p']) for z in r])
