import math, os, random
from PIL import Image, ImageDraw, ImageFilter
os.makedirs('/tmp/mtl-flower', exist_ok=True)
W,H=768,432
random.seed(18)
grain=Image.effect_noise((W,H),12).convert('L')
def smooth(x):
    x=max(0,min(1,x)); return x*x*(3-2*x)
for f in range(180):
    t=f/179
    bloom=smooth(min(t/.72,(1-t)/.18))
    im=Image.new('L',(W,H),7)
    d=ImageDraw.Draw(im)
    cx,cy=W*.5,H*.48
    d.line([(cx-12,H),(cx+8,cy+65),(cx,cy)],fill=67,width=5)
    for ring,n in [(0,9),(1,7),(2,5)]:
        for i in range(n):
            a=2*math.pi*i/n+ring*.44+.08*math.sin(t*math.pi*2)
            b=smooth(bloom*1.2-ring*.08)
            length=(112-ring*25)*(.18+.82*b)
            width=(29-ring*5)*(.45+.55*b)
            pts=[]
            for k in range(81):
                u=2*math.pi*k/80
                x=length*(1-math.cos(u))/2
                y=width*math.sin(u)*(0.7+0.3*math.cos(u))
                pts.append((cx+x*math.cos(a)-y*math.sin(a),cy+x*math.sin(a)+y*math.cos(a)))
            d.polygon(pts,fill=85+ring*27+(i%3)*9)
            d.line(pts,fill=120+ring*22,width=1)
            d.line([(cx,cy),(cx+length*.8*math.cos(a),cy+length*.8*math.sin(a))],fill=65+ring*20,width=1)
    rad=5+8*bloom
    d.ellipse((cx-rad,cy-rad,cx+rad,cy+rad),fill=153)
    im=im.filter(ImageFilter.GaussianBlur(.65))
    im=Image.blend(im,grain,.075)
    im.save('/tmp/mtl-flower/%04d.png'%f)
