"""Two original printing plates. Run from the project root with numpy and Pillow."""
import numpy as np
from PIL import Image
rng=np.random.default_rng(713)
w,h=1440,960
y,x=np.mgrid[:h,:w]
def field(a,n):
    return np.interp(a, np.linspace(a.min(),a.max(),n), rng.normal(size=n))
def save(name,ink):
    Image.fromarray((255*np.clip(ink,0,1)).astype('uint8')).save('public/'+name+'.webp',quality=94)
# A mountain lake cut from horizontal lines with reflected highlights.
ground=np.zeros((h,w))
for i in range(5):
    u=x[0]
    ridge=536+43*i+65*np.sin(u/230+i*1.8)
    ridge=ridge+sum(field(u,n)*s for n,s in [(12,49),(46,14),(135,6),(600,2)])
    ridge=np.minimum(751,ridge)
    d=y-ridge
    grain=field(u,260)
    slope=np.gradient(ridge)
    phase=y+ridge*.12+5*np.sin(x*.025+y*.03)
    val=.37+.24*np.sin(x*.018+i)+.1*grain-.06*slope
    ink=np.sin(phase*1.16)+val*1.55+rng.normal(0,.19,x.shape)>1.1
    ground=np.where(d>=0,ink*(.65+.075*i)*np.clip(1-d/235,0,1),ground)
    ground[(d>=0)&(d<2)]=1
v=y[760:]-760
glint=np.exp(-((x[760:]-780)/(100+v))**2)
wave=np.sin(y[760:]*1.4+.3*np.sin(x[760:]*.045)+rng.normal(0,.2,v.shape))
ground[760:]=(wave+.55*glint+.2*np.sin(x[760:]*.03+y[760:])>1.25)*.95
save('basin',ground)
# Banded planet with a tilted, partially occluded ring.
u=x-760
v=y-360
r=np.hypot(u,v)
a=u*.96-v*.28
b=u*.28+v*.96
depth=np.sqrt(np.maximum(0,287**2-r*r))
latitude=b+.17*depth+5*np.sin(a*.019+b*.033)
clouds=sum(field(latitude,n)*s for n,s in [(56,.14),(170,.09),(520,.07)])
light=.42+depth*.0016-u*.001+clouds
planet=np.where(r<=287,np.clip(light,0,1)*(.72+.28*np.sin(latitude*1.18)),0)
ring=np.hypot(a,b*4.4)
bands=.56+.21*np.sin(ring*.8)+.18*np.sin(ring*.19)
mask=((ring>348)&(ring<526)|(ring>544)&(ring<595)|(ring>621)&(ring<625))&((r>287)|(b>0))
planet=np.where(mask,bands,planet)
for _ in range(580):
    i,j=rng.integers(5,h-5),rng.integers(5,w-5)
    if r[i,j]>310:
        k=rng.choice([1,1,1,2,4])
        planet[i-k:i+k,j-1:j+1]=planet[i-1:i+1,j-k:j+k]=.85
save('orbital',planet)
