import sys,json,os,base64,struct,collections;sys.path.insert(0,'/root/oua/x')
from aou3d import *
I=json.load(open('/root/oua/ingredients.json'));R=json.load(open('/root/oua/recipes_all.json'))
N=json.load(open('/root/oua/android_names.json'))
base={}
for k,v in N.items():
    if k.endswith('.model.adr'): base.setdefault(k.split('/')[-1][:-10].lower(),[]).append(tuple(v[0]))
def combos(d):
    out=[]
    def walk(x):
        if isinstance(x,dict):
            mn=x.get('model_name');mv=x.get('model_variation');an=x.get('animation')
            for a in (mn,an):
                if isinstance(a,str):
                    a=a.lstrip('@')
                    out.append(a.lower())
                    if isinstance(mv,str): out.append((a+'_'+mv.lstrip('@')).lower())
            if isinstance(mv,str): out.append(mv.lstrip('@').lower())
            for vv in x.values(): walk(vv)
        elif isinstance(x,list):
            for y in x: walk(y)
    walk(d.get('object_params',{}));return [o for o in out if o in base]
L=wad(AW)
_mats={}
def folder_mats(fo):
    if fo not in _mats:
        m={}
        for p,c in L.items():
            if p[:-1]==fo and c[:4].hex()=='02000000': m.update(amaterials(c))
        _mats[fo]=m
    return _mats[fo]
def glb2json(src,dst):
    b=open(src,'rb').read();jl=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+jl]);bl=struct.unpack('<I',b[20+jl:24+jl])[0];bin_=b[28+jl:28+jl+bl]
    j['buffers'][0]['uri']='data:application/octet-stream;base64,'+base64.b64encode(bin_).decode();json.dump(j,open(dst,'w'),separators=(',',':'))
def export(name,leaf,out):
    c=L[leaf];parts=mesh_parts(c);B=batches(c);mats=folder_mats(leaf[:-1])
    for pt in parts:
        bid=struct.unpack('<I',c[pt['M']+88:pt['M']+92])[0];mid=B.get(bid);pt['mat']=mid if mid in mats else None
        if pt.get('notex'): pt['mat']=None
        if pt['C'][:,3].mean()<8: pt['C'][:,3]=255
    if not parts: return False
    write_glb([((name,i),[p]) for i,p in enumerate(parts)],mats,'/tmp/claude-0/x.glb');glb2json('/tmp/claude-0/x.glb',out);return True
if __name__=='__main__':
    os.makedirs('/root/oua/game_glb',exist_ok=True)
    need={};per={}
    for rn in ['mexican','italian','asian','worldclass','diner','fortified_chef']:
        for r in R[rn]:
            for k in (r['cook'] or [])+(r['plate'] or []):
                n=k;seen=set()
                while isinstance(n,str) and n in I and n not in seen:
                    seen.add(n);cs=combos(I[n]);per[n]=cs
                    for m in cs: need[m]=base[m][0]
                    n=I[n].get('next')
    ok=0
    for m,leaf in sorted(need.items()):
        try:
            if export(m,leaf,'/root/oua/game_glb/ing_%s.json'%m): ok+=1
        except Exception as e: print('fail',m,leaf,e)
    json.dump(per,open('/root/oua/ing_models.json','w'),indent=0)
    print(len(need),ok)
