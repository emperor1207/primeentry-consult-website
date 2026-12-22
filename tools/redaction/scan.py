import pymupdf, json, re, collections, pickle
m=json.load(open('manifest.json'))
TOK=re.compile(r"[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’\-]*[A-Za-zÀ-ÿ]|[A-Za-zÀ-ÿ]")
low=collections.Counter(); texts={}
for i in m:
    d=pymupdf.open(f"pdf/{i['sid']}.pdf"); t='\n'.join(p.get_text() for p in d); texts[i['sid']]=t
    for w in TOK.findall(t):
        if w.islower(): low[w.lower()]+=1
pickle.dump((low,texts),open('corpus.pkl','wb'))
print('vocab size',len(low))
# capitalized candidates: freq(lower)<3
cap=collections.defaultdict(set)
for sid,t in texts.items():
    for w in TOK.findall(t):
        if (w[0].isupper()) and len(w)>=2 and low[w.lower()]<3: cap[w.lower()].add(sid)
rows=sorted(cap.items(), key=lambda kv:-len(kv[1]))
print('candidate proper-noun-like tokens:',len(rows))
print('docfreq>=5 tokens:'); print(' | '.join(f"{k}({len(v)})" for k,v in rows if len(v)>=5))
