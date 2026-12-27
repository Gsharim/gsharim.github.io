import sys;from PIL import Image
o,d,c=sys.argv[1:4];c=int(c);N=[int(float(x)*60+.5) if '.' in x else int(x) for x in sys.argv[4:]];w=1920//c;h=w*9//16;im=Image.new('RGB',(c*(w+3),-(-len(N)//c)*(h+3)))
for i,n in enumerate(N):
  try:im.paste(Image.open(f'{d}/{n:05d}.jpg').resize((w,h)),(i%c*(w+3),i//c*(h+3)))
  except Exception:pass
im.save(o)
