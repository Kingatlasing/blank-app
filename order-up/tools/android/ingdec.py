import sys,json;sys.path.insert(0,'/root/oua/x');sys.path.insert(0,'/root/ou2/x')
import pooldec2
from pooldec2 import *
from tparse import statements
from ou3d import wad
import collections
pooldec2.solve2=lambda c,beam=64:pooldec2.solve3(c,beam=beam,empty=24)
c=wad('Chef.wad')[(356,)]
m,P,b,k=solve_ing(c,beam=64)
# A dups: use the most common A value seen for the same key elsewhere
t=text(c,{a:(v if v is not None else '?dup') for a,v in m.items()})
open('/root/oua/ing3.txt','w').write(t)
S=statements(t);ing={}
for v,base,store in S:
    if isinstance(v,dict) and 'name' in v: ing[v['name']]=dict(v,_base=base)
print(len(S),len(ing))
print(json.dumps(ing.get('default'))[:500])
json.dump(ing,open('/root/oua/ingredients.json','w'),indent=1)
