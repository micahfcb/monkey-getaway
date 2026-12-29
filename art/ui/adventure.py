"""Sewn miniature worlds for the second trip. Run with the same Blender Python as map.py."""
import math
import sys
import shapes as S
from map import Hoop
from pieces import main

KEYS = ['bloom','silk','lantern','ember','honey','frost','comet']
SKY = ['#60bfd0','#483760','#6060af','#f7b28e','#354683','#317caa','#332766']
CREAM, GOLD, DARK, PINK, MINT, RED = '#fff2d7','#ffc440','#32203c','#f87697','#4ed4bc','#d93242'
C, B, J, L = S.circle, S.box, S.join, S.stroke


def rays(n, x, y, r, size, turn=0):
    return J(*(C(x + r*math.cos(i*math.tau/n+turn), y+r*math.sin(i*math.tau/n+turn), size) for i in range(n)))


def picture(key, n):
    h = Hoop(SKY[KEYS.index(key)], n == 0)
    add = h.add
    x = (n-2.5)*.065
    if n == 0:
        portrait(h, key)
        return
    if key == 'bloom':
        h.cloud(-.51,.41,.93)
        h.hill(.38,-.64,.95,.51,'#58ab69')
        h.hill(-.45,-.68,.87,.44,'#94cb4c','#487447')
        add(L([(0,-.8),(0,-.35),(x,.14)],.051),'#238849')
        for d in [-1,1]:
            add(S.place(C(0,0,.21,.094), d*.17,-.42+.07*d,turn=d*.5),'#65ba3a',thread='#377545')
        add(rays(6+n,x,.15,.31,.198,n*.3),[PINK,RED,'#bb68df','#ff9741'][n-1],thread=CREAM)
        add(C(x,.15,.225),GOLD,thread='#a45f24')
        h.star(.52,.44,.10)
    if key == 'silk':
        for d in [-1,1]:
            add(rays(8,d*.56,d*.37,.21,.079),'#c77134')
            add(C(d*.56,d*.37,.192),GOLD)
            add(C(d*.56,d*.37,.081),DARK)
        add(C(0,0,.56),GOLD,thread='#a64629')
        add(C(0,0,.457),CREAM)
        add(rays(12,0,0,.38,.031),'#824340')
        a = .9*n
        add(L([(0,.32),(0,0),(.29*math.sin(a),.29*math.cos(a))],.04,smooth=False),DARK)
        add(C(0,0,.074),RED)
    if key == 'lantern':
        h.cloud(-.49,-.35,1.3)
        h.cloud(.48,-.55,1.1)
        h.star(.51,.36,.117)
        h.star(-.57,.14,.085)
        add(J(*(L([(x+d*.22,0),(x+d*.115,-.42)],.022) for d in [-1,1])),CREAM)
        add(B(x,-.47,.31,.21,.05),'#b16b3d',thread=GOLD)
        add(C(x,.22,.39,.42),[RED,'#17c3be','#ee73ba','#8951cf'][n-1],thread=CREAM)
        add(C(x,.22,.216,.411),GOLD,thread=RED)
        add(C(x,.22,.074,.396),CREAM)
    if key == 'ember':
        h.cloud(.45,.36,.83)
        add(B(0,-.32,.80,.51,.09),'#a14f3d',thread=CREAM)
        add(J(*(B(i*.15,-.32,.07,.41,.033) for i in range(-2,3))),GOLD)
        add(J(C(0,.13,.39,.32),C(-.29,-.01,.22,.19),C(.29,-.01,.22,.19),soft=.06),[CREAM,PINK,MINT,'#69324d'][n-1],thread='#c77452')
        add(L([(.02,.46),(.08,.62),(.20,.67)],.03),'#55804a')
        add(C(0,.45,.14),RED)
        add(J(*(C(i*.17,.09+.07*(i%2),.042) for i in range(-2,3))),[PINK,CREAM,RED,GOLD][n-1])
    if key == 'honey':
        for i in range(4):
            add(L([(-.82,.02-i*.16),(0,.12-i*.16),(.8,.32-i*.16)],.018),'#ae80bc')
        h.star(-.51,.4,.14)
        h.star(.55,-.34,.11)
        add(J(B(-.22,0,.11,.79,.05),B(.3,.16,.11,.74,.05),L([(-.22,.31),(.30,.47)],.104),soft=.028),GOLD)
        add(J(C(-.35,-.35,.215,.16),C(.17,-.18,.206,.156)),[PINK,MINT,'#ff8037','#ba95ff'][n-1],thread=CREAM)
    if key == 'frost':
        h.hill(0,-.74,1,.38,'#81deec',CREAM)
        for j in [-1,1,0]:
            t = .65 if j else 1
            gem = S.polygon([(-.2,-.43),(-.2,.29),(0,.61),(.2,.29),(.2,-.43)],.03)
            add(S.place(gem,j*.35,-.17 if j else -.024,t,turn=-j*.35),('#6df3fc' if j else ['#dca6ff','#ff97b1','#62e9cb','#f9c856'][n-1]),thread=CREAM)
        add(L([(0,-.39),(0,.18),(.135,.255)],.025),CREAM)
        h.star(-.44,.41,.119)
        h.star(.5,.27,.09)
    if key == 'comet':
        h.star(-.51,.37,.084)
        h.star(.47,.49,.133)
        h.star(.55,-.21,.075)
        add(C(x,.14,.341),'#4496de',thread='#a8e3fc')
        add(J(C(x-.14,.23,.15,.11),C(x+.11,.02,.128,.16)), '#83bf45')
        add(L([(-.78,-.31),(-.27,-.45),(.37,-.36),(.81,.07)],.115),'#b076cc')
        for d in [-1,1]:
            add(L([(-.78,-.31+d*.07),(-.27,-.45+d*.07),(.37,-.36+d*.07),(.81,.07+d*.07)],.025),GOLD)
        add(B(x,-.37,.34,.23,.06),RED,thread=CREAM)
        add(B(x,-.34,.18,.085,.022),CREAM)


def portrait(h,key):
    add = h.add
    h.star(-.54,.42,.105)
    h.star(.55,.35,.08)
    y = -.07
    if key == 'bloom':
        add(J(C(0,.01,.465,.52),C(-.4,-.35,.21),C(.42,-.3,.20),C(.09,-.47,.27,.16),soft=.11),'#873cba',thread='#e99df9')
        add(J(L([(.11,.36),(.22,.51),(.38,.54)],.065),C(-.31,.36,.138,.082)),'#9ace33')
        add(rays(6,-.12,.43,.117,.091),CREAM)
        add(C(-.12,.43,.094),GOLD)
    elif key == 'silk':
        add(J(B(-.23,.42,.23,.22,.04),B(.23,.42,.23,.22,.04)),GOLD)
        add(B(0,.24,.92,.33,.065),RED,thread='#ffa184')
        add(B(0,-.105,1.05,.40,.08),GOLD,thread='#c06928')
        add(B(-.09,-.42,.78,.245,.05),'#248dd5',thread=CREAM)
    elif key == 'lantern':
        add(C(0,0,.586),'#f37a24',thread='#ae3925')
        add(J(L([(0,.55),(0,.14),(0,-.57)],.024),L([(-.57,.07),(0,.065),(.57,.07)],.023),L([(-.49,-.28),(0,-.42),(.49,-.28)],.025)),DARK,puff=.028)
        add(B(0,.272,1.12,.21,.095),CREAM,thread=RED)
    elif key == 'ember':
        add(B(0,-.155,.91,.72,.105),PINK,thread=CREAM)
        add(B(0,.196,1.045,.226,.061),'#ef3d68',thread=CREAM)
        add(J(*(S.place(C(0,0,.213,.128),d*.19,.44,turn=d*.42) for d in [-1,1])),MINT,thread='#196965')
        add(C(0,.39,.119),'#33b395')
    elif key == 'honey':
        add(J(C(-.28,-.48,.135),C(.28,-.48,.135)),DARK)
        add(B(0,.005,.86,.94,.26),'#25c6bc',thread=CREAM)
        add(B(0,.31,.37,.13,.05),GOLD)
        add(L([(.01,-.31),(.45,-.33),(.57,.02),(.43,.5)],.113),'#b980ce')
        add(B(.37,.5,.32,.19,.055),'#d2baff')
    elif key == 'frost':
        add(L([(.0,.41),(-.08,.64),(-.29,.59)],.051),'#55d4ff')
        add(J(C(0,-.16,.485,.44),S.polygon([(-.39,.09),(0,.61),(.38,.085)],.045),soft=.05),GOLD,thread=CREAM)
        add(B(0,-.045,1.03,.40,.19),'#203369')
        add(J(C(-.211,-.035,.155),C(.211,-.035,.155)),'#8cdffd')
    elif key == 'comet':
        add(S.place(C(0,0,.75,.19),turn=.35),GOLD)
        add(C(0,0,.534),CREAM,thread='#8fb2d7')
        add(C(.015,.01,.358),'#229791',thread='#a3faff')
        add(C(.02,.01,.231),DARK,'bead')
        add(J(C(-.074,.126,.078),C(.13,-.056,.035)),CREAM)
        return
    for d in [-1,1]:
        add(C(.21*d,y,.082,.101),DARK,'bead')
        add(C(.21*d-.02,y+.036,.028),CREAM,puff=.022)
    if key != 'honey':
        add(L([(-.078,y-.157),(0,y-.205),(.078,y-.157)],.023),DARK)


if __name__ == '__main__':
    items = {f"{key}-{n}": (460,460,2.25,lambda k=key,i=n: picture(k,i)) for key in KEYS for n in range(5)}
    main(items,{k:(0,.06) for k in items})
