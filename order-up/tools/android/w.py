import zlib
import struct
def wadb(d):
    n=struct.unpack('<I',d[8:12])[0]; words=struct.unpack('<%dI'%(n*4),d[48:48+n*16]); pairs=[(words[2*i],words[2*i+1]) for i in range(n*2)]; return pairs[:n],pairs[n:]
def leaves(d,path=()):
    h,o=wadb(d); out=[]
    for i,(off,sz) in enumerate(o):
        c=d[off:off+sz]
        if c[:4]==b'0DAW': out+=leaves(c,path+(i,))
        else: out.append((path+(i,),c,h))
    return out
def hx(c,a,b):
    for i in range(a,b,16): print('%5d'%i, c[i:i+16].hex(' '), [round(x,3) if abs(x)<1e5 else 'x' for x in struct.unpack('<4f',c[i:i+16])] if i+16<=len(c) else '')
def leaves2(d,path=(),base=0):
    h,o=wadb(d); out=[]
    for i,(off,sz) in enumerate(o):
        c=d[off:off+sz]
        if c[:4]==b'0DAW': out+=leaves2(c,path+(i,),base+off)
        else: out.append((path+(i,),base+off,sz,h[i][0],c))
    return out
def leaves3(d,path=(),base=0):
    d=inflate_wad(d)
    h,o=wadb(d); hm={i:hh for hh,i in h}; out=[]
    for i,(off,sz) in enumerate(o):
        c=d[off:off+sz]
        if c[:4]==b'0DAW': out+=leaves3(c,path+(i,),base+off)
        else: out.append((path+(i,),base+off,sz,hm.get(i),c))
    return out
def inflate_wad(d):
    """Android OBB WADs (header u32[5]==2): table offsets/sizes are in uncompressed space; after the table the
    leaves are stored as zlib streams in offset order, each starting on a u32[4]-byte (128) boundary.
    u32[6] = uncompressed size, u32[7] = stored size.
    Mode 1: the whole body after the table (u32[3] bytes) is one zlib stream."""
    if len(d)>=32 and d[:4]==b'0DAW' and struct.unpack('<I',d[20:24])[0]==1:
        f=struct.unpack('<8I',d[:32]);hs=f[3]
        out=d[:hs]+zlib.decompressobj().decompress(d[hs:])
        if len(out)<f[6]: out=out+bytes(f[6]-len(out))
        return out[:20]+struct.pack('<I',0)+out[24:]
    if len(d)<32 or d[:4]!=b'0DAW' or struct.unpack('<I',d[20:24])[0]!=2: return d
    f=struct.unpack('<8I',d[:32]);total=f[6];al=f[4] or 1
    h,o=wadb(d);first=min(off for off,sz in o) if o else len(d)
    V=bytearray(total);V[:first]=d[:first];pos=first
    for off,sz in sorted(o):
        if sz==0: continue
        try:
            z=zlib.decompressobj();chunk=z.decompress(d[pos:]);npos=len(d)-len(z.unused_data)
            if not z.eof or len(chunk)!=sz: raise ValueError
        except Exception:
            chunk=d[pos:pos+sz];npos=pos+sz      # leaf stored as-is
        V[off:off+len(chunk)]=chunk;pos=(npos+al-1)//al*al
    out=bytes(V)
    return out[:20]+struct.pack('<I',0)+out[24:]

def dirs3(d,path=(),base=0,hh=None):
    h,o=wadb(d); hm={i:x for x,i in h}; out=[(path,hh)]
    for i,(off,sz) in enumerate(o):
        if d[off:off+4]==b'0DAW': out+=dirs3(d[off:off+sz],path+(i,),base+off,hm.get(i))
    return out
