import json,subprocess,os,numpy as np,soundfile as sf
from scipy.signal import resample_poly
from rank import cut,probs,LB
OUT='/home/user/gsharim.github.io/staging/m/s/';SR=44100
S=dict(dog=(155312,1.5),cat=(110011,1.6),cow=(233129,1.8),rooster=(200334,2),sheep=(266689,2),duck=(233103,2.2),frog=(361117,1.5),bird=(184870,2.4),bee=(201613,2.2),horse=(347036,2.4),baby=(211528,2.6),laugh=(416703,2.6),clap=(138114,2.4),sneeze=(156844,1.4),snore=(376316,3),door=(347677,2.2),alarm=(219244,2.2),clock=(125968,2.6),knock=(114254,1.2),car=(125520,1.8),siren=(117121,3),train=(103025,3),vac=(249575,2.4),kettle=(265017,2.6),keys=(321476,2.2),drip=(166958,2.2),rain=(167828,3),thunder=(159684,3.2),sea=(222468,3.4),wind=(420323,2.8),drum=(102026,2.2),guitar=(151178,2.8),piano=(105406,2.8),flut=(324085,2.8),viol=(170592,2.8),tamb=(219262,2.2),mara=(148935,1.7),cym=(375499,2.6),harm=(116869,2.6),bell=(396420,2.2),acc=(333716,1.7))
def load(i):
    d,sr=sf.read(f'raw/{i}.wav');d=d.mean(1) if d.ndim>1 else d
    return resample_poly(d,SR,sr) if sr!=SR else d
def mixn(l,n):
    y=np.zeros(int(n*SR))
    for t,x in l:
        a=int(t*SR);x=x[:len(y)-a];y[a:a+len(x)]+=x/ (np.abs(x).max()+1e-9)
    return y
R={}
for n,(i,L) in S.items(): R[n]=cut(load(i),SR,L)
one=lambda i,L:cut(load(i),SR,L)
R['phone']=mixn([(0,one(155009,1.2)),(1.3,one(155009,1.2))],2.6)
t=lambda i:one(i,.5)
R['trum']=mixn([(0,t(374124)),(.24,t(374124)),(.48,t(374124)),(.72,one(374116,.8)),(1.15,t(374124)),(1.4,one(374116,1.2))],2.4)
C,D,E,F=[one(i,1.4) for i in (348911,348917,348919,348921)]
R['xylo']=mixn([(0,C),(.28,D),(.56,E),(.84,F),(1.12,E),(1.4,D),(1.68,C)],2.9)
tt=np.arange(int(2.4*SR))/SR
def tri(at):
    x=sum(a*np.sin(2*np.pi*f*tt)*np.exp(-tt*k) for f,a,k in ((2310,.5,1.6),(3870,.9,1.9),(5490,.7,2.4),(7420,.45,3),(9230,.3,3.8)));x[:60]*=np.linspace(0,1,60);return x
R['tri']=mixn([(0,tri(0)),(.7,tri(0))],2.4)
wood=lambda f,k:np.sin(2*np.pi*f*tt)*np.exp(-tt*k)+.3*np.sin(2*np.pi*f*3.9*tt)*np.exp(-tt*k*3)
snare=one(136651,.35)
R['fast']=mixn([(k*.18,snare) for k in range(13)],2.6);R['slow']=mixn([(k*.95,snare) for k in range(3)],2.4)
R['high']=mixn([(k*.45,wood(1568,7)) for k in range(4)],2.2);R['low']=mixn([(k*.45,wood(98,4)+.5*wood(196,4)) for k in range(4)],2.2)
for n,y in R.items():
    y=np.asarray(y,float);y=y-y.mean();y/=np.abs(y).max()+1e-9
    w=int(.4*SR);e=np.sqrt(np.convolve(y**2,np.ones(w)/w,'same')).max();g=min(.16/e,.89) 
    y=np.tanh(y*g*1.0) if g*1<=.89 else y*.89
    a,b=int(.006*SR),int(.22*SR);y[:a]*=np.linspace(0,1,a);y[-b:]*=np.linspace(1,0,b)**1.5
    sf.write('/tmp/snd/o.wav',y,SR)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','/tmp/snd/o.wav','-ac','1','-ar','44100','-b:a','64k',OUT+n+'.mp3'],check=True)
print(len(R),sum(os.path.getsize(OUT+f) for f in os.listdir(OUT))//1024,'KB')
for n in R:
    d,sr=sf.read(OUT+n+'.mp3');p=probs(d,sr);q=np.argsort(-p)[:3];print(n,round(len(d)/sr,1),'peak',round(np.abs(d).max(),2),[(LB[k][:22],round(float(p[k]),2)) for k in q])
meta={**json.load(open('dev_clips_info_FSD50K.json')),**json.load(open('eval_clips_info_FSD50K.json'))}
ids=dict((n,[i]) for n,(i,_) in S.items());ids.update(phone=[155009],trum=[374124,374116],xylo=[348911,348917,348919,348921],fast=[136651],slow=[136651])
json.dump({n:[{'freesound':i,'title':meta[str(i)]['title'],'by':meta[str(i)]['uploader'],'license':meta[str(i)]['license']} for i in l] for n,l in sorted(ids.items())},open('/home/user/gsharim.github.io/tools/sounds/sources.json','w'),ensure_ascii=False,indent=1)
