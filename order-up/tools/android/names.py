import sys,zlib,re,json,itertools;sys.path.insert(0,'/root/ou');sys.path.insert(0,'/root/ou2/x')
from w import *
H=lambda s:(~zlib.crc32(s.lower().encode()))&0xffffffff
d=open('/root/ou/pkg/Android.wad','rb').read();L=leaves3(d)
hs={}
for p,b,s,h,c in L:
    if h: hs.setdefault(h,[]).append(p)
# every string in every script (iOS + Android), split into tokens
words=set()
import glob
for wn in ['Android.wad','Chef.wad','Diner.wad','Common_v2.wad']:
    try: LL=leaves3(open('/root/ou/pkg/'+wn,'rb').read())
    except Exception: continue
    for p,b,s,h,c in LL:
        if b'MLSC' in c[:16]:
            k=c.find(b'<module>\x00')
            for x in c[k:].split(b'\x00'):
                try: t=x.decode('ascii')
                except: continue
                if 0<len(t)<80: words.add(t)
for f in glob.glob('/root/ou2/scripts/*.txt')+glob.glob('/root/oua/*.txt'):
    for t in re.findall(r"'([A-Za-z0-9_/.\-]{2,80})'",open(f,errors='ignore').read()): words.add(t)
print('words',len(words))
base=set()
for w in words:
    w=w.strip('/')
    base.add(w)
    for part in re.split(r'[/]',w): base.add(part)
states=['','raw','cooked','burnt','burned','partial','prepared','sliced','diced','chopped','whole','done','perfect','batter','grated','julienned','dice','slice','chop','mashed','leafed','fried','boiled','steamed','minced','shredded','rolled','folded','open','closed','empty','full']
found={}
def tryp(path):
    for suf in ('.model.adr','.textures.adr','.anim.adr','.skel.adr'):
        x=H(path+suf)
        if x in hs: found[path+suf]=hs[x]
tops=['models/ingredients','models/mapobjects/dishes','models/utensils','models/vessels','models/mapobjects','models/props','models/characters','models/ui']
for w in base:
    if '/' in w and w.startswith('models'):
        tryp(w)
    tryp('models/'+w)
    for t in tops:
        tryp(t+'/'+w+'/'+w)
        tryp(t+'/'+w)
        for s in states:
            if s:
                tryp(t+'/'+w+'/'+w+'_'+s)
print('found',len(found))
json.dump(found,open('/root/oua/android_names.json','w'),indent=0)
