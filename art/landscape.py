"""Run from repository root with Python, NumPy and Pillow."""
import numpy as np
from PIL import Image
rng=np.random.default_rng(3301)
W,H=3000,1500
y,x=np.mgrid[0:1150,0:W].astype('f')
x/=W
y/=1150

def noise(u,v,n):
    grid=rng.normal(size=(512,512)).astype('f')
    a,b=u*n,v*n
    i,j=np.floor(a).astype('i'),np.floor(b).astype('i')
    a-=i
    b-=j
    a=a*a*(3-2*a)
    b=b*b*(3-2*b)
    def row(k):
        return grid[k%512,i%512]*(1-a)+grid[k%512,(i+1)%512]*a
    return row(j)*(1-b)+row(j+1)*b

def rock(u,v):
    return sum((.56**k)*noise(u,v,2**k) for k in range(8))

def print_plate(name,height,light):
    # Project each strip onto the paper, keeping only visible rock.
    horizon=np.full(W,H)
    paper=np.zeros((H,W),dtype='f')
    for row in reversed(range(len(height))):
        line=np.clip((height[row]*H).astype(int),0,H)
        for j in range(0,int(max(horizon-line))+1):
            cols=np.where(line+j<horizon)[0]
            val=light[row,cols]
            cut=.12 if row%5==0 else .68
            paper[line[cols]+j,cols]=np.clip((val-cut)*1.9+.26+rng.normal(0,.135,len(cols)),0,1)
        horizon=np.minimum(horizon,line)
    paper[np.arange(H)[:,None]==horizon]=.68
    im=Image.fromarray((paper*255).astype('uint8'))
    im.putalpha(Image.fromarray(((np.arange(H)[:,None]>=horizon)*255).astype('uint8')))
    im.save('public/'+name+'.webp',quality=94)

# Volcanic cone with radial gullies and an eroded ridge to the west.
r=np.hypot((x-.735)*1.5,(y-.25)*.85)
angle=np.arctan2(x-.735,y-.25)
gully=rock(angle*4,r*6)
peak=np.minimum(.59,.655*np.exp(-4*r))
west=np.exp(-((x-.17)**2*12+(y-.32)**2*8))
z=.72+y*.29-peak-.38*west
z+=.024*gully*np.clip(r*18-.37,0,1)*np.exp(-r*4)+.043*rock(x*7,y*4)*(.18+west)
dy,dx=np.gradient(z)
light=np.clip(.38+dx*66+dy*35+.14*gully,0,1)
print_plate('range',z,light)

# Foreground ledge with a level patch under the boots.
ridge=np.interp(x,[0,.3,.42,.49,.54,.59,.61,.65,.78,1],
                 [.79,.72,.59,.51,.47,.47,.505,.67,.85,.52]).astype('f')
stone=rock(x*12+y*2,y*6)
z=ridge+(y-.31)**2*.97+.041*stone*np.clip(abs(x-.574)*26+abs(y-.31)*3-.3,0,1)
dy,dx=np.gradient(z)
light=np.clip(.47-dx*55+dy*30+.15*stone,0,1)*np.clip(1.55-y*1.85,0,1)
print_plate('ledge',z,light)
