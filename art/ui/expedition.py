"""Cloth map miniatures of the ten expedition islands."""
from adventure import B,C,J,L,S,Hoop,CREAM,GOLD,DARK,RED,MINT,PINK,main,rays
keys='dino pirate egypt candy storm robot ghost whale turbo dream'.split()
sky='#268977 #154783 #ba6040 #8055a0 #596196 #26556b #392b5e #107caa #385275 #382878'.split()
colors='#82c73c #fa5139 #f6af36 #f074aa #8062bd #47bcb9 #fff3cf #cb5fe6 #ffb91f #9374eb'.split()

def draw(i,n):
    h=Hoop(sky[i],n==0)
    a=h.add
    ink=colors[i]
    def triangle(x,y,r):
        return S.polygon([(x-r,y-r*.7),(x,y+r),(x+r,y-r*.7)],.025)
    if n:
        x=(n-2.5)*.1
        h.star(-.47,.43,.115)
        h.star(.49,.36,.08)
        h.hill(0,-.84,1.2,.46,ink)
        if i==0:
            for d in [-1,1]: a(C(d*.34,-.25,.24,.34),MINT)
            a(C(x,0,.346,.495),CREAM)
            a(J(C(x-.12,.15,.09),C(x+.10,-.12,.14),C(x-.14,-.25,.056)),ink)
        elif i==1:
            a(B(0,-.27,1.15,.32,.15),'#894228')
            a(B(x,.08,.08,1,.03),GOLD)
            a(S.polygon([(x+.02,-.04),(x+.02,.56),(.53,-.04)],.03),CREAM)
            a(S.polygon([(x-.05,-.04),(x-.05,.42),(-.51,-.04)],.025),RED)
        elif i==2:
            a(C(.3,.32,.23),GOLD)
            a(triangle(-.32,-.14,.4),CREAM)
            a(triangle(x,0,.54),ink)
            a(B(x,-.25,.17,.24,.04),DARK)
        elif i==3:
            a(L([(-x,-.6),(x,.21)],.066),CREAM)
            a(C(x,.16,.45),ink)
            a(rays(7,x,.16,.29,.111,n),CREAM)
            a(C(x,.16,.14),GOLD)
        elif i==4:
            h.cloud(x,.28,1.36)
            a(S.polygon([(x,.32),(-.32,-.07),(.01,-.08),(-.12,-.54),(.36,.06),(.13,.06),(.27,.32)],.03),GOLD)
        elif i==5:
            a(rays(n+6,x,0,.42,.136,n*.25),GOLD)
            a(C(x,0,.42),ink)
            a(C(x,0,.192),DARK)
        elif i==6:
            a(B(0,-.15,.74,.64,.06),ink)
            a(triangle(x,.245,.44),'#a457cb')
            a(B(x,-.27,.24,.43,.11),DARK)
            a(C(x+.07,-.31,.038),GOLD)
        elif i==7:
            for d in [-1,1]: a(L([(0,-.45),(d*.31,.12),(d*.32,.37)],.085),PINK)
            a(C(x,-.045,.297),CREAM)
            a(C(x-.09,.05,.063),MINT)
        elif i==8:
            a(B(0,.02,1.12,.48,.22),RED)
            a(B(x,.235,.64,.35,.17),MINT)
            for d in [-1,1]:
                a(C(.32*d,-.21,.182),DARK)
                a(C(.32*d,-.21,.075),GOLD)
        else:
            a(C(x,.035,.46),GOLD)
            a(C(x+.17,.18,.39),sky[i])
            h.star(.24,.13,.23)
        for j in range(n): a(C((j-(n-1)/2)*.155,-.57,.056),CREAM)
        return
    for d in [-1,1]:
        if i in (3,4,8,9): a(C(d*.37,.36,.215),ink)
        if i in (1,7): a(L([(d*.19,-.18),(d*.46,-.48),(d*.61,-.24)],.1),ink)
        if i==1: a(C(d*.56,.19,.17),ink)
        if i==9: a(triangle(d*.31,.41,.217),GOLD)
    if i==0: a(J(*(triangle(j*.21,.42-abs(j)*.09,.154) for j in range(-2,3))),GOLD)
    a(B(0,0,1.03,.94,.13 if i==5 else .441),ink,thread=CREAM)
    if i==1:
        a(B(0,.37,1.1,.29,.13),DARK)
        h.star(0,.385,.123)
    if i==2:
        for j in [-1,1]: a(S.place(B(0,0,.91,.14,.059),0,j*.265,turn=j*.14),CREAM)
    if i==4 or i==3 or i==0: a(C(0,-.115,.404,.25),CREAM)
    if i==5:
        a(B(0,.03,.89,.34,.128),DARK)
        a(B(0,.482,.07,.32,.029),GOLD)
        a(C(0,.605,.106),RED)
    if i==6: a(C(0,.4,.38,.182),GOLD)
    if i==7: a(rays(5,0,-.29,.219,.104),ink)
    if i==8:
        for d in [-1,1]: a(J(C(d*.37,.223,.064),C(d*.407,-.097,.059)),DARK)
    for d in [-1,1]:
        a(C(d*.214,.045,.094,.111),MINT if i==5 else DARK,'bead')
        a(C(d*.214-.02,.08,.03),CREAM,puff=.02)
    a(L([(-.095,-.143),(0,-.207),(.095,-.143)],.03),DARK)

if __name__=='__main__':
    items={f'{key}-{n}':(460,460,2.25,lambda k=i,j=n:draw(k,j)) for i,key in enumerate(keys) for n in range(5)}
    main(items,{k:(0,.06) for k in items})
