"""Stress test: assume the 1 to 5 ratings are imperfect. Each item's true difficulty = rated level + random error (SD 0.5),
and its true time = estimate x random factor (about +/-30%). Then measure how far random forms drift apart, before and after
constrained assembly (family cap + tolerance band on predicted difficulty and time)."""
import sys, random, math, statistics as st
sys.path.insert(0,'/home/claude/robust')
import simulate as S
def realize(seed):
    r=random.Random(seed)
    for x in S.items: x['tb']=x['b']+r.gauss(0,0.5); x['ts']=x['s']*math.exp(r.gauss(0,0.3))
def true_expected(form,theta):
    tm=0;e=0
    for x in form:
        t=x['ts']*S.SCALE*math.exp(-0.3*theta)
        if tm+t>720: break
        tm+=t; e+=x['c']+(1-x['c'])/(1+math.exp(-1.7*(theta-x['tb'])))
    return e
def pred(form):  # what the site can compute: rated difficulty and estimated time only
    return S.expected(form,0)[0], sum(x['s'] for x in form[:30])
def constrained(rng,target,tol_e=0.35,tol_t=12,tries=300):
    best=None
    for _ in range(tries):
        f=S.draw(rng,famcap=True); e,t=pred(f); d=abs(e-target[0])/tol_e+abs(t-target[1])/tol_t
        if best is None or d<best[0]: best=(d,f)
        if abs(e-target[0])<=tol_e and abs(t-target[1])<=tol_t: return f
    return best[1]
rng=random.Random(5); S.calibrate(rng)
base=[S.draw(rng) for _ in range(3000)]; target=(st.mean(pred(f)[0] for f in base), st.mean(pred(f)[1] for f in base))
res={'current':[], 'constrained':[]}
for seed in range(8):
    realize(seed)
    cur=[S.draw(rng) for _ in range(1500)]; con=[constrained(rng,target) for _ in range(1500)]
    for name,forms in (('current',cur),('constrained',con)):
        for th in (0,1):
            sc=sorted(true_expected(f,th) for f in forms); res[name].append((th,st.pstdev(sc),sc[len(sc)//100],sc[-len(sc)//100],st.mean(sc)))
for name in res:
    for th,iqv in ((0,100),(1,115)):
        rows=[r for r in res[name] if r[0]==th]
        print(f'{name:11s} IQ {iqv}: form-to-form SD {st.mean(r[1] for r in rows):.2f} pts | typical 1st to 99th pct width {st.mean(r[3]-r[2] for r in rows):.1f} pts | worst-case width {max(r[3]-r[2] for r in rows):.1f}')
fam_rep=sum(1 for f in [constrained(rng,target) for _ in range(300)] if len(f)!=len({x['fam'] for x in f}) and any(sum(1 for y in f if y['fam']==x['fam'])>S.cap(x['fam']) for x in f))
print('constrained forms breaking the family cap:',fam_rep,'of 300')
# measurement error of a single sitting for comparison
realize(0); f=S.draw(rng); var=0;tm=0
for x in f:
    t=x['ts']*S.SCALE
    if tm+t>720: break
    tm+=t; p=x['c']+(1-x['c'])/(1+math.exp(-1.7*(0-x['tb']))); var+=p*(1-p)
print(f'answer-by-answer luck on any single form (average person): SD {var**0.5:.1f} pts')
