"""Rate every item 1 (easiest) to 5 (hardest) with a transparent rubric.
Arithmetic and patterns: number of steps and mental load. Verbal: rarity of the key words (Zipf frequency).
Logic, clerical, spatial: reasoning steps, distractor closeness and comparison load."""
import json, re, html, sys
from collections import Counter, defaultdict
from wordfreq import zipf_frequency as zf
def load_bank(path):
    src=open(path,encoding='utf-8').read()
    items=[json.loads(l.rstrip(',')) for l in src.split('\n') if l.startswith('{"')]
    return items
def text(q): return html.unescape(re.sub(r'<[^>]+>',' ',q))
def rare(words):
    z=[zf(w.lower(),'en') for w in words if w]
    z=[v for v in z if v>0] or [3]
    m=min(z)
    return 1 if m>=4.8 else 2 if m>=4.0 else 3 if m>=3.3 else 4 if m>=2.6 else 5
def rate(x):
    q=text(x['q']); t=x['t']; o=x.get('o')
    num=lambda s:[int(v) for v in re.findall(r'\d+',s)]
    if t=='Arithmetic':
        if re.match(r'What is \d+ − \d+',q): a,b=num(q)[:2]; return 1 if a%10>=b%10 else 2
        if re.match(r'What is \d+ × \d+',q): return 1 if num(q)[0]<=25 else 2
        if 'smallest value' in q or 'smallest' in q or 'largest' in q: return 2
        if re.match(r'What is \d+% of',q): return 2
        if 'identical items cost' in q: return 2
        if 'rectangular floor' in q: return 1
        if 'jacket is discounted' in q: return 2 if num(q)[1] in (10,20,25,50) else 3
        if 'machine makes' in q: return 2
        if 'train travels' in q and 'km' in q: return 2
        if 'merchant buys' in q: return 2
        if 'Solve for x' in q: return 2
        if 'workers finish' in q: return 2
        if 'consecutive whole numbers' in q: return 3
        if 'rectangular garden' in q: return 3
        if 'ratio' in q: return 3
        if 'fifth score' in q: return 3
        if 'percentage increase' in q: return 3
        # original 200 (K items)
        if re.search(r'costs? \$[\d.]+\. How many dollars do \d+',q): return 1
        if 'marked' in q and '% off' in q: return 2
        if 'travels 60 miles' in q or 'pages per minute' in q or 'miles per hour' in q or 'gallons per minute' in q: return 1
        if 'dozen' in q or 'cans of soup' in q or '12 pack' in q or 'pencils cost' in q: return 2
        if 'workers paint' in q or 'build a wall' in q or 'machines finish' in q or 'people clean' in q: return 3
        if 'degrees does' in q or 'minutes are in' in q or 'seconds are in' in q: return 2
        if 'sell at' in q: return 3
        if 'cups of flour' in q or 'gallons of paint' in q or 'uses 4 gallons' in q or 'bricks weigh' in q: return 3
        if 'years older' in q or 'times as old' in q: return 4
        if 'loses 20%' in q or 'salary rises' in q or 'investment gains' in q or 'further 10%' in q: return 4
        if 'tank fills' in q or 'deposits' in q: return 3
        if 'snail' in q: return 5
        if 'average' in q: return 4
        if 'without replacement' in q or 'coin is tossed' in q or 'dice' in q: return 5
        if 'job takes' in q: return 4
        if 'Pipe A' in q or 'printer finishes' in q: return 5
        if 'net change' in q or 'total increase' in q: return 4
        if 'degrees apart' in q: return 5
        if 'does not belong' in q: return 2
        return None
    if t=='Patterns':
        m=re.search(r'\? ([\dA-Z, ]+), \?',q)
        if 'letter' in q:
            seq=re.findall(r'\b([A-Z])\b',q.split('?')[1] if '?' in q else q)
            v=[ord(c) for c in seq]; d=[v[i+1]-v[i] for i in range(len(v)-1)]
            if len(set(d))==1: return 1 if abs(d[0])<=2 and d[0]>0 else 2
            return 3
        v=[float(s) for s in re.findall(r'\d+(?:\.\d+)?',q.split('?')[1])]
        d=[v[i+1]-v[i] for i in range(len(v)-1)]
        if len(set(d))==1: return 1
        if all(v[i]!=0 for i in range(len(v))) and len(set(round(v[i+1]/v[i],6) for i in range(len(v)-1)))==1:
            r=v[1]/v[0]; return 2 if r in (2,3,0.5) else 3
        if all(abs((x**0.5)-round(x**0.5))<1e-9 for x in v): return 2
        dd=[d[i+1]-d[i] for i in range(len(d)-1)]
        if len(set(dd))==1: return 3
        if len(set(d[0::2]))==1 and len(set(d[1::2]))==1: return 3
        if all(abs(v[i+2]-v[i]-v[i+1])<1e-9 for i in range(len(v)-2)): return 3 if v[0]>1 or len(v)<7 else 2
        return 4
    if t=='Logic':
        if re.match(r'Today is \w+\. What day will',q): return 1 if num(q)[0]<=10 else 2
        if re.match(r'Today is \w+\. What day was',q): return 2
        if 'Who is youngest' in q: return 1
        if re.match(r'All \w+ are \w+\. All',q): return 1
        if 'Some' in q and 'are not' in q and 'Must all' in q: return 2
        if 'mother' in q and 'brother' in q: return 1
        if 'arrived before' in q: return 2
        if 'bus seats' in q: return 2
        if 'attends' in q: return 3
        if 'speak neither' in q: return 4
        if 'stand in a line' in q: return 3
        if 'what day will it be' in q.lower() or 'days ago' in q: return 1
        if 'taller than' in q or 'finished before' in q or 'heavier than' in q: return 2
        if 'older than Sam' in q: return 3
        if 'This conclusion is' in q: return 3 if 'Not certain' not in [o[x['a']]] else 4
        if 'day before yesterday' in q or 'day after tomorrow' in q or 'Yesterday was' in q or 'Three days after' in q: return 4
        if 'must be true' in q: return 4
        if 'chairs' in q or 'runners finish' in q or 'offices' in q or 'colleagues each drive' in q: return 5
        return None
    if t=='Clerical':
        if 'Identify the exact match' in q: code=q.split(': ')[1].strip(); return 1 if len(code)<=8 else 2
        if 'identical to' in q: return 1
        if 'date is earliest' in q: return 2
        if 'sorted alphabetically' in q: return 3
        if 'pairs match exactly' in q or 'exact duplicates' in q:
            n=len(re.findall(r'<tr>',x['q'])); return 4 if n>=6 else 3
        return None
    if t=='Spatial':
        if 'Rotate the arrow' in q: return 1 if '90°' in q or '180°' in q else 2
        if 'mirror image' in q: return 2
        if 'opposite face pairs' in q: return 2
        if 'touch the top face' in q: return 2
        if 'folded in half' in q: n=num(q.split('again')[1])[0]; return 2 if n<=2 else 3
        if 'exactly three painted faces' in q: return 3
        if 'grid has a dot' in q: return 4
        return None
    if t=='Verbal':
        if 'closest synonym' in x['e'] or 'closest in meaning' in q:
            w=re.findall(r'\b[A-Z]{3,}\b',q); return rare(w)
        if 'opposite to' in q or 'opposite of' in q:
            w=re.findall(r'\b[A-Z]{3,}\b',q); return max(1,rare(w)-1)
        if 'Are these words' in q:
            w=re.findall(r'\b[A-Z]{3,}\b',q); return rare(w)
        if 'does not belong' in q:
            if any(k in x['e'] for k in ['alloy','compound','mammals','unit of mass','prime']): return 3
            if any(k in x['e'] for k in ['voice ranges','shades of red','literary','arithmetic operations','straight sides','mass or weight']): return 2
            if any(o2 in ['Ponder','Happy','Begin','Rapid'] for o2 in (o or [])): return 3
            return 1
        if ' : ' in q:
            w=re.findall(r'[A-Za-z]+',q); return max(1,min(4,rare([x for x in w if len(x)>3])))
        if ' is to ' in q:
            w=re.findall(r'\b[A-Z]{3,}\b',q); return max(2,rare(w))
        if 'Rearrange these words' in q: return 1
        if 'misspelled' in q: return 3
        if 'rearranged to spell' in q: return 3 if len(re.findall(r'\b[A-Z]{5,}\b',q)[0])<=6 else 4
        if 'These sayings are' in q: return 3
        return 2  # rule-reading items
    return None
if __name__=='__main__':
    items=load_bank(sys.argv[1]); out={}; miss=[]
    for x in items:
        r=rate(x)
        if r is None: miss.append((x['id'],x['t'],text(x['q'])[:70])); r=3
        out[x['id']]=r
    json.dump(out,open('/home/claude/difficulty/ratings.json','w'))
    print('unrated',len(miss)); [print(' ',m) for m in miss[:30]]
    c=defaultdict(Counter)
    for x in items: c[x['t']][out[x['id']]]+=1
    print('tier counts by category (1..5):')
    for t in sorted(c): print(f'  {t:11s}',[c[t][k] for k in range(1,6)])
    print('overall',[sum(c[t][k] for t in c) for k in range(1,6)])
