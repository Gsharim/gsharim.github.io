import json,sys,numpy as np,soundfile as sf,os
from ast_ import *
C=json.load(open('cand.json'))
E=dict(dog='Bark|Dog|Bow-wow',cat='Meow|Cat',cow='Moo|Cattle, bovinae',rooster='Crowing, cock-a-doodle-doo|Chicken, rooster',sheep='Sheep|Bleat|Goat',duck='Duck|Quack',frog='Frog|Croak',bird='Bird vocalization, bird call, bird song|Chirp, tweet',bee='Bee, wasp, etc.|Buzz',horse='Neigh, whinny|Horse',baby='Baby cry, infant cry',laugh='Laughter|Baby laughter|Giggle',clap='Clapping|Applause',sneeze='Sneeze',snore='Snoring',doorbell='Doorbell|Ding-dong',phone='Telephone bell ringing|Ringtone|Telephone',clock='Tick-tock|Tick|Clock',alarm='Alarm clock|Alarm',knock='Knock',horn='Vehicle horn, car horn, honking|Toot',siren='Ambulance (siren)|Siren|Police car (siren)',train='Train whistle|Train horn|Train',vacuum='Vacuum cleaner',kettle='Whistle|Steam whistle|Boiling',keys='Keys jangling',drip='Drip|Water tap, faucet|Raindrop',rain='Rain|Rain on surface',thunder='Thunder|Thunderstorm',sea='Waves, surf|Ocean',wind='Wind',drum='Drum|Snare drum|Bass drum|Percussion',guitar='Acoustic guitar|Guitar',piano='Piano',flute='Flute',trumpet='Trumpet',violin='Violin, fiddle',xylo='Marimba, xylophone|Glockenspiel',tamb='Tambourine',maracas='Maraca|Rattle (instrument)',triangle='Ding|Bell|Percussion',cymbal='Cymbal|Crash cymbal',harmonica='Harmonica',handbell='Bell|Jingle bell|Ding',accordion='Accordion')
ID={v:k for k,v in LB.items()}
for n in E:
    for l in E[n].split('|'):
        if l not in ID: print('nolabel',l)
LEN=dict(rain=3.2,sea=3.6,wind=3.2,thunder=3.4,vacuum=2.6,clock=2.6,train=3,siren=3.2,snore=3,baby=2.8,rooster=3,flute=3,violin=3,trumpet=2.8,harmonica=2.8,accordion=3,guitar=2.8,piano=2.8,bird=2.6,drum=2.4,kettle=2.6,phone=2.6,alarm=2.4,bee=2.4)
def cut(x,sr,L):
    if x.ndim>1:x=x.mean(1)
    w=int(sr*.02);e=np.sqrt(np.convolve(x**2,np.ones(w)/w,'same'));pk=e.max()
    if pk<1e-4:return None
    a=max(0,int(np.argmax(e>pk*.12))-int(sr*.03));y=x[a:a+int(L*sr)];e2=e[a:a+int(L*sr)]
    q=np.nonzero(e2>pk*.02)[0];y=y[:q[-1]+int(.05*sr)] if len(q) else y
    return y
if __name__=='__main__':
    A,Z=int(sys.argv[1]),int(sys.argv[2]);R={}
    for j,n in enumerate(E):
        if j%Z!=A:continue
        r=[]
        for x in C[n][:14]:
            try:
                d,sr=sf.read(f'raw/{x[2]}.wav');y=cut(d,sr,LEN.get(n,2.2))
                if y is None or len(y)<sr*.15: continue
                p=probs(y,sr);s=max(float(p[ID[l]]) for l in E[n].split('|'));t=int(np.argmax(p))
                r.append((round(s,2),round(len(y)/sr,1),x[2],x[4],LB[t],round(float(p[t]),2)))
            except Exception as e: print('ERR',n,x[2],e)
        r.sort(reverse=True);R[n]=r
        print('##',n);[print('  ',*z) for z in r[:4]]
        json.dump(R,open(f'rank{A}.json','w'))
