import sys,json,os,shutil;sys.path.insert(0,'/root/oua/x')
from ingexp import *
N=json.load(open('/root/oua/android_names.json'))
named=set(tuple(p) for k,v in N.items() if k.endswith('.model.adr') for p in v)
out=[]
for fo in (51,55,82,23,66):
    for k,c in sorted(L.items()):
        if k[:-1]==(fo,) and c[:4].hex() in('00000000','01000000') and k not in named:
            nm='u_%d_%d'%k
            try:
                if export(nm,k,'/root/oua/game_glb/ing_%s.json'%nm): shutil.copy('/tmp/claude-0/x.glb','/root/ou2/view/%s.glb'%nm);out.append(nm)
            except Exception as e: print('fail',k,e)
json.dump(out,open('/root/oua/unnamed.json','w'));print(len(out))
