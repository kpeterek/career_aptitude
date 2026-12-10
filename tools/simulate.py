import sys, random, math, statistics as st
sys.path.insert(0,'/home/claude/robust')
from model import load, params, family2, cap
items=load()
for x in items: x.update(params(x)); x['fam']=family2(x)
BP={"Arithmetic":[2,2,2,3,3],"Patterns":[2,2,2,1,1],"Verbal":[2]*5,"Logic":[2]*5,"Clerical":[1]*5,"Spatial":[1]*5}
pools={}
for x in items: pools.setdefault((x['t'],x['r']),[]).append(x)
def draw(rng,famcap=False):
    used=set(); fc={}; form=[]
    for lvl in range(1,6):
        slots=[t for t in BP for _ in range(BP[t][lvl-1])]; rng.shuffle(slots)
        for t in slots:
            c=[x for x in pools[(t,lvl)] if x['id'] not in used and (not famcap or fc.get(x['fam'],0)<cap(x['fam']))]
            if not c: c=[x for x in pools[(t,lvl)] if x['id'] not in used]
            x=rng.choice(c); used.add(x['id']); fc[x['fam']]=fc.get(x['fam'],0)+1; form.append(x)
    return form
SCALE=1.0
def expected(form,theta,scale=None):
    sc=scale or SCALE; tm=0; e=0; n=0
    for x in form:
        t=x['s']*sc*math.exp(-0.3*theta)
        if tm+t>720: break
        tm+=t; n+=1; e+=x['c']+(1-x['c'])/(1+math.exp(-1.7*(theta-x['b'])))
    return e,n
def calibrate(rng):
    global SCALE
    forms=[draw(rng) for _ in range(400)]
    lo,hi=0.3,4
    for _ in range(30):
        mid=(lo+hi)/2; m=st.mean(expected(f,0,mid)[0] for f in forms)
        if m>21: lo=mid
        else: hi=mid
    SCALE=(lo+hi)/2
def report(label,forms):
    print(label)
    for th,iqv in [(-1,85),(0,100),(1,115),(2,130)]:
        sc=[expected(f,th)[0] for f in forms]; n=[expected(f,th)[1] for f in forms]; q=sorted(sc)
        print(f'  IQ {iqv}: mean {st.mean(sc):5.1f} | form-to-form SD {st.pstdev(sc):.2f} | 1st to 99th pct {q[len(q)//100]:.1f} to {q[-len(q)//100]:.1f} | reached {st.mean(n):.0f}')
    load_=[sum(x['s'] for x in f[:30]) for f in forms]; print(f'  time load of first 30 questions: SD {st.pstdev(load_):.0f}s around {st.mean(load_):.0f}s')
    dup=[len(f)-len({x['fam'] for x in f}) for f in forms]; print(f'  forms with a repeated item family: {sum(d>0 for d in dup)/len(dup):.0%}')
if __name__=='__main__':
    rng=random.Random(1); calibrate(rng); print('time scale',round(SCALE,2))
    forms=[draw(rng) for _ in range(20000)]; report('CURRENT DRAW (20,000 forms)',forms)
