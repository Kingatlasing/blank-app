import sys,re,json;sys.path.insert(0,'/root/oua/x');sys.path.insert(0,'/root/ou2/x')
import numpy as np
from pooldec2 import *
from ou3d import wad
L=wad('Android.wad')
def num(s):
    s=s.strip();neg=s.endswith('neg');s=s.replace('neg','').strip()
    try: v=float(s)
    except: v=0.0
    if s=='0' or s.startswith('98'): v=0.0
    return -v if neg else v
def rot(q,v):
    w,x,y,z=q;q=np.array([x,y,z]);v=np.array(v,float);t=2*np.cross(q,v);return v+w*t+np.cross(q,t)
out={}
for k,c in sorted(L.items()):
    if b'MLSC' not in c[:16] or b'CookingCam' not in c and b'KitchenCam' not in c: continue
    j=c.find(b'<module>');nm=c[j:j+300].split(b'\x00')[2].decode('latin1').split('\\')[-1]
    m,P,b,kk=solve_ing(c)
    t=text(c,{a:(v if v is not None else '?dup') for a,v in m.items()})
    open('/root/oua/scene_%d_%d.txt'%k,'w').write(t)
    cams={}
    for mm in re.finditer(r"'(\w+)' #6 \{ 'obj_class' '(\w*Camera)' = 'pos' #3 NEW #0 (.*?) \) = 'rot' #4 NEW #0 (.*?) \) = 'near_clip' [\d.]+ = 'far_clip' [\d.]+ = 'fov' ([\d.]+)",t):
        p=[num(x) for x in mm.group(3).split(',')[:3]];r=[num(x) for x in mm.group(4).split(',')[:4]]
        d=rot((r[3],r[0],r[1],r[2]),(0,0,1));a=np.array(p)+d*3
        cams[mm.group(1)]=dict(p=[round(x,3) for x in p],a=[round(float(x),3) for x in a],f=float(mm.group(5)))
    out['%d_%d'%k]=dict(name=nm,cams=cams);print(k,nm,len(cams))
json.dump(out,open('/root/oua/cams_all.json','w'))
