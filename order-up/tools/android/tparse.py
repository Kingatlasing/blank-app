import re
TOK=re.compile(r"@?'(?:[^'\\]|\\.)*'|\S+")
class Px:
    def __init__(s,t): s.T=TOK.findall(t);s.i=0
    def peek(s,o=0): return s.T[s.i+o] if s.i+o<len(s.T) else None
    def nx(s): v=s.T[s.i];s.i+=1;return v
    def value(s):
        t=s.nx()
        if t.startswith("'") or t.startswith("@'"):
            v=t[t.index("'")+1:-1]
            if t.startswith('@'): v='@'+v
        elif t.startswith('#') and s.peek()=='{':
            n=int(t[1:]);s.nx();v={}
            for _ in range(n):
                if s.peek()=='=': s.nx();continue
                k=s.value();val=s.value()
                if s.peek()=='=': s.nx()
                v[str(k)]=val
        elif t.startswith('#') and s.peek()=='NEW':
            s.nx();s.nx();v=[]
            while s.peek() not in (')',None):
                v.append(s.value())
                if s.peek()==',': s.nx()
            s.nx()
        elif t.startswith('#'): v=int(t[1:])
        elif t=='true': v=True
        elif t=='false': v=False
        elif re.fullmatch(r'97\.\d+',t): v=int(t.split('.')[1])
        elif re.fullmatch(r'-?[\d.]+(e-?\d+)?',t): v=float(t)
        else: v='?'+t
        while s.peek()=='neg':
            s.nx()
            if isinstance(v,(int,float)): v=-v
        return v
def statements(t):
    out=[];p=Px(t)
    while p.i<len(p.T):
        st=p.i
        try:
            v=p.value();base=None
            # optional inherit
            if p.peek() and re.fullmatch(r'[9b]5\.\d+',p.peek() or '') and p.peek(1)=='3c': base=p.nx();p.nx()
            while p.peek() and not re.fullmatch(r'[9b]1\.\d+',p.peek()): p.nx()
            store=p.nx() if p.peek() else None
            while p.peek() in ('02','4d'): p.nx()
            out.append((v,base,store))
        except Exception as e:
            p.i=st+1
    return out
