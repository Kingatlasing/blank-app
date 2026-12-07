# Android port of the ou3d exporter: ETC1 textures with separate alpha (material id+1, fmt|0x400, red channel)
import sys,struct,zlib,pickle,io
sys.path.insert(0,'/root/ou2/x');sys.path.insert(0,'/root/oua/t')
import numpy as np
import ou3d
from ou3d import *
from PIL import Image
import texture2ddecoder
M32=0xffffffff;ci=lambda b:(~zlib.crc32(b))&M32
AW='Android.wad'
def amatrefs(c):
    out=[]
    for i in range(0,len(c)-43,4):
        a=struct.unpack('<11I',c[i:i+44])
        if a[2]==0x24 and a[8]==1 and a[5] in (8,16,32,64,128,256,512,1024,2048) and a[6] in (8,16,32,64,128,256,512,1024,2048) and 0<a[10]<20000000:
            out.append(dict(fmt=a[3],w=a[5],h=a[6],bpp=a[7],X=a[9],size=a[10]))
    return out
_BYC=None;_AM=None
def byc():
    global _BYC
    if _BYC is None:
        _BYC={}
        for p,c in wad(AW).items(): _BYC.setdefault(ci(c),c)
    return _BYC
def allmats():
    global _AM
    if _AM is None:
        _AM={}
        for p,c in wad(AW).items():
            if c[:4].hex()!='02000000': continue
            try:
                n=struct.unpack('<I',c[4:8])[0];o=8
                for i in range(n):
                    mid,sz=struct.unpack('<2I',c[o:o+8]);e=c[o:o+8+sz];_AM.setdefault(mid,(amatrefs(e),e));o+=8+sz
            except Exception: pass
    return _AM
def decode1(r):
    c=byc().get(r['X'])
    if c is None: return None
    w,h=r['w'],r['h']
    if r['bpp']==4: return Image.frombytes('RGBA',(w,h),texture2ddecoder.decode_etc1(c[:w*h//2],w,h),'raw','BGRA')
    return Image.frombytes('RGBA',(w,h),c[:w*h*4])
def amaterials(c):
    AM=allmats();out={}
    n=struct.unpack('<I',c[4:8])[0];o=8
    for i in range(n):
        mid,sz=struct.unpack('<2I',c[o:o+8]);e=c[o:o+8+sz];rs=amatrefs(e)
        tex=None
        if rs and not rs[0]['fmt']&0x400:
            al=AM.get((mid+1)&M32);ar=None
            if al and al[0] and al[0][0]['fmt']&0x400: ar=al[0][0]
            tex=('A',rs[0],ar)
        out[mid]={'tex':tex,'frames':rs,'flags':struct.unpack('<12I',e[8:56]) if len(e)>=56 else ()}
        o+=8+sz
    return out
def atexture(tag,r,ar):
    im=decode1(r)
    if im is None: return None
    if ar:
        a=decode1(ar)
        if a is not None:
            if a.size!=im.size: a=a.resize(im.size)
            arr=np.asarray(im).copy();arr[:,:,3]=np.asarray(a)[:,:,0];im=Image.fromarray(arr,'RGBA')
    elif r['bpp']==4:
        arr=np.asarray(im).copy();arr[:,:,3]=255;im=Image.fromarray(arr,'RGBA')
    return im
ou3d.materials=amaterials;ou3d.texture=atexture
materials=amaterials;texture=atexture
D=40
def asubmeshes(c):
    out=[];i=0
    while True:
        i=min([j for j in (c.find(b'\x40\x9d\x00\x00',i),c.find(b'\x40\x9c\x00\x00',i)) if j>=0],default=-1)
        if i<0: break
        M=i;i+=4
        if M+300>len(c): break
        tri,nv,ni=struct.unpack('<3I',c[M+4:M+16])
        if not(0<nv<70000 and 0<ni<300000): continue
        sc=struct.unpack('<4f',c[M+236:M+252])
        if abs(sc[3]-1)>1e-3: continue
        out.append(dict(M=M,tri=tri,nv=nv,ni=ni,vs=M+284))
    return out
def mesh_parts(c):
    parts=[]
    for s in asubmeshes(c):
        st=find_stride(c,s)
        if not st: continue
        M=s['M'];f=struct.unpack('<12f',c[M+236:M+284])
        buf=np.frombuffer(c[s['vs']:s['vs']+s['nv']*st],dtype=np.uint8).reshape(-1,st)
        P=buf[:,0:6].copy().view('<i2').astype(np.float32)*np.array(f[0:3],np.float32)+np.array(f[4:7],np.float32)
        if c[M+1]==0x9c:
            UV=np.zeros((len(P),2),np.float32);col=buf[:,st-4:st].copy()
        else:
            UV=buf[:,st-4:st].copy().view('<i2').astype(np.float32)*np.array(f[8:10],np.float32)+np.array(f[10:12],np.float32)
            col=buf[:,st-8:st-4].copy()
        ix=s['vs']+s['nv']*st
        I=np.frombuffer(c[ix:ix+s['ni']*2],dtype='<u2')
        T=np.array(strip2tri(list(I)),dtype=np.uint32).reshape(-1,3)
        parts.append(dict(P=P,UV=UV,C=col,T=T,M=M,stride=st,notex=c[M+1]==0x9c))
    return parts
def dir_objects(wn,Dd,mats_extra=None):
    L=wad(wn);mats={}
    for p,c in L.items():
        if c[:4].hex()=='02000000' and (Dd is None or p[:-1]==Dd): mats.update(amaterials(c))
    if mats_extra: mats.update(mats_extra)
    objs=[]
    for p in sorted(L):
        c=L[p]
        if (Dd is not None and p[:-1]!=Dd) or c[:4].hex() not in('00000000','01000000'): continue
        parts=mesh_parts(c)
        if not parts: continue
        B=batches(c)
        for pt in parts:
            bid=struct.unpack('<I',c[pt['M']+88:pt['M']+92])[0]
            mid=B.get(bid);pt['mat']=mid if mid in mats else None;pt['bid']=bid
        objs.append((p,parts))
    return objs,mats
ou3d.mesh_parts=mesh_parts;ou3d.dir_objects=dir_objects
def find_stride(c,s):
    vs,nv,ni=s['vs'],s['nv'],s['ni'];best=None
    M=s['M'];f=struct.unpack('<12f',c[M+236:M+284])
    for st in (12,16,20,24,28,32,36,40,44,48,52,56,64):
        ix=vs+nv*st
        if ix+ni*2>len(c): continue
        I=np.frombuffer(c[ix:ix+ni*2],dtype='<u2')
        if len(I)<3 or I.max()>=nv: continue
        if len(np.unique(I))<nv*0.9: continue
        buf=np.frombuffer(c[vs:vs+nv*st],dtype=np.uint8).reshape(-1,st)
        P=buf[:,0:6].copy().view('<i2').astype(np.float32)
        T=np.array(strip2tri(list(I[:3000])),dtype=np.int64).reshape(-1,3)
        if len(T)==0: continue
        e=np.linalg.norm(P[T[:,0]]-P[T[:,1]],axis=1).mean()/(np.ptp(P,0).max()+1)
        if best is None or e<best[0]: best=(e,st)
    return best[1] if best else None
def vfmt(c,M):
    a=c[M+28];b=c[M+30];ex=(12+4*a) if a else 0
    return 12+4*b+ex, 8+ex, b
def find_stride(c,s):
    return vfmt(c,s['M'])[0]
def mesh_parts(c):
    parts=[]
    for s in asubmeshes(c):
        M=s['M'];st,co,nb=vfmt(c,M);f=struct.unpack('<12f',c[M+236:M+284])
        if s['vs']+s['nv']*st+s['ni']*2>len(c): continue
        buf=np.frombuffer(c[s['vs']:s['vs']+s['nv']*st],dtype=np.uint8).reshape(-1,st)
        P=buf[:,0:6].copy().view('<i2').astype(np.float32)*np.array(f[0:3],np.float32)+np.array(f[4:7],np.float32)
        col=buf[:,co:co+4].copy()
        if nb: UV=buf[:,co+4:co+8].copy().view('<i2').astype(np.float32)*np.array(f[8:10],np.float32)+np.array(f[10:12],np.float32)
        else: UV=np.zeros((len(P),2),np.float32)
        ix=s['vs']+s['nv']*st
        I=np.frombuffer(c[ix:ix+s['ni']*2],dtype='<u2')
        if len(I) and I.max()>=len(P): continue
        T=np.array(strip2tri(list(I)),dtype=np.uint32).reshape(-1,3)
        parts.append(dict(P=P,UV=UV,C=col,T=T,M=M,stride=st,notex=nb==0))
    return parts
ou3d.mesh_parts=mesh_parts
import scene as _scene
def placed(wn,Dd,leaf,nlleaf,skip=()):
    objs,mats=dir_objects(wn,Dd)
    L=wad(wn);c=L[leaf];N=_scene.nodes(L[nlleaf]);R=_scene.records(c,N)
    parts=dict(objs)[leaf];out=[];i=0;used=0
    for r in R:
        bmin=np.array(r['bmin']);bmax=np.array(r['bmax']);hit=None
        for j in range(i,min(i+8,len(parts)-r['cnt']+1)):
            U=np.concatenate([np.array(q['P']) for q in parts[j:j+r['cnt']]])
            if np.abs(U.min(0)-bmin).max()<0.1 and np.abs(U.max(0)-bmax).max()<0.1: hit=j;break
        if hit is None: continue
        i=hit;n=N[r['name']]
        for k in range(r['cnt']):
            p=parts[i];P=np.array(p['P'])*np.array(n['s'])
            p['P']=_scene.qrot(n['q'],P)+np.array(n['pos']);p['node']=r['name']
            out.append(((r['name'],k),[p]));i+=1;used+=1
    return out,mats,used
_scene.placed=placed
