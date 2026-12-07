import sys;sys.path.insert(0,'/root/ou2/x');sys.path.insert(0,'/root/ou2/dec')
from desc import pool
from mtok2 import raw_tokens
from protos import protos
from ftok import toks
from dec3 import text
def fam(t):
    if t in('f','i16') or t is None: return None
    b=int(t,16)
    if not 0x80<=b<=0xbf: return None
    lo=0x80|(b&0x1f)
    if lo in(0x93,0x91,0x95,0x80,0x82,0x90): return 'S'
    if lo==0x94: return 'A'
    return None
def stream(c):
    out=[]
    try:
        for p in protos(c): out+= [(t,v) for _,t,v in toks(p['code'])]
    except Exception: pass
    out+=[(t,v) for _,t,v in raw_tokens(c)]
    return out
def poolmap(c,offS=1,offA=0):
    P=pool(c,True);S=stream(c)
    # store names are interned at the start of their statement
    times={};start=0
    for n,(t,v) in enumerate(S):
        f=fam(t)
        if f and v is not None:
            tm=start if (int(t,16)&0x1f)==0x11 else n
            if (f,v) not in times or tm<times[(f,v)]: times[(f,v)]=tm
        if t=='4d' or t=='0a': start=n+1
    nS=max([v for f,v in times if f=='S'],default=0);nA=max([v for f,v in times if f=='A'],default=-1)
    def fill(f,lo,hi):
        r={};nxt=10**9
        for i in range(hi,lo-1,-1):
            if (f,i) in times: nxt=min(nxt,times[(f,i)])
            r[i]=min(times.get((f,i),nxt),nxt)
        return r
    tS=fill('S',offS,nS);tA=fill('A',offA,nA)
    seq=sorted([(tS[i],0,i,'S') for i in tS]+[(tA[i],1,i,'A') for i in tA])
    # keep each family in index order
    sS=sorted(i for i in tS);sA=sorted(i for i in tA)
    order=[];i=j=0
    while i<len(sS) or j<len(sA):
        a=tS[sS[i]] if i<len(sS) else 1e18; b=tA[sA[j]] if j<len(sA) else 1e18
        if a<=b: order.append(('S',sS[i]));i+=1
        else: order.append(('A',sA[j]));j+=1
    m={}
    for k,key in enumerate(order): m[key]=P[3+k] if 3+k<len(P) else '?'
    return m,P
if __name__=='__main__':
    from ou3d import wad
    c=wad(sys.argv[1])[eval(sys.argv[2])]
    m,P=poolmap(c);print(len(P),len(m))
    print(text(c,m)[:int(sys.argv[3]) if len(sys.argv)>3 else 4000])
import pickle,glob
from mtok2 import raw_tokens as _rt
def keyslots(c):
    T=_rt(c);ks=[]
    for i in range(len(T)-2):
        t=T[i][1]
        if t in('93','b3') and T[i+2][1]=='50': ks.append(T[i][2])
        elif t in('93','b3') and T[i+1][1]=='96' and i+3<len(T) and T[i+3][1]=='50': ks.append(T[i][2])
    return ks
KNOWN=set()
for f in ['/root/ou2/scripts/Chef_12-2_recipe_fastfood_defs_iph.map.pkl','/root/ou2/scripts/Chef_12-1_recipe_fortified_chef_defs_iph.map.pkl']:
    pass
def build_known():
    from ou3d import wad
    for wn,k,mp in [('Chef.wad',(12,2),'/root/ou2/scripts/Chef_12-2_recipe_fastfood_defs_iph.map.pkl')]:
        c=wad(wn)[k];m=pickle.load(open(mp,'rb'))
        for v in keyslots(c):
            s=m.get(('S',v))
            if s: KNOWN.add(s)
def poolmap_dup(c,dupA):
    """like poolmap but A indices in dupA take no pool slot"""
    m,P=poolmap(c)
    return m,P
def assign(c,dupA):
    P=pool(c,True);S=stream(c);times={};start=0
    for n,(t,v) in enumerate(S):
        f=fam(t)
        if f and v is not None:
            tm=start if (int(t,16)&0x1f)==0x11 else n
            if (f,v) not in times or tm<times[(f,v)]: times[(f,v)]=tm
        if t in('4d','0a'): start=n+1
    nS=max([v for f,v in times if f=='S'],default=0);nA=max([v for f,v in times if f=='A'],default=-1)
    def fill(f,lo,hi):
        r={};nxt=10**9
        for i in range(hi,lo-1,-1):
            if (f,i) in times: nxt=min(nxt,times[(f,i)])
            r[i]=min(times.get((f,i),nxt),nxt)
        return r
    tS=fill('S',1,nS);tA=fill('A',0,nA)
    sS=sorted(tS);sA=sorted(tA);order=[];i=j=0
    while i<len(sS) or j<len(sA):
        a=tS[sS[i]] if i<len(sS) else 1e18; b=tA[sA[j]] if j<len(sA) else 1e18
        if a<=b: order.append(('S',sS[i]));i+=1
        else: order.append(('A',sA[j]));j+=1
    m={};k=3
    for key in order:
        if key[0]=='A' and key[1] in dupA: m[key]=None;continue
        m[key]=P[k] if k<len(P) else '?';k+=1
    return m,P,order
def score(c,m,ks):
    return sum(1 for v in ks if m.get(('S',v)) in KNOWN)
def solve(c):
    if not KNOWN: build_known()
    ks=keyslots(c);dup=set()
    m,P,order=assign(c,dup);best=score(c,m,ks)
    for key in order:
        if key[0]!='A': continue
        d2=dup|{key[1]};m2,_,_=assign(c,d2);s2=score(c,m2,ks)
        if s2>best: dup=d2;best=s2;m=m2
    # dup A strings: reuse an earlier string; prefer one equal ignoring case to a recent S value
    for (f,v),s in list(m.items()):
        if s is None: m[(f,v)]='?dup'
    return m,P,best,len(ks)
from mtok2 import raw_tokens as _rt2
VAL={'name':lambda s:not s.startswith(('str:','icon','picture')),'displayname':lambda s:s.startswith('str:'),
     'display_long_name':lambda s:s.startswith('str:'),'meal_icon':lambda s:s.startswith('icon'),'ticket_icon':lambda s:s.startswith('picture')}
def pairs(c):
    T=_rt2(c);out=[]
    for i in range(len(T)-2):
        if T[i][1] in('93','b3') and T[i+2][1]=='50' and T[i+1][1] in('93','b3','94','b4'):
            out.append((T[i][2],('S' if T[i+1][1] in('93','b3') else 'A'),T[i+1][2]))
    return out
def score(c,m,ks):
    s=sum(1 for v in ks if m.get(('S',v)) in KNOWN)
    for k,f,v in pairs(c):
        kk=m.get(('S',k));vv=m.get((f,v))
        if vv is None: continue
        if kk in VAL: s+=2 if VAL[kk](vv) else -2
        if kk=='model_variation' and (vv.startswith(('str:','icon','picture'))): s-=3
    return s
def solve2(c,beam=64,dpen=1.5):
    if not KNOWN: build_known()
    P=pool(c,True)
    _,_,order=assign(c,set())
    ks=set(keyslots(c));PR=pairs(c)
    bykey={}
    for k,f,v in PR:
        bykey.setdefault(('S',k),[]).append((('S',k),(f,v)))
        bykey.setdefault((f,v),[]).append((('S',k),(f,v)))
    KS={('S',v) for v in ks}
    def local(m,key,val):
        s=0
        if key in KS and val is not None: s+=1 if val in KNOWN else -0.5
        for kk,vv in bykey.get(key,[]):
            a=val if kk==key else m.get(kk,'#');b=val if vv==key else m.get(vv,'#')
            if a=='#' or b=='#' or a is None or b is None: continue
            if a in VAL: s+=2 if VAL[a](b) else -2
            if a=='model_variation' and b.startswith(('str:','icon','picture')): s-=3
            if a=='model_category' and '/' not in b: s-=2
        return s
    states=[(0.0,3,{})]
    for key in order:
        nxt=[]
        for sc,k,m in states:
            if k<len(P):
                m2=dict(m);m2[key]=P[k];nxt.append((sc+local(m,key,P[k]),k+1,m2))
            m3=dict(m);m3[key]=None;nxt.append((sc-(dpen if key[0]=='A' else 6)+local(m,key,None),k,m3))
        nxt.sort(key=lambda x:-x[0]);states=[];seen=set()
        for st in nxt:
            if st[1] in seen: continue
            seen.add(st[1]);states.append(st)
            if len(states)>=beam: break
    sc,k,m=states[0]
    return m,P,sc,k
def solve_ing(c,beam=48):
    import desc
    KNOWN.update(desc.KEYSET);KNOWN.update(['preparation_name','ticket_icon_unprepared','ticket_icon_prepared','drag_icon_unprepared','drag_icon_prepared','start_position','assetlists','vessel','utensils','spices','burner','state_default','state_idle','minigame','gesture','sfx','timer_display','cooking_time','burn_time','temperature'])
    VAL.update({'preparation_name':lambda s:s.startswith('str:'),'ticket_icon_unprepared':lambda s:s.startswith('icon'),'ticket_icon_prepared':lambda s:s.startswith('icon'),
       'drag_icon_unprepared':lambda s:s.startswith('icon'),'drag_icon_prepared':lambda s:s.startswith('icon'),'file':lambda s:s.startswith('fsm/'),
       'name':lambda s:bool(s) and not s.startswith(('str:','icon','picture','assetlist','fsm/')) and '/' not in s,
       'vessel':lambda s:not s.startswith(('str:','icon','assetlist','fsm/')),'next':lambda s:not s.startswith(('str:','icon','fsm/'))})
    return solve2(c,beam=beam)
def solve3(c,beam=64,dpen=1.5,sdup=False,empty=None):
    """beam over take/dup; S dups disallowed unless sdup"""
    if not KNOWN: build_known()
    P=pool(c,True)
    _,_,order=assign(c,set())
    ks=set(keyslots(c));PR=pairs(c)
    bykey={}
    for k,f,v in PR:
        bykey.setdefault(('S',k),[]).append((('S',k),(f,v)))
        bykey.setdefault((f,v),[]).append((('S',k),(f,v)))
    KS={('S',v) for v in ks}
    def local(m,key,val):
        s=0
        if key in KS and val is not None: s+=1 if val in KNOWN else -0.5
        for kk,vv in bykey.get(key,[]):
            a=val if kk==key else m.get(kk,'#');b=val if vv==key else m.get(vv,'#')
            if a=='#' or b=='#' or a is None or b is None: continue
            if a in VAL: s+=2 if VAL[a](b) else -2
        return s
    states=[(0.0,3,{})]
    for key in order:
        nxt=[]
        for sc,k,m in states:
            if k<len(P) and not (empty is not None and key==('S',empty)):
                m2=dict(m);m2[key]=P[k];nxt.append((sc+local(m,key,P[k]),k+1,m2))
            if key[0]=='A' or sdup:
                m3=dict(m);m3[key]=None;nxt.append((sc-dpen+local(m,key,None),k,m3))
            if key[0]=='S' and '' not in m.values() and P[1]=='' and (empty is None or key==('S',empty)):
                m4=dict(m);m4[key]='';nxt.append((sc-0.5+local(m,key,''),k,m4))
        nxt.sort(key=lambda x:-x[0]);states=[];seen=set()
        for st in nxt:
            sig=(st[1],'' in st[2].values())
            if sig in seen: continue
            seen.add(sig);states.append(st)
            if len(states)>=beam: break
    sc,k,m=states[0]
    return m,P,sc,k
