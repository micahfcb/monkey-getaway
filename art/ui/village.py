"""Photograph the village quilt and the toys on top. Run from project root with Blender Python."""
from pathlib import Path
import math
import sys

from adventure import B, C, L, J, S, Hoop, CREAM, PINK, GOLD, MINT, DARK, RED, rays
from cloth import Piece, start
from toy import toy_posed
from rush import SITS

OUT = Path('src/village/art')
SIDES = (-1, 1)
LEAF, GREEN, TEAL, WOOD, PURPLE = '#95c634', '#428438', '#169682', '#934b26', '#9053c0'

class Quilt(Hoop):
    def __init__(self, field=False):
        self.z = 0
        self.field = field

    def add(self, shape, color, kind='felt', puff=.089, thread=None, seam=.06, **opts):
        self.z += .061
        frame = (-3.93,-2.61,3.93,2.61) if self.field else (-1.13,-1.13,1.13,1.13)
        return Piece(shape, frame, kind, color, z=self.z, puff=puff, seam=seam if thread else 0,
                     thread=thread, step=.109, thick=.017, pucker=.7, edge=.052,
                     res=360 if self.field else 169, seed=round(self.z*100), **opts)

def panorama():
    q = Quilt(True)
    a = q.add
    a(B(0,0,7.4,4.6), '#79cddd', 'linen')
    for x,y,k in [(-2,1.58,1.99),(-.7,1.82,1.13),(2.23,1.76,1.63),(1.38,1.4,1.09)]:
        q.cloud(x,y,k)
    q.sun(.98,1.69,.188)
    q.hill(-1.88,.55,1.79,.88,'#77b7a4',CREAM)
    q.hill(1.89,.47,2.1,.81,'#65b5a5',CREAM)
    q.hill(-.21,.28,1.33,.94,'#97c784','#cbebb8')
    q.lighthouse(-1.797,.76,.86)
    for x,k in [(-2.4,1.31),(-2.76,1.67),(2.42,1.42),(2.03,.93),(.6,.71)]:
        q.tree(x,.67,k,'#3a9062')
    a(B(0,.01,7.32,1.62), '#43b5ca', 'satin', thread='#c5fffc')
    a(J(*(L([(x,y),(x+.2,y+.01)],.039) for x,y in [(-1.7,.73),(-1.94,.67),(-.41,.7),(.13,.71),(1.84,.74),(1.7,.67)])),CREAM)
    a(J(C(-1.2,-.84,2.48,1.5),C(1.5,-.97,1.97,1.62),B(0,-1.4,6,1.6),soft=.15), '#9fcc46', 'plush', thread='#e5f877')
    a(L([(-3.59,-.76,.38),(-2,-.46,.34),(-.13,-.59,.41),(1.38,-.52,.36),(3.64,-.64,.35)]),
      '#edbd73', 'linen', thread='#ffe7a4', puff=.058)
    for d in SIDES:
        x=d*3.16
        a(L([(x,-.56,.225),(x-d*.1,.75,.16),(x,1.51,.157)]),WOOD,'wood')
        a(J(C(x,1.64,.66,.55),C(x-d*.44,1.26,.38,.37),C(x+d*.12,1.28,.5),soft=.077),'#368758',thread='#7cc963')
        a(J(C(x,1.74,.67,.56),C(x-d*.4,1.48,.36,.35),soft=.086),'#6dad38',thread='#b5d450')
        for j in range(3):
            q.hill(d*(3.18-.31*j),-1.34-.12*j,.67,.66,'#508b41' if j!=1 else '#6cab34','#acd13d')
    for d in SIDES:
        x=d*2.93
        for y in [-.16,-1.04]:
            a(J(*(S.place(C(0,0,.125,.39), x+.195*j,y,turn=-j*.65) for j in [-1,0,1])),TEAL,thread='#a2d462')
            a(rays(5,x,y,.129,.099),PINK if d>0 else CREAM)
            a(C(x,y,.108),GOLD)
    for color,flowers in [(CREAM,[(-2.32,-.11),(-1.38,.31),(-.12,.32),(.92,-.09),(2.32,.02),(-1.74,-1.07),(1.72,-1.19)]),
                          ('#ff765a',[(-1.04,-.12),(-.01,-.09),(1.71,.19),(-2.36,.26),(2.4,-1.01),(-2.3,-1.18)])]:
        a(J(*(rays(5,x,y,.053,.044) for x,y in flowers)),color,puff=.029)
        a(J(*(C(x,y,.042) for x,y in flowers)),GOLD,puff=.033)

def house(a):
    a(J(C(0,.54,.58,.48),C(-.51,.27,.42),C(.41,.32,.51),soft=.076),GREEN,thread=LEAF)
    a(J(C(-.24,.63,.37),C(.27,.62,.42),soft=.043),LEAF,thread='#e8f984')
    a(J(L([(-.24,-.9,.22),(-.09,-.34,.18),(-.38,.15,.16)]),
        L([(-.11,-.49,.14),(.45,.22,.098)]),soft=.08),WOOD,'wood')
    a(B(0,.04,1.05,.81,.123),'#f7ae50','linen',thread=CREAM)
    a(S.polygon([(-.66,.25),(0,.78),(.66,.25)],.081),RED,thread=CREAM)
    a(C(0,.412,.086),GOLD)
    a(B(-.17,-.087,.32,.49,.146),WOOD,thread='#f6b35e')
    a(B(.248,-.072,.273,.273,.069),'#60cbe3',thread=CREAM)
    a(B(0,-.334,1.46,.141,.059),'#a66735','wood')
    a(J(*(L([(.20+d*.13,-.38),(.38+d*.13,-.97)],.066) for d in SIDES)),CREAM)
    a(J(*(L([(.086+i*.05,-.46-i*.16),(.38+i*.05,-.46-i*.16)],.076) for i in range(4))),GOLD)

def slide(a):
    a(B(-.45,.69,.065,.556,.03),WOOD)
    a(S.polygon([(-.434,.95),(-.06,.853),(-.434,.706)],.035),GOLD)
    a(J(*(B(x,-.367,.13,1.23,.06) for x in [-.72,-.225])),TEAL)
    a(J(*(B(-.47,-.7+j*.307,.565,.102,.05) for j in range(3))),GOLD)
    a(B(-.45,.32,.878,.419,.072),'#0699b0',thread=CREAM)
    a(S.polygon([(-.935,.395),(-.46,.75),(.02,.395)],.068),RED,thread=CREAM)
    slide = [(-.23,.02),(.09,-.06),(.4,-.59),(.853,-.694)]
    a(L(slide,.424),'#f86242',thread='#ff9664')
    a(L([(x,y+.074) for x,y in slide],.196),GOLD)

def pool(a):
    a(L([(-.73,-.29),(-.44,.51)],.066),WOOD)
    a(J(C(-.416,.501,.606,.336),B(-.426,.48,1.1,.20,.08)),PINK,thread=CREAM)
    a(C(-.42,.50,.168,.372),CREAM)
    a(B(0,-.45,1.95,.871,.40),'#3c7ac1','satin',thread='#bff6ff')
    a(C(0,-.328,1,.495),CREAM,thread=GOLD)
    a(C(0,-.318,.828,.358),'#38bde1','satin')
    a(C(.37,.046,.321),RED,thread=CREAM)
    a(S.place(C(0,0,.121,.316),.37,.046,turn=-.541),GOLD)
    a(J(L([(-.523,-.235),(-.31,-.24)],.049),L([(.08,-.397),(.324,-.412)],.047)),CREAM)

def garden(a):
    for x,y,c in [(-.524,.07,PINK),(.38,.396,'#fcac2b')]:
        a(L([(x*.5,-.72),(x,y)],.092),GREEN)
        a(rays(6,x,y,.281,.186),c,thread=CREAM)
        a(C(x,y,.21),WOOD if y>.3 else GOLD)
    a(J(*(S.place(C(0,0,.38,.18),-.05+d*.25,-.52,turn=d*.508) for d in SIDES)),LEAF,thread=GREEN)
    a(B(0,-.751,1.232,.438,.158),'#db5f38','linen',thread=CREAM)

def star(x=0,y=0,r=.9):
    return S.polygon([(x+math.sin(i*math.pi/5)*r*(.537 if i%2 else 1),
                       y+math.cos(i*math.pi/5)*r*(.537 if i%2 else 1)) for i in range(10)],r*.086)

def lights(a):
    a(J(*(B(d*.862,-.054,.112,1.78,.05) for d in SIDES)),WOOD,'wood')
    a(L([(-.873,.624),(0,.36),(.873,.624)],.071),CREAM)
    for i in [-1,0,1]:
        x=i*.58
        a(B(x,.298,.069,.58,.03),CREAM)
        a(star(x,.703,.254) if i else star(0,-.25,.525),GOLD,thread=CREAM)
        if i: a(C(x,-.146,.216,.289),PINK,'satin',thread=CREAM)

def pet(a,kind):
    color = {'pup':'#cf843d','kitten':'#8999b2','bunny':'#fff1dd'}[kind]
    for d in SIDES:
        if kind=='pup':
            a(S.place(C(0,0,.302,.475),d*.619,.16,turn=d*.42),WOOD,'plush')
        if kind=='kitten':
            a(S.polygon([(d*.573,.799),(d*.65,.185),(d*.04,.28)],.10),color,'plush',thread=CREAM)
            a(C(d*.469,.51,.115),PINK)
        if kind=='bunny':
            a(S.place(C(0,0,.22,.542),d*.325,.47,turn=-d*.32),color,'plush')
            a(S.place(C(0,0,.102,.459),d*.325,.47,turn=-d*.32),PINK)
        a(C(d*.39,-.735,.237,.183),color,'plush')
    a(B(0,-.03,1.49,1.291,.602),color,'plush',puff=.19,thread='#c9906c')
    a(C(0,-.30,.399,.247),CREAM)
    for d in SIDES:
        a(C(d*.327,.014,.099,.138),DARK,'bead')
        a(C(.041+d*.327,.083,.037),CREAM)
    a(L([(-.128,-.307),(0,-.374),(.132,-.307)],.039),DARK)
    a(C(0,-.218,.117,.089),PINK if kind=='bunny' else DARK,'bead')

def crown(a):
    a(S.polygon([(-.58,-.438),(-.799,.235),(-.337,.05),(0,.536),(.337,.05),(.799,.235),(.58,-.438)],.088),GOLD,'satin',thread=CREAM)
    a(B(0,-.472,1.537,.221,.11),RED)
    a(C(0,-.094,.187),TEAL,'bead')

def cap(a):
    a(B(0,.013,1.26,.961,.404),PURPLE,'plush',thread=CREAM)
    a(C(-.059,.51,.199),GOLD,'plush')
    a(B(0,-.286,1.717,.355,.153),'#bc77d6',thread=CREAM)
    a(star(.38,-.12,.249),GOLD)

def bow(a):
    a(J(*(S.place(B(0,0,.899,1.012,.213),d*.519,0,turn=-.361*d) for d in SIDES)),PINK,'satin',thread=CREAM)
    a(C(0,0,.309),RED,'satin')
    a(C(0,0,.171),CREAM)

def scrub(a):
    a(J(C(-.4,-.48,.443,.341),C(.289,-.379,.541),soft=.087),GREEN,thread='#a4c539')
    a(J(C(-.54,-.612,.322,.312),C(-.125,-.452,.404),C(.43,-.614,.488,.352),soft=.06),LEAF,thread='#e9eda1')
    for d in SIDES:
        a(S.place(C(0,0,.336,.18),-.46+d*.224,-.611,turn=d*.571),TEAL,thread='#9ccb42')
    a(rays(5,-.42,-.416,.134,.147),CREAM)
    a(C(-.42,-.416,.12),GOLD)
    a(rays(5,.43,-.52,.141,.126),PINK)
    a(C(.43,-.52,.106),GOLD)

ITEMS = dict(scrub=scrub,house=house,slide=slide,pool=pool,garden=garden,lights=lights,
             crown=crown,bow=bow,cap=cap,
             pup=lambda a: pet(a,'pup'),kitten=lambda a: pet(a,'kitten'),bunny=lambda a: pet(a,'bunny'))

def costume(a,k):
    c = [PINK, RED, PURPLE][k]
    hem = [CREAM, GOLD, MINT][k]
    a(S.polygon([(-.34,.693),(.34,.693),(.503,.157),(.75,-.55),(.24,-.716),
                 (-.24,-.716),(-.75,-.55),(-.503,.157)],.138),c,'satin',thread=hem)
    if not k:
        a(J(*(C(j*.289,-.47+.025*j*j,.242,.294) for j in range(-2,3))),CREAM)
        a(J(*(C(j*.244,-.28+.032*j*j,.215,.258) for j in range(-2,3))),PINK)
    a(L([(-.371,.49),(0,.294),(.371,.49)],.215),hem)
    a(star(0,.12,.299),GOLD)
    if k==1:
        a(C(0,.126,.139),TEAL,'bead')

MONKEYS = ['yaya','tiny','long','heavy','bouncy']

def friend(i):
    pose = {**SITS, 'head': (0,0,[4,-4,0,2,-1][i]), 'armL': (0,0,[25,53,43,32,45][i]), 'armR': (0,0,[-36,-22,-43,-32,-45][i])}
    toy_posed(MONKEYS[i], (0,-.29), [1.95,2.21,1.67,1.59,1.89][i], pose, z=.51)

def render(name, draw, width=272, height=272, view=2.23):
    if len(sys.argv)>1 and name not in sys.argv[1:]: return
    scene = start(width,height,view,samples=15)
    scene.render.image_settings.file_format = 'WEBP'
    scene.render.image_settings.quality = 86
    scene.render.filepath = str((OUT / (name+'.webp')).absolute())
    draw()
    import bpy
    bpy.ops.render.render(write_still=True)
    print('Saved', name, flush=True)

if __name__ == '__main__':
    OUT.mkdir(parents=True,exist_ok=True)
    for i,name in enumerate(MONKEYS):
        render(name,lambda: friend(i))
    render('valley', panorama, 1496, 880, 6.8)
    for name,draw in ITEMS.items():
        render(name,lambda: draw(Quilt().add))
    for i,name in enumerate(['bow','crown','cap']):
        render('suit-'+name,lambda: costume(Quilt().add,i),168,168)
