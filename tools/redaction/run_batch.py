import sys, json, time, warnings; warnings.filterwarnings('ignore')
sys.path.insert(0,'.')
import engine
m=json.load(open('./manifest.json'))
a,b=int(sys.argv[1]),int(sys.argv[2]); out='./out'
t0=time.time(); res={}
for it in m[a:b]:
    if it['rel'].endswith('L1 Visa Excavation Business Plan.pdf'): continue   # anonymized "Company XYZ" plan handled separately
    try: r=engine.process(it,out)
    except Exception as e: r=dict(sid=it['sid'],error=str(e))
    res[it['sid']]=r
    print(it['sid'], (r or {}).get('nred'), (r or {}).get('error',''), flush=True)
json.dump(res,open(f'./out_res_{a}.json','w'))
print('batch done',round(time.time()-t0),'s')
