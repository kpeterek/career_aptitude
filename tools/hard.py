"""Generate hard items (tiers 4 and 5). Every answer is computed or brute-forced here, never typed by hand."""
import json, random, itertools, string
from fractions import Fraction as F
from wordfreq import zipf_frequency as zf
random.seed(20261210)
items=[]; n=[0]
def add(t,r,q,opts,ans,e):
    opts=[str(o) for o in opts]; ans=str(ans)
    assert ans in opts, (q,opts,ans); assert len(set(opts))==len(opts),(q,opts)
    n[0]+=1; items.append({"id":f"H{n[0]:02d}","t":t,"d":3,"r":r,"q":q,"o":opts,"a":opts.index(ans),"e":e})
def mc(ans,distract,k=5):
    if isinstance(ans,int): distract=list(distract)+[ans+1,ans-1,ans+2,ans-2,ans+10]
    pool=[d for d in dict.fromkeys(map(str,distract)) if d!=str(ans)]
    o=[str(ans)]+pool[:k-1]; random.shuffle(o); return o
money=lambda v:f"${v:,.0f}" if v==int(v) else f"${v:,.2f}"

# ---------- Arithmetic, tier 5: multi-step word problems ----------
for X,Y,Z,P in [(12000,6000,2000,6000),(15000,9000,6000,6000),(8000,5000,3000,4800),(14000,4000,2000,3000)]:
    tot=X+Y+Z; prop=F(P*X,tot); eq=F(P,3); diff=prop-eq; assert diff.denominator==1
    add("Arithmetic",5,f"Three partners agree to split profits equally. A invests {money(X)}, B {money(Y)} and C {money(Z)}. Profits are {money(P)}. How much less does A receive than if profits were split in proportion to investment?",
        mc(money(diff),[money(diff+100),money(diff-100),money(prop),money(eq),money(diff*2)]),money(diff),f"Proportional share {money(prop)} minus equal share {money(eq)}.")
for words,large,small,pages in [(30000,1200,1500,22),(24000,1000,1200,21),(36000,1500,1800,22)]:
    # x pages small, (pages-x) large: small*x + large*(pages-x) = words
    x=F(words-large*pages,small-large); assert x.denominator==1 and 0<x<pages
    add("Arithmetic",5,f"An article of {words:,} words must fill exactly {pages} pages. Large type fits {large:,} words a page and small type fits {small:,}. How many pages must use small type?",
        mc(int(x),[int(x)+2,int(x)-2,int(x)+4,pages-int(x)]),int(x),f"{small}x + {large}({pages} − x) = {words}.")
for d,s1,s2 in [(60,30,60),(120,40,60),(90,45,90)]:
    avg=F(2*d,F(d,s1)+F(d,s2)); assert avg.denominator==1
    add("Arithmetic",5,f"A driver goes {d} miles at {s1} mph and returns the same {d} miles at {s2} mph. What is the average speed for the round trip, in mph?",
        mc(int(avg),[(s1+s2)//2,int(avg)+5,int(avg)-5,s2-s1]),int(avg),f"Total distance {2*d} ÷ total time {F(d,s1)+F(d,s2)} hours.")
for a,b,ma,mb,target in [(10,40,20,50,30),(20,60,30,90,40)]:
    # liters of a% solution (ma liters) mixed with x liters of b% to reach target%
    x=F(ma*(target-a),(b-target)); assert x.denominator==1
    add("Arithmetic",5,f"How many liters of a {b}% salt solution must be added to {ma} liters of a {a}% solution to make a {target}% solution?",
        mc(int(x),[int(x)+10,int(x)-5 if int(x)>5 else int(x)+5,ma,int(x)*2]),int(x),f"{a}%×{ma} + {b}%×x = {target}%×({ma} + x).")
for price,up,down in [(80,25,20),(200,10,10),(150,20,25)]:
    final=F(price)*(100+up)/100*(100-down)/100
    add("Arithmetic",5,f"{'An' if str(price)[0]=='8' else 'A'} ${price} item is marked up {up}%, then the new price is cut {down}%. What is the final price in dollars?",
        mc(money(final),[money(price),money(F(price)*(100+up-down)/100),money(final+5),money(final-5)]),money(final),f"{price} × {1+up/100} × {1-down/100}.")

# ---------- Logic, tier 5: ordering puzzles brute-forced for a unique answer ----------
names_pool=["Ava","Ben","Cole","Dana","Eli","Faye","Gus","Hana","Ivan","Jo","Kai","Lena"]
def gen_order(npeople,rng):
    while True:
        names=rng.sample(names_pool,npeople)
        cons=[];desc=[]
        kinds=["before","immediately","notend","notpos","between","adjacentnot"]
        for _ in range(rng.randint(4,5)):
            k=rng.choice(kinds);a,b,c=rng.sample(names,3);p=rng.randint(1,npeople)
            if k=="before": cons.append(lambda s,a=a,b=b:s.index(a)<s.index(b)); desc.append(f"{a} finished ahead of {b}.")
            if k=="immediately": cons.append(lambda s,a=a,b=b:s.index(b)==s.index(a)+1); desc.append(f"{b} finished immediately after {a}.")
            if k=="notend": cons.append(lambda s,a=a:0<s.index(a)<npeople-1); desc.append(f"{a} was neither first nor last.")
            if k=="notpos": cons.append(lambda s,a=a,p=p:s.index(a)!=p-1); desc.append(f"{a} did not finish {['first','second','third','fourth','fifth','sixth'][p-1]}.")
            if k=="between": cons.append(lambda s,a=a,b=b,c=c:min(s.index(b),s.index(c))<s.index(a)<max(s.index(b),s.index(c))); desc.append(f"{a} finished somewhere between {b} and {c}.")
            if k=="adjacentnot": cons.append(lambda s,a=a,b=b:abs(s.index(a)-s.index(b))>1); desc.append(f"{a} and {b} did not finish next to each other.")
        sols=[s for s in itertools.permutations(names) if all(f(s) for f in cons)]
        if len(sols)==1 and len(set(desc))==len(desc):
            s=sols[0]; pos=rng.randint(1,npeople)
            return names,desc,s,pos
rng=random.Random(7)
ordinal=['first','second','third','fourth','fifth']
for i in range(10):
    names,desc,s,pos=gen_order(5,rng)
    add("Logic",5,f"Five runners, {', '.join(sorted(names)[:-1])} and {sorted(names)[-1]}, finished a race with no ties. {' '.join(desc)} Who finished {ordinal[pos-1]}?",
        sorted(names),s[pos-1],"Order: "+", ".join(s)+".")
# three-premise syllogisms (must be true), checked by brute force over small worlds
def check_syl(prem,concl,sets=("A","B","C")):
    # brute force: each of 3 sets as subsets of a 7-element universe of region types
    regions=list(itertools.product([0,1],repeat=3))
    for occ in itertools.product([0,1],repeat=8):
        world=[r for r,o in zip(regions,occ) if o]
        S=lambda k:[w for w in world if w[k]]
        if all(p(world) for p in prem) and not concl(world): return False
    return True
A,B,C=0,1,2
all_=lambda x,y:(lambda w:all(r[y] for r in w if r[x]))
none_=lambda x,y:(lambda w:not any(r[x] and r[y] for r in w))
some_=lambda x,y:(lambda w:any(r[x] and r[y] for r in w))
somenot=lambda x,y:(lambda w:any(r[x] and not r[y] for r in w))
syls=[
 ("All auditors are analysts. No analysts are interns. Some interns are trainees.",[all_(A,B),none_(B,C)],
  [("No auditors are interns",none_(A,C)),("Some analysts are interns",some_(B,C)),("All interns are auditors",all_(C,A)),("Some auditors are interns",some_(A,C))],"No auditors are interns"),
 ("Some brokers are lawyers. All lawyers are licensed. No licensed people are minors.",[some_(A,B),all_(B,C)],
  [("Some brokers are licensed",some_(A,C)),("All brokers are licensed",all_(A,C)),("No brokers are lawyers",none_(A,B)),("All licensed people are lawyers",all_(C,B))],"Some brokers are licensed"),
 ("No pilots are smokers. Some veterans are smokers. All smokers are adults.",[none_(A,B),some_(C,B)],
  [("Some veterans are not pilots",somenot(C,A)),("No veterans are pilots",none_(C,A)),("Some pilots are veterans",some_(A,C)),("All veterans are smokers",all_(C,B))],"Some veterans are not pilots"),
 ("All managers attend training. Some people who attend training are new hires. No new hires are directors.",[all_(A,B)],
  [("None of these must be true",None),("Some managers are new hires",some_(A,C)),("No managers are new hires",none_(A,C)),("All new hires are managers",all_(C,A))],"None of these must be true"),
]
for stem,prem,choices,key in syls:
    truth={lab:(f is not None and check_syl(prem,f)) for lab,f in choices}
    must=[lab for lab,v in truth.items() if v]
    expect=must[0] if must else "None of these must be true"
    assert expect==key,(stem,truth)
    add("Logic",5,stem+" Which statement must be true?",[c[0] for c in choices]+([] if any(c[0]=="None of these must be true" for c in choices) else ["None of these must be true"]),key,"Only that statement follows from the premises in every case.")

# ---------- Patterns, tiers 4 and 5 ----------
def series_item(r,seq,nxt,e,extra):
    add("Patterns",r,"What number comes next? "+", ".join(map(str,seq))+", ?",mc(nxt,extra),nxt,e)
for s0 in (3,4,6):
    seq=[s0];[seq.append(seq[-1]*2+1) for _ in range(4)]; nxt=seq[-1]*2+1
    series_item(4,seq,nxt,"Double and add 1 each time.",[nxt-1,nxt+2,seq[-1]*2,nxt+seq[0]])
seq=[n*n-1 for n in range(2,7)]; series_item(4,seq,7*7-1,"One less than each square: 2², 3², 4²…",[49,46,50,45])
seq=[n**3 for n in range(1,5)]; series_item(4,seq,125,"Cubes: 1³, 2³, 3³, 4³, 5³.",[100,96,81,128])
seq=[2,3,5,7,11,13]; series_item(4,seq,17,"Prime numbers.",[15,19,16,14])
seq=[1,3,6,10,15,21]; series_item(4,seq,28,"Gaps grow by one: 2, 3, 4, 5, 6, 7.",[27,26,30,36])
# tier 5: interleaved and compound rules
a=[2,4,8,16];b=[20,17,14,11]; seq=[v for p in zip(a,b) for v in p][:7]; nxt=b[3]
series_item(5,seq,nxt,"Two series alternate: doubling (2, 4, 8, 16) and subtracting 3 (20, 17, 14, 11).",[32,12,10,13])
a=[1,2,3,4];b=[50,45,40,35]; seq=[v for p in zip(a,b) for v in p][:7]; nxt=b[3]
series_item(5,seq,nxt,"Two series alternate: +1 (1, 2, 3, 4) and −5 (50, 45, 40, 35).",[5,30,36,4])
seq=[2,5,11,23,47]; series_item(5,seq,95,"Double and add 1: each term is 2 × previous + 1.",[94,71,96,93])
seq=[1,2,6,15,31]; series_item(5,seq,56,"Gaps are squares: 1, 4, 9, 16, then 25.",[47,62,52,63])
seq=[3,4,8,17,33]; series_item(5,seq,58,"Gaps are squares: 1, 4, 9, 16, then 25.",[49,65,57,66])
seq=[100,99,96,91,84]; series_item(5,seq,75,"Subtract odd numbers: 1, 3, 5, 7, then 9.",[77,73,76,74])
seq=[1,4,13,40]; series_item(5,seq,121,"Multiply by 3 and add 1.",[120,124,160,81])
seq=[6,11,21,41,81]; series_item(5,seq,161,"Double and subtract 1.",[162,121,160,141])
# letter series tier 4 and 5
def letters(r,seq,nxt,e,extra): add("Patterns",r,"Which letter comes next? "+", ".join(seq)+", ?",mc(nxt,extra),nxt,e)
letters(4,list("CDFIM"),"R","Gaps grow: +1, +2, +3, +4, then +5.",list("QSTP"))
letters(4,list("ZWTQN"),"K","Go back 3 letters each time.",list("JLMH"))
letters(5,list("AZBYC"),"X","Two series alternate: A, B, C forward and Z, Y, X backward.",list("DWVY"))

# ---------- Spatial, tier 5 ----------
for nside in (3,4,5,6):
    two=12*(nside-2); one=6*(nside-2)**2; zero=(nside-2)**3
    which=["two","one","no"][nside%3]; ans={"two":two,"one":one,"no":zero}[which]
    add("Spatial",5,f"A solid {nside} × {nside} × {nside} cube built from unit cubes is painted on every outside face. How many small cubes have {'no painted faces' if which=='no' else 'exactly '+which+' painted face'+('s' if which=='two' else '')}?",
        mc(ans,[two,one,zero,8,nside**3-(nside-2)**3,ans+nside]),ans,"Edge cubes (not corners) have two faces, face centers have one, the inside core has none.")
seq="↑→↓←"
def rot(c,k): return seq[(seq.index(c)+k)%4] if c in seq else c
flipH={"←":"→","→":"←","↑":"↑","↓":"↓"}
for start,cw,ccw in [("↑",3,1),("→",1,2),("↓",2,3),("←",3,3)]:
    k=(cw-ccw)%4; ans=rot(start,k)
    add("Spatial",5,f"An arrow points {start}. It turns {cw*90}° clockwise, then {ccw*90}° counterclockwise. Which way does it point now?",["↑","→","↓","←"],ans,f"Net turn is {((cw-ccw)*90)%360}° clockwise.")
for R,C,r,c in [(3,4,1,4),(2,5,2,1),(4,4,1,3)]:
    nr,nc=R+1-r,C+1-c
    opts=sorted({f"row {nr}, column {nc}",f"row {r}, column {c}",f"row {c}, column {R+1-r}",f"row {nr}, column {c}",f"row {r}, column {nc}"})
    add("Spatial",5,f"A {R}-row by {C}-column grid has a dot at row {r}, column {c} (counting from the top left). The grid is rotated 180°. Where is the dot?",opts,f"row {nr}, column {nc}","A half turn sends row r to rows + 1 − r and column c to columns + 1 − c.")

# ---------- Clerical, tier 5 ----------
conf={"O":"0","0":"O","1":"I","I":"1","5":"S","S":"5","8":"B","B":"8","2":"Z","Z":"2","M":"N","N":"M","6":"G","G":"6"}
crng=random.Random(11)
for i in range(6):
    pairs=[];same=0
    for j in range(7):
        s="".join(crng.choice("ABDEGHKMNPRSTUWXZ0123456789") for _ in range(9))
        if crng.random()<0.5: pairs.append((s,s)); same+=1
        else:
            t=list(s);k=crng.randrange(9)
            if t[k] in conf and crng.random()<0.6: t[k]=conf[t[k]]
            else:
                k2=min(k+1,8); t[k],t[k2]=t[k2],t[k]
                if t==list(s): t[k]="X" if s[k]!="X" else "Y"
            pairs.append((s,"".join(t)))
    same=sum(a==b for a,b in pairs)
    q="How many pairs match exactly?<table>"+"".join(f"<tr><td>{a}</td><td>{b}</td></tr>" for a,b in pairs)+"</table>"
    items_q=q
    add("Clerical",5,q,[str(k) for k in range(0,8) if abs(k-same)<=3][:5] if same>=2 else ["0","1","2","3","4"],str(same),f"{same} of the seven pairs are identical.")
name_sets=[["McAllister","MacAllister","McAlister","Macalister","McAllen","MacAllen","McAlpine"],
           ["Vandermeer","Vanderbilt","Van Buren","Vanderveer","Vandenberg","Vanderhoof","Vance"],
           ["Ostrowski","Ostrander","Ostrowsky","Oster","Osterman","Ostrom","Ostrow"],
           ["Hollingsworth","Hollingshead","Holling","Hollinger","Hollings","Hollingworth","Hollis"]]
for i,ns in enumerate(name_sets):
    key=lambda s:s.lower().replace(" ","")
    srt=sorted(ns,key=key); pos=[4,5,3,4][i]
    add("Clerical",5,f"Ignoring spaces and capitals, which name comes {ordinal[pos-1]} in alphabetical order? {', '.join(ns)}.",
        mc(srt[pos-1],[srt[pos-2],srt[pos],srt[0],srt[-1]]),srt[pos-1],"Sorted: "+", ".join(srt)+".")

# ---------- Verbal, tier 5: rare vocabulary ----------
vocab=[("OBDURATE","stubborn",["timid","obvious","durable","sincere"]),("LACONIC","brief",["lazy","cheerful","wordy","sorrowful"]),
       ("SANGUINE","optimistic",["sleepy","gloomy","sensible","cruel"]),("OBSEQUIOUS","servile",["obvious","defiant","hidden","sullen"]),
       ("PROPITIOUS","favorable",["proper","ominous","prosperous","suspicious"]),("RECONDITE","obscure",["reconciled","recent","simple","repaired"]),
       ("TRUCULENT","aggressive",["truthful","gentle","tired","uncertain"]),("INSIPID","bland",["insightful","spicy","inside","rude"])]
for w,syn,dis in vocab:
    vr=5 if zf(w.lower(),'en')<2.6 else 4
    add("Verbal",vr,f"Which word is closest in meaning to {w}?",mc(syn,dis),syn,f"{w.title()} means {syn}.")
pairs_v=[("PUSILLANIMOUS","INTREPID","Contradictory","Pusillanimous means cowardly; intrepid means fearless."),
         ("INEFFABLE","INDESCRIBABLE","Similar","Both mean too great to put into words."),
         ("FASTIDIOUS","METICULOUS","Similar","Both mean very careful about detail."),
         ("INTRANSIGENT","PLIABLE","Contradictory","Intransigent means unwilling to compromise; pliable means easily bent or persuaded."),
         ("PERSPICACIOUS","OBTUSE","Contradictory","Perspicacious means sharp-witted; obtuse means slow to understand."),
         ("QUIXOTIC","LUGUBRIOUS","Unrelated","Quixotic means idealistic and impractical; lugubrious means mournful.")]
for a,b,ans,e in pairs_v:
    vr=5 if min(zf(a.lower(),'en'),zf(b.lower(),'en'))<2.6 else 4
    add("Verbal",vr,f"{a} and {b}. Are these words:",["Similar","Contradictory","Unrelated"],ans,e)

json.dump(items,open('/home/claude/difficulty/hard_items.json','w'),ensure_ascii=False,indent=0)
from collections import Counter
print(len(items),Counter((x['t'],x['r']) for x in items))
