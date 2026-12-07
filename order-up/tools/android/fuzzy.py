import json,re
N=json.load(open('/root/oua/android_names.json'))
BASES={}
for k,v in N.items():
    if k.endswith('.model.adr'): BASES.setdefault(k.split('/')[-1][:-10].lower(),tuple(v[0]))
VERBS=r'_(saute|fry|bake|boil|cook|steam|dice|slice|grate|drop|done|part\d|toss|mash|dredge|pour|spread|crush|cut|fold|grill|carve|roll|filet|stamp|leaf|chop|mix)$'
def core(n):
    c=n.lower()
    for _ in range(3): c=re.sub(VERBS,'',c)
    return c
def match(n,prep=None):
    c=core(n).replace('_','');verb=(prep or '')
    if len(c)<3: return []
    cands=[b for b in BASES if c in b.replace('_','') and not b.startswith(('icon','ped_','ac_','ui_'))]
    if not cands:
        toks=[t for t in core(n).split('_') if len(t)>3]
        cands=[b for b in BASES if toks and all(t in b for t in toks) and not b.startswith(('icon','ped_','ac_'))]
    def sc(b):
        s=0
        if verb and verb in b: s+=3
        if verb=='fry' and any(x in b for x in('cooked','raw','burnt')): s+=2
        if 'cooked' in b: s+=1
        s-=len(b)*0.01
        return -s
    return sorted(cands,key=sc)
if __name__=='__main__':
    import sys
    miss=set()
    for r in ['mexican','italian','asian','worldclass','diner']:
        d=json.load(open('/root/ou2/game/rest/%s.json'%r))
        for k,v in d['ing'].items():
            if not v['models']: miss.add((k,v['prep']))
    ok=0
    for k,p in sorted(miss):
        m=match(k,p);ok+=bool(m);print(k,p,'->',m[:4])
    print(ok,len(miss))
