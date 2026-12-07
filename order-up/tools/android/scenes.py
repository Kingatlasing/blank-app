import sys,re,json;sys.path.insert(0,'/root/oua/x')
from aou3d import *
import scene
SKIP=re.compile(r'(?i)^(shadow|shadows_|.*lighthotspot|downgrade_|.*divinelight)')
SC={'mex_kitchen':(31,46),'mex_front':(30,4),'ita_kitchen':(33,55),'ita_front':(32,5),'asi_kitchen':(40,57),'asi_front':(39,4),
    'wc_kitchen':(29,44),'wc_front':(28,5),'fort_stage':(34,97),'din_kitchen':(38,48),'din_front':(37,5),'ff_kitchen':(35,39)}
L=wad(AW);res={}
for key,nl in SC.items():
    Dd=(nl[0],);N=scene.nodes(L[nl]);best=None
    for p,c in L.items():
        if p[:-1]!=Dd or c[:4].hex() not in('00000000','01000000') or len(c)<20000: continue
        R=scene.records(c,N)
        if R and (best is None or len(R)>best[0]): best=(len(R),p)
    if not best: print(key,'no leaf');continue
    try:
        out,mats,i=scene.placed(AW,Dd,best[1],nl)
    except Exception as e: print(key,'ERR',e);continue
    keep=[]
    for k,ps in out:
        if SKIP.match(k[0].strip()): continue
        for p in ps:
            if p.get('notex'): p['mat']=None
            if p['C'][:,3].mean()<8: p['C'][:,3]=255
        keep.append(((k[0].strip(),k[1]),ps))
    write_glb(keep,mats,'/root/oua/glb/%s.glb'%key)
    res[key]=dict(leaf=best[1],placed=i,kept=len(keep),nodes={n.strip():dict(pos=list(v['pos']),q=list(v['q']),s=list(v['s'])) for n,v in N.items()})
    print(key,best,i,len(keep))
json.dump(res,open('/root/oua/glb/scenes.json','w'))
