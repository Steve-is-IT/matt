import math, os, urllib.request, io, numpy as np
from PIL import Image, ImageFilter
Z=10; T=256*2**Z
def mx(lon): return (lon+180)/360*T
def my(lat): s=math.sin(math.radians(lat)); return (0.5-math.log((1+s)/(1-s))/(4*math.pi))*T
clon,clat=-84.0274,35.0887
W=1.6/360*T; H=W*9/16*1.44
x0,y0=mx(clon)-W/2, my(clat)-H/2
tx0,ty0,tx1,ty1=int(x0//256),int(y0//256),int((x0+W)//256),int((y0+H)//256)
mos=np.zeros(((ty1-ty0+1)*256,(tx1-tx0+1)*256),np.float32)
for ty in range(ty0,ty1+1):
  for tx in range(tx0,tx1+1):
    f=f'tiles/{Z}_{tx}_{ty}.png'
    if not os.path.exists(f): urllib.request.urlretrieve(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{tx}/{ty}.png',f)
    a=np.asarray(Image.open(f).convert('RGB')).astype(np.float32)
    mos[(ty-ty0)*256:(ty-ty0+1)*256,(tx-tx0)*256:(tx-tx0+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
ox,oy=x0-tx0*256,y0-ty0*256
crop=mos[int(oy):int(oy+H),int(ox):int(ox+W)]

im=Image.fromarray(np.ascontiguousarray(crop),'F').resize((640,518),Image.BOX)
g=np.asarray(im,np.float32); g.tofile('grid.f32')
print(crop.shape,g.min(),g.max(), x0,y0,W,H)
open('bbox.txt','w').write(f'{x0} {y0} {W} {H} {T}')
