# joins the recorded lines into one track per language and writes the times: python3 mix.py outdir voice
import subprocess as S,json,sys,re,os
out,V=sys.argv[1:3];N=15;os.makedirs(out,exist_ok=True)
SC=[0,0,1,1,2,3,3,4,4,5,6,7,8,9,9]
GAP={0:.9,6:1.9,7:1.1,14:.55} # silence before a line
R={}
LN=json.loads(S.run(['node','-e','console.log(JSON.stringify(require("./script").L))'],capture_output=True,text=True).stdout)
def marks(a,txt):
    # where each phrase of a line starts: the pause nearest to where its letters say it should be
    p=txt.split('|');n=sum(map(len,p));d=len(a)/48000;v=memoryview(a).cast('h');w=480;q=[max(abs(x) for x in v[i:i+w])<420 for i in range(0,len(v)-w,w)];S0=[];i=0
    while i<len(q):
        j=i
        while j<len(q) and q[j]:j+=1
        if j-i>=8:S0.append((j*.02,j-i))
        i=j+1
    L=[len(x)/n*d for x in p];E=[sum(L[:k+1]) for k in range(len(p)-1)];best=[9e9,None]
    def go(k,last,cost,got):
        if cost>=best[0]:return
        if k==len(E):
            if d-last>L[-1]*.55:best[:]=[cost,got]
            return
        for s,l in S0:
            if abs(s-E[k])<1.2 and s-last>L[k]*.55:go(k+1,s,cost+abs(s-E[k])-min(l*.02,.5)*.9,got+[(s,True)])
        rest=sum(L[k:]);e=last+(d-last)*L[k]/rest;go(k+1,e,cost+.3,got+[(e,False)])
    go(0,0,0,[]);o=best[1]
    return o
for l in('he','en','ru'):
    t=0;pcm=b'';T=[]
    for i in range(N):
        f=f'vo/{l}-{i}-{"Leda" if i==6 else V}.mp3'
        a=S.run(['ffmpeg','-v','error','-i',f,'-af','silenceremove=start_periods=1:start_threshold=-48dB,areverse,silenceremove=start_periods=1:start_threshold=-48dB,areverse,loudnorm=I=-17:TP=-2:LRA=9,aresample=24000','-ac','1','-f','s16le','-'],capture_output=True).stdout
        g=GAP.get(i,.75 if SC[i]!=SC[i-1] else .4)
        pcm+=b'\0\0'*int(g*24000);s=len(pcm)/48000;pcm+=a;K=marks(a,LN[i][{'he':1,'en':2,'ru':3}[l]]);T.append([round(s,3)]+[round(s+k,3) for k,_ in K]+[round(len(pcm)/48000,3)]);bad=[j for j,(k,b) in enumerate(K) if not b]
        if bad:print('guessed',l,i,bad)
    pcm+=b'\0\0'*int(2.4*24000)
    S.run(['ffmpeg','-v','error','-y','-f','s16le','-ar','24000','-ac','1','-i','-','-c:a','libmp3lame','-b:a','56k','-write_xing','1',f'{out}/{l}.mp3'],input=pcm)
    R[l]={'end':round(len(pcm)/48000,3),'t':T}
json.dump(R,open(f'{out}/times.json','w'),separators=(',',':'))
for l in R:print(l,R[l]['end'],os.path.getsize(f'{out}/{l}.mp3'),R[l]['t'])
