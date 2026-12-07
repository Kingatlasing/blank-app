import sys,re,json;sys.path.insert(0,'/root/oua/x')
from pooldec2 import *
from ou3d import wad
L=wad('Android.wad');out={}
for k,nm in [((93,4),'mexican'),((93,5),'italian'),((93,9),'asian'),((93,3),'worldclass'),((93,8),'diner'),((93,7),'fastfood'),((93,6),'fortified_chef')]:
    c=L[k];m,P,b,kk=solve2(c)
    t=text(c,{a:(v if v is not None else '?dup') for a,v in m.items()})
    open('/root/oua/rec_%s.txt'%nm,'w').write(t)
    out[nm]=t
    print(nm,b,kk,len(P),' | '.join(re.findall(r"'name' '([^']*)'", t)))
