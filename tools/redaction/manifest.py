import os, re, json, shutil
ROOT='./source-folder'
EXCLUDE_NAMES = {
 'E-2 TREATY INVESTOR VISA APPLICATION.pdf',               # 165-page filed package with forms/scans
 'Final Submission For Dr Sadia.pdf','Osman Sonmez L1-A FInal Submission.pdf',   # filed compilations (petition letters included separately)
 'Letter of Support for Marriage Petition (Dalila Aouiche-Tahrour).docx',        # private family matter, not a PrimeEntry service
 'ASSESSMENT FEEDBACK ON YOUR EB1A RFE RESPONSE.docx',     # internal legal-risk analysis, not a client deliverable
}
def category(rel):
    p=rel.lower()
    if '/rfe response/' in p or 'rfe response letter' in p or re.search(r'(^|/)(rfe|response to .*request)',os.path.basename(p)) : return 'RFE Supporting Documentation'
    if p.startswith('e2 visa'): return 'E-2'
    if p.startswith('eb1a'): return 'EB-1A'
    if p.startswith('eb2'): return 'EB-2 NIW'
    if p.startswith('h1b'): return 'H-1B'
    if p.startswith('l1a'): return 'L-1A'
    if p.startswith('o1'): return 'O-1A'
    if 'xiaotian liu' in p: return 'EB-1A'
    if 'waqar' in p: return 'Financial Projections'
    return 'EB-2 NIW'
def dtype(rel):
    p=os.path.basename(rel).lower(); full=rel.lower()
    if p.startswith('e-2 treaty investor visa cover letter'): return 'Cover Letter & Exhibit Index'
    if 'rfe' in p or 'request for evidence' in p or '/rfe response/' in full: return 'RFE Supporting Document'
    if 'expert' in p: return 'Expert Opinion Letter'
    if 'declaration' in p: return 'Declaration'
    if 'recommendation' in p or 'letter in support of' in p or 'letter of recommendation' in p or 'addendum' in p or '/lor/' in full: return 'Recommendation Letter'
    if 'personal statement' in p or 'personal statemant' in p: return 'Personal Statement'
    if 'endeavor' in p: return 'Proposed Endeavor Statement'
    if 'exhibit index' in p or 'mapping' in p or 'roadmap' in p or 'summary of evidence' in p: return 'Evidence Index'
    if 'support letter' in p: return 'Petition Support Letter'
    if 'petition' in p or 'dossier' in p: return 'Petition Letter'
    if 'business plan' in p or p.endswith('plan.pdf') or 'plan for' in p or 'plan in support' in p: return 'Business Plan'
    if 'cover letter' in p: return 'Cover Letter'
    if 'sonmez consulting' in p: return 'Company Overview'
    return 'Supporting Plan'
items=[]; seen=set()
allf=[]
for dp,_,fs in os.walk(ROOT):
    for f in fs:
        rel=os.path.relpath(os.path.join(dp,f),ROOT)
        if not f.lower().endswith(('.pdf','.docx')): continue
        if any(rel.startswith(x) for x in ('Approval Notice','Testimonials')): continue
        if f in EXCLUDE_NAMES: continue
        allf.append(rel)
pdfstems={os.path.splitext(r)[0] for r in allf if r.lower().endswith('.pdf')}
n=0
for rel in sorted(allf):
    stem,ext=os.path.splitext(rel)
    if ext.lower()=='.docx' and stem in pdfstems: continue   # prefer the PDF twin
    n+=1; sid=f'{n:03d}'
    shutil.copy(os.path.join(ROOT,rel), f'src/{sid}{ext.lower()}')
    items.append(dict(sid=sid, rel=rel, ext=ext.lower(), category=category(rel), type=dtype(rel)))
json.dump(items,open('manifest.json','w'),indent=1,ensure_ascii=False)
from collections import Counter
print(len(items),'documents'); print(Counter(i['category'] for i in items)); print(Counter(i['type'] for i in items))
