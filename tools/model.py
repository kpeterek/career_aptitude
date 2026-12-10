"""Item parameters for form-equivalence checks.
b: difficulty on an ability scale (0 = average person), from the 1 to 5 level plus within-level adjustments.
s: seconds an average person needs, from reading length, level and item-type extras.
fam: item family (same template with different numbers or names), so a form can avoid near-duplicates."""
import json, re, html, math, random
def load(path='/home/claude/career_aptitude/bank.js'):
    src=open(path,encoding='utf-8').read()
    return [json.loads(l.rstrip(',')) for l in src.split('\n') if l.startswith('{"')]
def text(q): return html.unescape(re.sub(r'<[^>]+>',' ',q))
BASE_B={1:-1.6,2:-0.8,3:0.0,4:0.8,5:1.6}
def family(x):
    q=text(x['q'])
    q=re.sub(r'\b(Ava|Ben|Cole|Dana|Eli|Faye|Gus|Hana|Ivan|Jo|Kai|Lena|Kara|Rosa|Iris|Jack|Dan|Nina|Ella|Tess|Sam|Hugo|Gina|Pia|Liam|Maria|Ken|Lou|Ruth|Tia|Jim|Ann|Raj|Lee|Mia|Priya|Tom|Ana|Dee|Ian|Kim|Lin)\b','N',q)
    q=re.sub(r'[\d,.$%]+','#',q)
    q=re.sub(r'\b[A-Z]{3,}\b','W',q)                     # vocabulary keywords
    q=re.sub(r'[↑↓←→]+','A',q)
    q=re.sub(r'\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b','D',q)
    q=re.sub(r'(How many pairs match exactly\?|exact duplicates\?).*',r'\1',q)
    q=re.sub(r'(Identify the exact match:).*',r'\1',q)
    q=re.sub(r'(Which item does not belong\?).*',r'\1',q)
    q=re.sub(r'(Which date is earliest\?|which name comes \w+\?|Which fraction has the smallest value\?|Which number is identical to).*',r'\1',q)
    q=re.sub(r'(What (number|letter) comes next\?).*',r'\1',q)
    q=re.sub(r'\s+',' ',q).strip()
    return x['t']+'|'+q[:70]
def params(x):
    q=text(x['q']); words=len(q.split()); r=x['r']; k=len(x['o']) if x.get('o') else 0
    b=BASE_B[r]
    rows=x['q'].count('<tr>')
    s=4+0.28*words+2.5*r+(1.5*rows)
    if x['t']=='Logic' and 'Five runners' in q: s+=25
    if x['t']=='Arithmetic' and r>=4: s+=8
    if not k: s+=3                     # typing a number
    return dict(b=b,s=round(s,1),c=(1/k if k else 0),fam=family(x))
if __name__=='__main__':
    items=load(); fams={}
    for x in items: p=params(x); x.update(p); fams.setdefault(x['fam'],[]).append(x['id'])
    big=sorted(fams.items(),key=lambda kv:-len(kv[1]))
    print('items',len(items),'families',len(fams))
    print('largest families:'); [print(f'  {len(v):3d}  {k[:90]}') for k,v in big[:14]]
    json.dump({x['id']:{k:x[k] for k in ('b','s','c','fam','r','t')} for x in items},open('/home/claude/robust/params.json','w'))

def series_rule(x):
    q=text(x['q'])
    if 'letter' in q:
        s=[ord(c) for c in re.findall(r'\b([A-Z])\b',q.split('?',1)[1])]; d=[s[i+1]-s[i] for i in range(len(s)-1)]
        return 'letters-even' if len(set(d))==1 else 'letters-other'
    v=[float(t) for t in re.findall(r'\d+(?:\.\d+)?',q.split('?',1)[1])]; d=[v[i+1]-v[i] for i in range(len(v)-1)]
    if len(set(d))==1: return 'add'
    if all(v) and len({round(v[i+1]/v[i],6) for i in range(len(v)-1)})==1: return 'multiply'
    if all(abs(t**0.5-round(t**0.5))<1e-9 for t in v): return 'squares'
    if all(abs(round(t**(1/3))**3-t)<1e-9 for t in v): return 'cubes'
    dd=[d[i+1]-d[i] for i in range(len(d)-1)]
    if len(set(dd))==1: return 'growing-gaps'
    if len(set(d[0::2]))==1 and len(set(d[1::2]))==1: return 'alternating'
    if len(v)>2 and all(abs(v[i+2]-v[i]-v[i+1])<1e-9 for i in range(len(v)-2)): return 'fibonacci'
    return 'compound'
def family2(x):
    f=family(x)
    if f.startswith('Patterns|'): f='Patterns|'+series_rule(x)
    return f
OPEN=('Verbal|Which word is closest','Verbal|Which word is most nearly','Verbal|Which item does not belong','Verbal|Which does not belong','Verbal|W and W','Verbal|Which word does not belong')
def cap(f): return 2 if f.startswith(OPEN) else 1
