import sys,zlib,json,re;sys.path.insert(0,'/root/ou')
from w import *
H=lambda s:(~zlib.crc32(s.lower().encode()))&0xffffffff
d=open('/root/ou/pkg/Android.wad','rb').read();L=leaves3(d)
hs={}
for p,b,s,h,c in L:
    if h: hs.setdefault(h,[]).append(p)
f=json.load(open('/root/oua/android_names.json'))
dirs=set()
for k in f:
    parts=k.split('/');dirs.add('/'.join(parts[:-1]))
words=set()
import glob
for fn in glob.glob('/root/ou2/scripts/*.txt')+glob.glob('/root/oua/*.txt'):
    for t in re.findall(r"'([A-Za-z0-9_\-]{2,60})'",open(fn,errors='ignore').read()): words.add(t.lower())
for p,b,s,h,c in L:
    if b'MLSC' in c[:16]:
        k=c.find(b'<module>\x00')
        for x in c[k:].split(b'\x00'):
            t=x.decode('latin1').lower()
            if re.fullmatch(r'[a-z0-9_\-]{2,60}',t): words.add(t)
# also every word suffixed with states
st=['raw','cooked','burnt','burned','partial','prepared','done','perfect','finished','1','2','3','4','01','02','03','04','part1','part2','part3','part4','empty','full','closed','open','idle','start','end']
W=set(words)|{w+'_'+s for w in words for s in st}
print(len(dirs),len(W))
new=0
for dd in dirs:
    for w in W:
        for suf in ('.model.adr','.textures.adr'):
            pth=dd+'/'+w+suf;x=H(pth)
            if x in hs and pth not in f: f[pth]=hs[x];new+=1
print('new',new,len(f))
json.dump(f,open('/root/oua/android_names.json','w'),indent=0)
