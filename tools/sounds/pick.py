import json,csv,re,urllib.request,os,concurrent.futures as F
I={}
for s in('dev','eval'):
    lab={r['fname']:r['labels'].split(',') for r in csv.DictReader(open(s+'.csv'))}
    for k,v in json.load(open(s+'_clips_info_FSD50K.json')).items():
        if 'publicdomain/zero' in v['license'] and k in lab: I[k]=(s,lab[k],v['title'],' '.join(v['tags']).lower(),v['uploader'],len(v['description']))
W=dict(dog=('Bark',r'dog|bark'),cat=('Meow',r'meow|cat'),cow=('Livestock_and_farm_animals_and_working_animals|Animal',r'\bcow|moo\b'),rooster=('Chicken_and_rooster',r'rooster|cock'),sheep=('Livestock_and_farm_animals_and_working_animals|Animal',r'sheep|lamb|bleat|goat'),duck=('Fowl|Bird|Livestock_and_farm_animals_and_working_animals',r'duck|quack'),frog=('Frog',r'frog'),bird=('Chirp_and_tweet',r'bird|chirp'),bee=('Buzz|Insect',r'\bbee|bumble|fly'),horse=('Livestock_and_farm_animals_and_working_animals|Animal',r'horse|neigh|whinn'),
baby=('Crying_and_sobbing',r'baby|infant'),laugh=('Laughter|Giggle',r'child|kid|girl|baby|giggle|laugh'),clap=('Applause|Clapping',r'clap|applau'),sneeze=('Sneeze',r'sneez'),snore=('Respiratory_sounds|Breathing',r'snor'),
doorbell=('Doorbell',r'bell'),phone=('Telephone|Ringtone',r'phone|ring'),clock=('Tick-tock|Clock',r'tick|clock'),alarm=('Alarm',r'alarm clock|clock|beep'),knock=('Knock',r'knock'),horn=('Vehicle_horn_and_car_horn_and_honking',r'horn|honk|beep'),siren=('Siren',r'siren|ambul|police'),train=('Train',r'train|steam|whistle'),vacuum=('Domestic_sounds_and_home_sounds|Mechanical_fan',r'vacuum|hoover'),kettle=('Boiling|Domestic_sounds_and_home_sounds',r'kettle|whistl'),keys=('Keys_jangling',r'key'),drip=('Drip|Raindrop',r'drip|drop'),
rain=('Rain',r'rain'),thunder=('Thunder',r'thunder'),sea=('Waves_and_surf',r'wave|sea|ocean|beach'),wind=('Wind',r'wind'),
drum=('Drum|Snare_drum',r'drum|snare|tom|bongo|djembe'),guitar=('Acoustic_guitar',r'guitar'),piano=('Piano',r'piano'),flute=('Wind_instrument_and_woodwind_instrument',r'flute|recorder'),trumpet=('Trumpet',r'trumpet'),violin=('Bowed_string_instrument',r'violin'),xylo=('Marimba_and_xylophone|Glockenspiel',r'xylo|marimba|glock'),tamb=('Tambourine',r'tamb'),maracas=('Rattle_(instrument)',r'marac|shaker'),triangle=('Percussion|Bell|Chime',r'triangle'),cymbal=('Crash_cymbal|Cymbal',r'crash|cymbal'),harmonica=('Harmonica',r'harmonica'),handbell=('Bell',r'hand ?bell|small bell|school bell|\bbell'),accordion=('Accordion',r'accord'))
C={}
for n,(L,r) in W.items():
    L=L.split('|');R=re.compile(r,re.I);o=[]
    for k,(s,l,t,g,u,d) in I.items():
        if any(x in l for x in L) and (R.search(t) or (R.search(g) and n not in('duck','cow','horse'))): o.append((0 if R.search(t) else 1,len(l),k,s,t,u))
    o.sort();C[n]=o[:14]
json.dump(C,open('cand.json','w'))
print({n:len(v) for n,v in C.items()})
def get(x):
    f='raw/'+x[2]+'.wav'
    if not os.path.exists(f):
        try: urllib.request.urlretrieve(f'https://huggingface.co/datasets/Fhrozen/FSD50k/resolve/main/clips/{x[3]}/{x[2]}.wav',f)
        except Exception as e: return str(e)
os.makedirs('raw',exist_ok=True)
with F.ThreadPoolExecutor(8) as ex: r=[y for y in ex.map(get,[x for v in C.values() for x in v]) if y]
print(len(r),r[:3])
