import sys,glob,numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
d,a,b=sys.argv[1],int(float(sys.argv[2])*60),int(float(sys.argv[3])*60)
def rd(n):
  try:return np.asarray(Image.open(f'{d}/{n:05d}.jpg').convert('L').resize((320,180))).astype(int)
  except Exception:return None
I=list(ThreadPoolExecutor(4).map(rd,range(a,b)))
D=np.array([np.abs(y-x).mean() if x is not None and y is not None else -1 for x,y in zip(I,I[1:])])
print('missing',(D<0).sum())
for k in range(1,len(D)-1):
  if D[k]>2.2 and D[k]>1.75*max(D[k-1],D[k+1]):print(f'JUMP {(a+k+1)/60:.3f} {D[k]:.1f} (next to it {max(D[k-1],D[k+1]):.1f})')
r=0
for k,v in enumerate(D):
  r=r+1 if 0<=v<.12 else 0
  if r==36:print(f'STILL until {(a+k)/60:.2f}')
