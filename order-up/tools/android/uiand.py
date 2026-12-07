import sys,zlib,struct,json,re,glob,os;sys.path.insert(0,'/root/ou');sys.path.insert(0,'/root/oua/x')
from w import *
import numpy as np,texture2ddecoder
from PIL import Image
H=lambda s:(~zlib.crc32(s.encode()))&0xffffffff
d=open('/root/ou/pkg/Android.wad','rb').read();L=leaves3(d);hs={};byc={}
for p,b,s,h,c in L:
    if h: hs[h]=(p,c)
    byc.setdefault((~zlib.crc32(c))&0xffffffff,c)
def etc(X,w,h,bpp):
    c=byc.get(X)
    if c is None: return None
    if bpp==4: return np.asarray(Image.frombytes('RGBA',(w,h),texture2ddecoder.decode_etc1(c[:w*h//2],w,h),'raw','BGRA')).copy()
    return np.frombuffer(c[:w*h*4],np.uint8).reshape(h,w,4).copy()
def decode(c):
    a=struct.unpack('<18I',c[:72])
    col=etc(a[6],a[2],a[3],a[4])
    if col is None: return None
    if a[9]&0x400 and len(c)>=72:
        al=etc(a[15],a[11],a[12],a[13])
        if al is not None:
            if al.shape!=col.shape: al=np.asarray(Image.fromarray(al).resize((col.shape[1],col.shape[0])))
            col[:,:,3]=al[:,:,0]
        else: col[:,:,3]=255
    else: col[:,:,3]=255
    return Image.fromarray(col,'RGBA')
def find(path):
    for v in ('images/%s.img.adr'%path,('images/%s.img.adr'%path).lower()):
        x=H(v)
        if x in hs: return hs[x][1]
    return None
if __name__=='__main__':
    names=set(json.load(open('/root/ou2/x/uifound.json')).values())
    dirs=set(os.path.dirname(n) for n in names)|{''}
    words=set()
    for f in glob.glob('/root/oua/*.txt')+glob.glob('/root/ou2/scripts/*.txt'):
        for t in re.findall(r"'([A-Za-z0-9_/]{3,80})'",open(f,errors='ignore').read()):
            if re.match(r'(?i)(icon|picture|map|ui|bg|btn|button|spice|chef|assistant|upgrade|loading|logo|sticker|news|ticket|happy|grade|star|coin|gold|silver|recipe|menu|title|stamp|badge)',t.split('/')[-1]): words.add(t)
    for n in names: words.add(n)
    cands=set(names)
    for w in words:
        if '/' in w: cands.add(w)
        b=w.split('/')[-1]
        for dd in dirs: cands.add((dd+'/' if dd else '')+b)
    print('cands',len(cands))
    out='/root/oua/ui_android';os.makedirs(out,exist_ok=True);found={}
    for n in cands:
        c=find(n)
        if c is None or len(c)<72: continue
        b=os.path.basename(n)
        if b.lower() in found: continue
        try: im=decode(c)
        except Exception as e: continue
        if im is None: continue
        im.save('%s/%s.webp'%(out,b.lower()),quality=88);found[b.lower()]=n
    json.dump(found,open('/root/oua/ui_android.json','w'),indent=0);print('saved',len(found))
