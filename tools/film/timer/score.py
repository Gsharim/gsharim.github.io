# the music and the sounds of the film, made here from nothing (no rights to clear). python3 score.py he -> mix-he.wav, voice-he.wav, music-he.wav
import json,sys,subprocess,numpy as np,scipy.signal as ss,soundfile as sf,pyloudnorm as pn
R=48000;l=sys.argv[1];J=json.load(open('/tmp/w/gv/ev.json'))[l];S=J['tl']['S'];END=J['tl']['end'];N=int((END+1.2)*R);rng=np.random.default_rng(5)
sc={};[sc.__setitem__(s['k']+('2' if s['k'] in sc else ''),s) for s in S];EV=J['ev'];ev=lambda k:[e['t'] for e in EV if e['k']==k]
T=lambda d:np.arange(int(d*R))/R
bp=lambda x,a,b,o=2:ss.sosfilt(ss.butter(o,[a,b],'band',fs=R,output='sos'),x,axis=-1);lp=lambda x,f,o=2:ss.sosfilt(ss.butter(o,f,'low',fs=R,output='sos'),x,axis=-1);hp=lambda x,f,o=2:ss.sosfilt(ss.butter(o,f,'high',fs=R,output='sos'),x,axis=-1)
hz=lambda m:440*2**((m-69)/12)
def add(b,t,x,g=1,pan=0):
  i=int(t*R)
  if i<0:x=x[...,-i:];i=0
  n=min(x.shape[-1],b.shape[1]-i)
  if n<=0:return
  L,Q=np.cos((pan+1)*np.pi/4)*1.414,np.sin((pan+1)*np.pi/4)*1.414
  if x.ndim==1:b[0,i:i+n]+=x[:n]*g*L;b[1,i:i+n]+=x[:n]*g*Q
  else:b[:,i:i+n]+=x[:,:n]*g
adsr=lambda t,a,d,s,h,r:np.where(t<a,t/a,np.where(t<a+d,1-(1-s)*(t-a)/d,s))*np.clip((h+r-t)/r,0,1)
# ---- instruments
C={}
def memo(f):
  def g(*a):
    k=(f.__name__,)+a
    if k not in C:C[k]=f(*a)
    return C[k]
  return g
@memo
def mallet(m,v=1.):   # wooden, warm
  t=T(1.3);f=hz(m);return (np.sin(2*np.pi*f*t)*np.exp(-5.5*t)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-17*t)+.12*np.sin(2*np.pi*f*9.2*t)*np.exp(-42*t)+.03*rng.standard_normal(len(t))*np.exp(-260*t))*np.minimum(1,t/.0015)
@memo
def pluck(m,br=1.):    # bright synth pluck, the filter closes fast
  t=T(.9);f=hz(m);x=np.zeros((2,len(t)))
  for c,dt in enumerate((-.0028,.0031)):
    for h in range(1,26):
      if f*h>15000:break
      x[c]+=np.sin(2*np.pi*f*(1+dt)*h*t+h*c)/h*np.exp(-t*(3.6+h*2.1/br))
  return x*np.minimum(1,t/.002)*.8
@memo
def piano(m,d=3.2):
  t=T(d);f=hz(m);x=sum(np.sin(2*np.pi*f*h*np.sqrt(1+.0004*h*h)*t+h)*a*np.exp(-t*(1.0+.55*h)*(f/330)**.35) for h,a in zip(range(1,9),(1,.55,.3,.2,.11,.07,.04,.02)));return x*np.minimum(1,t/.004)*np.clip((d-t)/.3,0,1)
@memo
def pad(m,d,br=1.):
  t=T(d+.9);f=hz(m);x=np.zeros((2,len(t)));o=1+.0012*np.sin(2*np.pi*.23*t)
  for c in (0,1):
    for k,dt in enumerate((-.0045,.0004,.005)):
      ph=2*np.pi*np.cumsum(f*(1+dt*(1 if c else -1))*o)/R+k*2.1+c
      for h in range(1,13):
        if f*h>7000:break
        x[c]+=np.sin(ph*h)/h**(1.35/br)
  return x*np.minimum(1,t/.18)*np.clip((d+.9-t)/.9,0,1)*.33
@memo
def bass(m,d):
  t=T(d);f=hz(m);x=sum(np.sin(2*np.pi*f*h*t)/h*np.exp(-t*h*1.9) for h in range(1,14))*.55+np.sin(2*np.pi*f*t)*.6;return np.tanh(x*1.3)*np.minimum(1,t/.004)*np.clip((d-t)/.03,0,1)
@memo
def kick():
  t=T(.42);f=46+118*np.exp(-t*34);return np.tanh(1.7*np.sin(2*np.pi*np.cumsum(f)/R)*np.exp(-t*8.5))+.25*np.exp(-t*420)*rng.standard_normal(len(t))
@memo
def clap():
  t=T(.34);n=rng.standard_normal((2,len(t)));e=sum(np.where(t>=a,np.exp(-(t-a)*(190 if a<.02 else 17)),0) for a in (0,.009,.019,.027));return bp(n,850,6800)*e*.5
@memo
def hat(o=0):
  t=T(.3 if o else .07);return hp(rng.standard_normal((2,len(t))),7600,3)*np.exp(-t*(15 if o else 74))*.4
@memo
def shaker():
  t=T(.12);return bp(rng.standard_normal((2,len(t))),4800,11000)*np.sin(np.pi*np.clip(t/.11,0,1))**2*.25
@memo
def snap():
  t=T(.2);return bp(rng.standard_normal((2,len(t))),1500,4200)*np.exp(-t*48)*.8
@memo
def tom(m):
  t=T(.4);f=hz(m)*(1+.6*np.exp(-t*30));return np.sin(2*np.pi*np.cumsum(f)/R)*np.exp(-t*9)
bell=lambda m,d=2.2:(lambda t:sum(np.sin(2*np.pi*hz(m)*r*t)*a*np.exp(-t*q) for r,a,q in ((1,1,2.2),(2,.5,3.1),(2.99,.28,4.2),(4.2,.16,6.5),(5.4,.08,9)))*np.minimum(1,t/.002)*np.clip((d-t)/.2,0,1))(T(d))
def sweep(d,f0,f1,q=1.1,up=.6):
  t=T(d);n=rng.standard_normal((2,len(t)+4096));H=1024;W=np.hanning(H*2);o=np.zeros((2,len(t)+4096));fr=np.fft.rfftfreq(2*H,1/R)
  for i in range(0,len(t),H):
    k=i/len(t);fc=f0*(f1/f0)**(np.sin(np.pi*np.clip(k/(2*up),0,1)) if k<up*1.0 else np.cos((k-up)/(1-up)*np.pi/2)**.8);s=n[:,i:i+2*H]
    if s.shape[1]<2*H:break
    o[:,i:i+2*H]+=np.fft.irfft(np.fft.rfft(s*W,axis=1)*np.exp(-.5*(np.log2(np.maximum(fr,20)/fc)/q)**2),2*H,axis=1)
  e=np.where(t<d*up,(t/(d*up))**2.4,((d-t)/(d*(1-up)))**1.7);return o[:,:len(t)]*e*2
dry=np.zeros((2,N));wet=np.zeros((2,N));low=np.zeros((2,N));dr=np.zeros((2,N));duck=np.ones(N);BT=.5
def note(b,t,x,g,pan=0,w=.3):add(b,t,x,g,pan);add(wet,t,x,g*w,pan)
def K(t,g=1):
  add(dr,t,kick(),.62*g);i=int(t*R)
  if i<N:n=min(N-i,int(.34*R));duck[i:i+n]=np.minimum(duck[i:i+n],1-.62*g*np.exp(-np.arange(n)/R*9.5))
# G A Bm D, two seconds each. Always arrives, always wants to go on
CH=[(43,(59,62,67,74)),(45,(57,61,64,73)),(47,(59,62,66,74)),(38,(57,62,66,69))];MEL=[(74,None,78,None,81,None,78,79),(76,None,73,76,None,81,None,79),(78,None,74,None,78,81,None,83),(81,None,78,None,74,None,76,None)]
def groove(a,b,lv,c0=0,arp=False,mel=False,k4=True,clp=True,padg=1.,hats=True,basson=True,fill=True):
  n=int(round((b-a)/BT))
  for i in range(n):
    t=a+i*BT;r,ch=CH[(c0+i//4)%4];s=i%4;last=fill and i==n-1
    if k4 and not last:K(t,lv)
    if clp and s in(1,3):add(dr,t,clap(),.34*lv);add(wet,t,clap(),.08*lv)
    if hats:
      add(dr,t+BT/2,hat(1),.2*lv,.2)
      for q in(0,.25,.5,.75):add(dr,t+BT*q,shaker(),(.34 if q in(.25,.75) else .2)*lv,-.25)
    if basson:
      for q,d,o in((0,.2,0),(.5,.2,12 if s==3 else 0),(.75,.11,0))if s%2 else((0,.3,0),(.5,.2,0)):add(low,t+BT*q,bass(r-(12 if r>42 else 0)+o,d),.34*lv)
    if s==0:
      for m in ch:
        x=pad(m,min(2.,b-t));add(dry,t,x,.05*padg);add(wet,t,x,.035*padg)
    st=[0,.75]if s%2==0 else[.5]                                          # the chord jumps between the beats
    for q in st:
      for j,m in enumerate(ch[:3]):note(dry,t+BT*q,pluck(m+12,1.5*lv),.047*lv,(-.35,.0,.35)[j],.35)
    if arp:
      for q in range(4):m=ch[(i*4+q)%4]+(24 if (i+q)%3==0 else 12);note(dry,t+BT*q/4,mallet(m),.05*lv,.5*np.sin(i*1.3+q),.5)
    if mel:
      for q in(0,1):
        m=MEL[(c0+i//4)%4][s*2+q]
        if m:note(dry,t+BT*q/2,mallet(m),.115,.12,.5);note(dry,t+BT*q/2,mallet(m+12),.035,-.2,.6)
    if last:
      for q in range(4):add(dr,t+BT*q/4,tom(55-q*3),.3*lv,-.4+q*.27);add(dr,t+BT*q/4,snap(),.22*lv)
at=lambda k:sc[k]['t']
def big(t,ch,g=1):
  K(t,1.2*g);add(low,t,bass(ch[0],2.4),.42*g);x=sweep(1.7,9000,2500,1.8,.02);add(dr,t,x,.2*g);add(wet,t,x,.14*g)
  for m in ch[1:]:
    y=pad(m,2.6,1.15);add(dry,t,y,.085*g);add(wet,t,y,.07*g);note(dry,t,piano(m,3.),.075*g,0,.6);note(dry,t,pluck(m+12,2.2),.075*g,0,.6)
def wood(a,b,g=1.,kk=0):      # light, wooden, curious
  for i in range(int(round((b-a)/BT))):
    t=a+i*BT;r,ch=CH[(3,0,2,1)[(i//4)%4]];w=[0,2,1,3][i%4]
    if t>=.4:
      note(dry,t,mallet(ch[w]+12),.2*g,-.2,.5);note(dry,t+.25,mallet(ch[(w+1)%4]+12),.12*g,.25,.5);add(dr,t+.25,snap(),.17*g);add(dr,t,shaker(),.45*g);add(dr,t+.25,shaker(),.4*g)
      if i%2==0:add(low,t,bass(r-(12 if r>42 else 0),.24),.36*g)
      if kk:K(t,.5*g)
    if i%4==0:
      for m in ch:x=pad(m,2.);add(dry,t,x,.042*g);add(wet,t,x,.042*g)
# 1 the girl, light and wooden
wood(0,at('page'))
# 2 the page, and the three ways: an easy walk that gets one more voice each time
groove(at('page'),at('w1'),.72,0,arp=True,clp=False)
groove(at('w1'),at('w2'),.76,0,arp=True,clp=False);groove(at('w2'),at('w3'),.8,2,mel=True,clp=False);groove(at('w3'),at('fit'),.84,1,arp=True,mel=True)
# 3 a time for every child: open and warm
big(at('fit'),(38,50,57,62,66,69),.55);groove(at('fit')+.5,at('opts'),.8,3,mel=True,clp=False)
groove(at('opts'),at('start'),.74,0,arp=True,clp=False)
groove(at('start'),at('see'),.86,2,mel=True)
# 4 she works, the clock runs
wood(at('see'),at('pause'),.9)
groove(at('pause'),at('more'),.78,0,arp=True,clp=False);groove(at('more'),at('endd'),.82,2,mel=True);groove(at('endd'),at('away'),.8,0,arp=True)
groove(at('away'),at('last'),.84,1,mel=True,arp=True)
# 5 the last ten seconds: the music holds its breath, only the clock
a=at('last');rg=ev('ring')[-1];n=int((rg-a)/BT)
for i in range(n):
  k=i/n;t=a+i*BT
  if i%2==0:K(t,.42+.3*k);add(low,t,bass(33 if i<n*.6 else 38,.5),.26+.12*k)
  note(dry,t+BT/2,mallet((57,64,69,64)[i%4]+12),.05+.05*k,.3*(-1)**i,.6)
for j,m in enumerate((57,61,64,69)):x=pad(m,rg-a-.5,.8);add(dry,a+j*.02,x,.05);add(wet,a,x,.05)
add(dry,rg-1.3,sweep(1.32,300,7000,1.,.97),.11)
# 6 it rings, she did it
big(rg+.05,(43,55,59,62,67,71),.8);groove(at('ring')+.5,at('stop'),.86,3,mel=True,fill=False)
groove(at('stop'),at('use'),.76,0,arp=True,clp=False)
groove(at('use'),at('end'),.86,2,mel=True,arp=True)
# 7 the end
big(at('end'),(43,55,59,62,67,71),.7);f=sc['end']['c'][3];f=at('end')+np.ceil((f-at('end'))/BT)*BT
groove(at('end')+.5,f,.8,0,arp=True,fill=False);big(f,(38,50,57,62,66,69,74),1.)
for i,m in enumerate((74,78,81,86,90)):note(dry,f+.1+i*.1,bell(m,2.6),.045,-.5+i*.25,1)
# ---- the room
t=T(2.4);ir=rng.standard_normal((2,len(t)))*np.exp(-2.9*t)*np.minimum(1,t/.014);ir=bp(ir,180,6500);ir/=np.sqrt((ir**2).sum(1,keepdims=True))
rev=ss.fftconvolve(wet,ir,axes=1)[:,:N]
music=(dry*duck*1.25+rev*(.45+.55*duck)*.9+low*duck*.55+(dr-lp(dr,140)*.42))
music=hp(music,30);music=music+hp(music,2200,1)*.75;music=np.tanh(music*1.15)/1.15
# ---- sounds, each one on its own picture
fx=np.zeros((2,N));fw=np.zeros((2,N))
def F(t,x,g,pan=0,w=.25):add(fx,t,x,g,pan);add(fw,t,x,g*w,pan)
pp=lambda f,d=.13:(lambda t:np.sin(2*np.pi*np.cumsum(f*(1+.9*(1-np.exp(-t*30))))/R)*np.exp(-t*26)*np.minimum(1,t/.002))(T(d))
nz=lambda d,a,b,q:(lambda t:bp(rng.standard_normal(len(t)),a,b)*np.exp(-t*q)*np.minimum(1,t/.001))(T(d))
def mx(a,b):
  o=np.zeros(max(len(a),len(b)));o[:len(a)]+=a;o[:len(b)]+=b;return o
P5=[523,587,659,784,880,988]
for i,x in enumerate(ev('pop')):F(x-.02,pp(P5[i%6]),.12,.5*np.sin(i*2.1))
for i,x in enumerate(ev('tap')):F(x-.004,nz(.05,1400,5200,95)*1.4+pp(330,.05)*.6,.2)
for i,x in enumerate(ev('whoosh')):F(x-.34,sweep(.72,260,2600+600*(i%3),1.,.5),.12)
for x in ev('flood'):F(x-.5,sweep(1.0,180,4200,1.2,.52),.2);F(x,kick(),.22)
for i,x in enumerate(ev('settle')):F(x,mallet(81),.1);F(x+.09,mallet(86),.1)
for i,x in enumerate(ev('card')):F(x,nz(.09,500,2600,60),.3,-.4)
for i,x in enumerate(ev('snip')):
  F(x,nz(.05,3500,9500,70),.3,.1);F(x+.075,nz(.04,2600,8000,110),.32,.1)
for x in ev('page'):F(x,sweep(.42,1500,6500,.9,.45),.14)
for i,x in enumerate(ev('block')):F(x,mx(nz(.05,500,2200,75)*.8,tom(62+[0,2,4,9][i%4])[:int(.12*R)]*.7),.3,-.3+.2*i)
for i,x in enumerate(ev('tick')):F(x,nz(.035,(2300,1700)[i%2],6000,150),.3,.1)
for x in ev('good'):
  for j,m in enumerate((79,83,86)):F(x+j*.07,bell(m,1.),.06)
for x in ev('burst'):F(x-.25,sweep(.7,300,7000,1.3,.4),.2)
for x in ev('type'):F(x,nz(.03,1800,5200,150),.16,.1)
def trill(x,d,g):      # the site's clock: two small bells, one after the other
  k=0
  while k*.075<d:F(x+k*.075,bell(88+(k%2)*3,.5),g*min(1,.6+k*.08)*min(1,(d-k*.075)/.25+.3),.25*(-1)**k,.3);k+=1
for i,x in enumerate(ev('scrib')):F(x,bp(rng.standard_normal(int(.3*R)),1800,5200)*np.sin(np.pi*np.linspace(0,1,int(.3*R)))**1.5*(.6+.4*np.sin(np.linspace(0,60,int(.3*R)))),.045,-.35)
for x in ev('ring'):trill(x,1.15,.06)
for x in ev('ring1'):trill(x,.6,.05)
z=ev('ringx')
if z:trill(z[0],z[1]-z[0],.045)
for i,x in enumerate(ev('tock')):F(x,nz(.04,1800,5000,110),.34,.1);F(x,mallet(81+2*i),.12)
for x in ev('drop'):F(x,tom(48)[:int(.2*R)],.35,.2)
for i,x in enumerate(ev('step')):F(x,mallet(76+[0,2,4,7,9][i%5]),.09);F(x+.08,mallet(83+[0,2,4,7,9][i%5]),.07)
for x in ev('spark'):
  for j,m in enumerate((86,90,93,98)):F(x+j*.07,bell(m,1.2),.035,-.4+j*.25,.6)
fx=fx+ss.fftconvolve(fw,ir,axes=1)[:,:N]*.8
# ---- the narrator
rate=1;v=np.zeros(N)
for s in S:
  who='Leda' if s['who'] else 'Aoede';x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f"/tmp/w/gv/vo/{l}-{s['i']}-{who}.mp3",'-af',f'atempo={rate}','-ac','1','-ar',str(R),'-f','f32le','-']),'f4').astype(float)
  m=pn.Meter(R,block_size=.2);g=10**((-17.5-m.integrated_loudness(np.pad(x,(0,max(0,R-len(x))))))/20);x=hp(x,75)*g;i=int(s['off']*R);j=max(0,-i);i=max(0,i);n=min(len(x)-j,N-i);v[i:i+n]+=x[j:j+n]
M=pn.Meter(R);H=ss.butter(4,350,'high',fs=R,output='sos');ph=lambda y:M.integrated_loudness(ss.sosfilt(H,y,axis=-1).T)
VO=np.stack([v,v])
# the music sits under the voice, and comes forward where nobody talks
e=np.sqrt(ss.fftconvolve(v**2,np.hanning(int(.09*R))/int(.045*R),'same').clip(0));q=np.clip((20*np.log10(e+1e-6)+42)/12,0,1);dn=1200;q=q[::dn];A=np.zeros(len(q));z=0
for i,c in enumerate(q):
  c=max(c,q[min(len(q)-1,i+3)]);z+=(c-z)*(1-np.exp(-dn/R/(.07 if c>z else .32)));A[i]=z
A=np.interp(np.arange(N),np.arange(len(q))*dn,A)
music*=10**((ph(VO)-7.5-ph(music))/20);music*=10**(-9.5*A/20);mid=bp(music,900,4200);music-=mid*(1-10**(-3.5*A/20))
fx*=10**(-3*A/20)*.62
mix=VO+music+fx
fade=np.clip((N/R-np.arange(N)/R)/.9,0,1);mix*=fade
mix*=10**((-16-M.integrated_loudness(mix.T))/20)
pk=np.abs(mix).max(0);from scipy.ndimage import maximum_filter1d,uniform_filter1d
g=np.minimum(1,.84/np.maximum(maximum_filter1d(pk,int(.006*R)),1e-9));g=uniform_filter1d(g,int(.006*R));print(l,'limiter at most %.1f dB'%(20*np.log10(g.min())),'loudness %.1f'%M.integrated_loudness((mix*g).T),'music under the voice on a phone: %.1f LU'%(ph(VO)-ph(music)),'peak',round(float(np.abs(mix*g).max()),3))
mix*=g;sf.write(f'/tmp/w/gv/mix-{l}.wav',mix[:,:int(END*R)].T,R,subtype='PCM_16');sf.write(f'/tmp/w/gv/music-{l}.wav',(music+fx)[:,:int(END*R)].T*.9,R,subtype='PCM_16')
np.save(f'/tmp/w/gv/env-{l}.npy',np.stack([np.sqrt((x[:,:N//4800*4800].mean(0).reshape(-1,4800)**2).mean(1)) for x in (VO,music,fx)]))

f,Pp=ss.welch(music.mean(0),R,nperseg=8192);B=[(20,120),(120,350),(350,1000),(1000,3000),(3000,8000),(8000,16000)];tot=Pp.sum();print('music by band dB',[round(10*np.log10(Pp[(f>=a)&(f<b)].sum()/tot),1) for a,b in B])
