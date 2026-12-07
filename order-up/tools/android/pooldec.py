import sys;sys.path.insert(0,'/root/ou2/x')
from desc import pool,events
from dec3 import text
SF=('93','b3','91','b1','95','b5','80','a0','82','a2','90','b0')
def poolmap(c):
    P=pool(c,True);T,ev=events(c)
    first={}
    for n,(_,t,v) in enumerate(T):
        if v is None: continue
        f='S' if t in SF else 'A' if t in('94','b4') else None
        if f and (f,v) not in first: first[(f,v)]=n
    nS=max([v for f,v in first if f=='S'],default=0);nA=max([v for f,v in first if f=='A'],default=-1)
    # S numbering starts at 1 (index 0 = module name?), A at 0
    Sidx=list(range(1,nS+1));Aidx=list(range(0,nA+1))
    # merge by first-use time; unseen indices (function-body only) are placed right after their predecessor
    def tm(f,i,prev): return first.get((f,i),prev)
    seq=[];ps=pa=-1;i=j=0
    while i<len(Sidx) or j<len(Aidx):
        ts=tm('S',Sidx[i],ps) if i<len(Sidx) else 1e18
        ta=tm('A',Aidx[j],pa) if j<len(Aidx) else 1e18
        if ts<=ta: seq.append(('S',Sidx[i]));ps=ts;i+=1
        else: seq.append(('A',Aidx[j]));pa=ta;j+=1
    m={}
    for k,key in enumerate(seq):
        m[key]=P[3+k] if 3+k<len(P) else '?'
    return m,P
if __name__=='__main__':
    from ou3d import wad
    c=wad(sys.argv[1])[eval(sys.argv[2])]
    m,P=poolmap(c);print(len(P),len(m))
    print(text(c,m)[:int(sys.argv[3]) if len(sys.argv)>3 else 4000])
