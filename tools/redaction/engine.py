import pymupdf, re, json, os, math, pickle, collections
import spacy, pycountry
from wordfreq import zipf_frequency as zipf
from PIL import Image, ImageDraw, ImageFont

low, TEXTS = pickle.load(open('./corpus.pkl','rb'))
NLP = spacy.load('en_core_web_sm', disable=['lemmatizer'])
NLP.max_length = 3_000_000
TOK = re.compile(r"[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’\-]*[A-Za-zÀ-ÿ]|[A-Za-zÀ-ÿ]")

ALLOW = set("""uscis dhs ina cfr aao niw eb rfe noid llc inc ltd corp co irs sba nih nsf cdc fda nist osha bls dol dod hhs nci aspe sbir ada gdp ai cv ceo cfo coo cto mba phd md bs ms ma ba stem roi swot kpis kpi sme smes saas sql python aws azure tableau quickbooks linkedin facebook instagram covid usd usa us uk eu ein seo crm cogs cagr gaap pdf html http https www perm ioe src wac eac lin msc nbc ysc dhanasar kazarian chawathe izummi price chang matter appeals office united states america american americans english latin europe asia republic federal state department homeland security citizenship immigration services bureau service center texas california florida arizona tennessee georgia new york jersey dallas irving lewisville mesquite north south east west southern northern box blvd street avenue highway vice president secretary congress council treasury administration january february march april may june july august september october november december dec jan feb mar apr jun jul aug sep sept oct nov mon tue wed thu fri sat sun i ii iii iv v vi vii viii ix x xi xii xiii xiv xv xvi dear sincerely respectfully introduction conclusion summary exhibit exhibits mr mrs ms dr prof sir madam re attn et al vs v inc. no nos yes ph d""".split())
STOPFN = set("""letter letters petition petitions expert opinion support supporting for in of the a an and on to mr mrs ms dr prof personal statement statemant proposed proposes endeavor endeavour business plan plans recommendation recommendations rfe response responses request evidence cover final submission addendum declaration declarations eb eb1a eb2 eb-1a eb-2 niw o1 o-1a o-1b e2 e-2 l1a l-1a h1b h-1b national interest waiver extraordinary ability visa document documents index exhibit exhibits mapping table master roadmap summary statutory criterion treaty investor application complete lor letterhead independent testimonial implementation research protocol future feasibility intent strategic collaboration company overview v2 updated copy dossier assessment feedback your with from by is at as or""".split())
COUNTRIES = {c.name.lower() for c in pycountry.countries} | {getattr(c,'common_name','').lower() for c in pycountry.countries} | {'türkiye','turkey','russia','korea','iran','syria','vietnam','bolivia','venezuela','tanzania','uk','u.s.'}
STATES = {s.name.lower() for s in pycountry.subdivisions if s.country_code=='US'}
GOV_ORG = re.compile(r"uscis|department of|u\.s\.|united states|bureau|administration|agency|commission|congress|senate|court|board of|irs|nih|nsf|cdc|fda|nist|dhs|dol|sba|osha|bls|federal|national institutes|national science|service center|homeland|immigration|citizenship|labor|state department|appeals office", re.I)
ORG_KW = re.compile(r'university|college|institute|school|hospital|clinic|bank|inc\b|llc|ltd|corp|company|group|labs?\b|laboratory|technolog|systems|solutions|consult|motors|partners|associates|foundation|center|centre|pharma|academy|association|society|enterprises|holdings|industries|services|analytics|logistics|vending|medical|health|energy|capital|ventures|studio|agency|network|council', re.I)
PUBLIC_DOMAINS = ('uscis.gov','dhs.gov','irs.gov','state.gov','ecfr.gov','federalregister.gov','bls.gov','dol.gov','nih.gov','sba.gov','cdc.gov','nsf.gov','census.gov','congress.gov')
PII_PATS = [
 r'[\w\.\-+]+@[\w\-]+\.[\w\.\-]+',
 r'\+?\(?\b\d{1,3}\)?[-. ]?\(?\d{3}\)?[-. ]\d{3}[-. ]\d{4}\b', r'\(\d{3}\)\s?\d{3}[-. ]\d{4}',
 r'\b(?:EAC|WAC|LIN|SRC|IOE|MSC|NBC|YSC)\s?\d{8,10}\b', r'\bA[-\s]?\d{3}[-\s]?\d{3}[-\s]?\d{3}\b',
 r'\b\d{3}-\d{2}-\d{4}\b',
 r'\b\d{1,5}\s+(?:[NSEW]\.?\s+)?[A-Z][\w\.]*(?:\s+[A-Z][\w\.]*){0,3}\s+(?:Ave|Avenue|Blvd|Boulevard|St|Street|Rd|Road|Dr|Drive|Ln|Lane|Way|Hwy|Highway|Pkwy|Parkway|Ct|Court|Pl|Place|Suite|Ste)\b\.?(?:,?\s*(?:Suite|Ste|Apt|Unit|#)\s*[\w\-]+)?',
 r'\b[A-Z]{2}\s\d{5}(?:-\d{4})?\b', r'\b(?:Suite|Ste|Apt|Unit)\.?\s*#?\d+\b', r'\bP\.?O\.? Box\s*\d+\b',
 r'\b[\w\-]+(?:\.[\w\-]+)*\.(?:com|org|net|edu|io|ai|co|app|us|am|de|uk|ca)\b',
]
PII_RE = [re.compile(p) for p in PII_PATS]

ALWAYS = {'yerevan','salesforce'}

def norm(w):
    w = re.sub(r'\.{2,}.*$','',w)
    w = re.sub(r"(’s|'s|’|')$", '', w.strip())
    return re.sub(r"^[^\w]+|[^\w]+$", '', w).lower()

def parts(tok):
    return [p for p in re.split(r"[-’']", tok.lower()) if p]

def is_rare_cap(tok):
    """capitalized token that looks like a proper noun (rare in English AND never seen lowercase in the corpus)"""
    for p in parts(tok):
        if len(p) < 3 or p in ALLOW: continue
        if low.get(p,0) >= 3: continue
        if zipf(p,'en') < 2.6: return True
    return False

def is_midcap_name(tok):
    """capitalized in the middle of a sentence, never seen lowercase in the corpus, and not a very common word => likely a name"""
    for p in parts(tok):
        if len(p)<3 or p in ALLOW or p in STOPFN: continue
        if low.get(p,0)<3 and zipf(p,'en')<4.6: return True
    return False

def fname_terms(rel):
    base = os.path.splitext(os.path.basename(rel))[0]
    base = re.sub(r'[_\[\]\(\)\d]+',' ',base)
    toks = [t for t in TOK.findall(base)]
    singles=set(); phrases=[]; cur=[]
    for t in toks:
        l=norm(t)
        if l in STOPFN or len(l)<2: 
            if len(cur)>=2: phrases.append(tuple(cur))
            cur=[]; continue
        cur.append(l)
        if low.get(l,0)<3 or zipf(l,'en')<3.8: singles.add(l)
    if len(cur)>=2: phrases.append(tuple(cur))
    return singles, phrases

def doc_terms(sid, rel, page_text):
    """returns (token_set, phrase_list) to redact for this document"""
    singles, phrases = fname_terms(rel)
    tokens = set(singles) | ALWAYS; phr = set(phrases)
    case_names = set(m.lower() for m in re.findall(r'Matter of ([A-Z][a-zA-Z\-]+)', page_text)) | set(m.lower() for m in re.findall(r'([A-Z][a-zA-Z\-]+) v\.', page_text))
    doc = NLP(page_text[:400_000])
    for e in doc.ents:
        txt = re.sub(r'\s+',' ',e.text).strip(" ,.;:()\"'’“”")
        if len(txt) < 3: continue
        tl = [norm(t) for t in TOK.findall(txt)]
        tl = [t for t in tl if t]
        if not tl: continue
        if e.label_ == 'PERSON':
            if all(t in case_names or t in ALLOW for t in tl): continue
            if len(tl) >= 2: phr.add(tuple(tl))
            for t in tl:
                if len(t) >= 3 and t not in ALLOW and t not in case_names and t not in STOPFN and (low.get(t,0) < 30 or zipf(t,'en') < 4.0): tokens.add(t)
        elif e.label_ in ('ORG','FAC'):
            if GOV_ORG.search(txt) or all(t in ALLOW for t in tl): continue
            if txt.lower().startswith(('the ','a ')): tl = tl[1:]
            if len(tl) >= 2 and ORG_KW.search(txt):
                phr.add(tuple(tl))
                for a in range(len(tl)):                       # also every contiguous sub-phrase of 2-5 tokens (handles span mismatches)
                    for b in range(a+2, min(len(tl),a+5)+1): phr.add(tuple(tl[a:b]))
                for x in tl:
                    if x not in ALLOW and x not in STOPFN and len(x)>=3 and (low.get(x,0)<3 or zipf(x,'en')<3.3): tokens.add(x)
            elif tl:
                for x in tl:
                    if x not in ALLOW and len(x)>=3 and low.get(x,0)<3 and zipf(x,'en')<3.3: tokens.add(x)
        elif e.label_ in ('GPE','LOC'):
            t = ' '.join(tl)
            if t in COUNTRIES or t in STATES or t in ALLOW or all(x in ALLOW for x in tl): continue
            if len(tl) >= 2: phr.add(tuple(tl))
            for x in tl:
                if x not in ALLOW and low.get(x,0) < 3 and len(x) >= 3: tokens.add(x)
    return tokens, phr, case_names

def choose_pages(d, n=3):
    out=[]
    for i,p in enumerate(d):
        t=p.get_text()
        if len(t) < 250: continue
        area=p.rect.width*p.rect.height
        imgarea=sum(abs((pymupdf.Rect(x['bbox']) & p.rect).get_area()) for x in p.get_image_info())
        if imgarea/area > 0.6: continue
        out.append(i)
        if len(out)==n: break
    return out

def redact_page(page, tokens, phrases, blackout_images=True):
    words = page.get_text('words')   # x0,y0,x1,y1,word,block,line,wno
    nw = [norm(w[4]) for w in words]
    rects=[]; n=0
    hit=[False]*len(words)
    for i,(w,t) in enumerate(zip(words,nw)):
        if not t: continue
        ps = parts(t)
        if t in tokens or any(p in tokens for p in ps if len(p)>=3):
            hit[i]=True
        elif w[4][:1].isupper() or w[4].isupper():
            if is_rare_cap(w[4]): hit[i]=True
            elif i>0 and words[i-1][5:7]==w[5:7] and not re.search(r'[.:;!?]$', words[i-1][4]) and words[i-1][4][:1].islower() and is_midcap_name(w[4]): hit[i]=True
    for ph in phrases:
        L=len(ph)
        for i in range(len(words)-L+1):
            if tuple(nw[i:i+L])==ph:
                for j in range(i,i+L): hit[j]=True
    for i,h in enumerate(hit):
        if h: rects.append(pymupdf.Rect(words[i][:4]))
    text = page.get_text()
    for rx in PII_RE:
        for m in set(x.group(0) for x in rx.finditer(text)):
            if m.lower().endswith(PUBLIC_DOMAINS): continue
            for r in page.search_for(m.strip()): rects.append(r)
    if blackout_images:
        pa = page.rect.get_area()
        for info in page.get_image_info():
            r = pymupdf.Rect(info['bbox']) & page.rect
            if r.get_area()/pa < 0.6 and r.get_area()/pa > 0.0015: rects.append(r)
    for r in rects:
        page.add_redact_annot(r + (-1.5,-1,1.5,1), fill=(0.06,0.11,0.19))
    page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_PIXELS)
    return len(rects)

def fnt(sz):
    for p in ['/usr/share/fonts/opentype/inter/Inter-SemiBold.otf','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']:
        if os.path.exists(p): return ImageFont.truetype(p, sz)
    return ImageFont.load_default()

def watermark(img):
    W,H = img.size; label='PRIMEENTRY CONSULT  \u2022  SAMPLE'
    img = img.convert('RGBA'); diag=int(math.hypot(W,H)*1.15)
    layer = Image.new('RGBA',(diag,diag),(0,0,0,0)); d=ImageDraw.Draw(layer); f=fnt(max(24,min(W,H)//24))
    tw=d.textlength(label,font=f); sx=int(tw*1.35); sy=max(170,int(min(W,H)*0.20))
    for row,y in enumerate(range(0,diag,sy)):
        off=(row%2)*(sx//2)
        for x in range(-sx,diag,sx): d.text((x+off,y),label,font=f,fill=(16,29,49,40))
    layer=layer.rotate(30,resample=Image.BICUBIC); c=diag//2
    layer=layer.crop((c-W//2,c-H//2,c-W//2+W,c-H//2+H)); img=Image.alpha_composite(img,layer)
    bf=fnt(max(40,min(W,H)//7)); t=Image.new('RGBA',(int(bf.getlength('SAMPLE'))+60,bf.size*2),(0,0,0,0))
    ImageDraw.Draw(t).text((30,bf.size//3),'SAMPLE',font=bf,fill=(171,134,68,58)); t=t.rotate(30,expand=True,resample=Image.BICUBIC)
    img.alpha_composite(t,((W-t.width)//2,(H-t.height)//2))
    band=max(26,H//40); d2=ImageDraw.Draw(img); d2.rectangle([0,H-band,W,H],fill=(16,29,49,238)); ff=fnt(max(12,band//2+1))
    msg='PrimeEntry Consult  |  Redacted sample for illustration only  |  Not for filing or reuse'
    tb=d2.textbbox((0,0),msg,font=ff); d2.text(((W-(tb[2]-tb[0]))//2,H-band+(band-(tb[3]-tb[1]))//2-2),msg,font=ff,fill=(236,222,190,255))
    return img.convert('RGB')

def process(item, outdir, dpi=100):
    sid=item['sid']; d=pymupdf.open(f"./pdf/{sid}.pdf")
    pages=choose_pages(d)
    if not pages: return None
    preview_text='\n'.join(d[i].get_text() for i in range(min(len(d),12)))
    tokens, phrases, cases = doc_terms(sid, item['rel'], preview_text)
    nd=pymupdf.open()
    for p in pages: nd.insert_pdf(d, from_page=p, to_page=p)
    nred=0
    for pg in nd: nred+=redact_page(pg, tokens, phrases)
    os.makedirs(f'{outdir}/{sid}',exist_ok=True); files=[]
    for k,pg in enumerate(nd, start=1):
        pix=pg.get_pixmap(dpi=dpi, alpha=False); im=Image.frombytes('RGB',(pix.width,pix.height),pix.samples); im=watermark(im)
        im.save(f'{outdir}/{sid}/page-{k}.webp','webp',quality=62,method=6); files.append(f'page-{k}.webp')
        if k==1:
            c=im.copy(); c.thumbnail((520,720)); c.save(f'{outdir}/{sid}/cover.webp','webp',quality=66,method=6)
    json.dump(dict(tokens=sorted(tokens),phrases=[' '.join(p) for p in phrases],cases=sorted(cases)),open(f'{outdir}/{sid}/terms.json','w'))
    return dict(sid=sid, pages=files, nred=nred, total=len(d), ntok=len(tokens), nphr=len(phrases))
