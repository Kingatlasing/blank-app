import sys,json;sys.path.insert(0,'/root/oua/x');sys.path.insert(0,'/root/ou2/x')
import pooldec2
from pooldec2 import *
from tparse import statements
from ou3d import wad
pooldec2.solve2=pooldec2.solve3
def dec(wn,k,out):
    c=wad(wn)[k];m,P,b,kk=solve_ing(c,beam=48)
    t=text(c,{a:(v if v is not None else '?dup') for a,v in m.items()})
    open('/root/oua/dec_%s.txt'%out,'w').write(t)
    S=statements(t)
    json.dump([dict(v=v,base=b,store=s) for v,b,s in S],open('/root/oua/dec_%s.json'%out,'w'),indent=1,default=str)
    return t,S
if __name__=='__main__':
    for k,nm in [((93,2),'restaurant_defs'),((93,1),'restaurant_front_defs'),((93,0),'spice_costs'),((93,12),'assistant_costs'),((93,10),'mystery_gift'),((93,11),'fortifiedchefmenu')]:
        t,S=dec('Android.wad',k,nm);print(nm,len(S))
