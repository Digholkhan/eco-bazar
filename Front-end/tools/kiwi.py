import struct,json,sys
class R:
    def __init__(s,b): s.b=b;s.i=0
    def byte(s): v=s.b[s.i];s.i+=1;return v
    def uint(s):
        v=0;sh=0
        while True:
            c=s.byte();v|=(c&127)<<sh;sh+=7
            if c<128:break
        return v
    def int(s):
        v=s.uint();return ~(v>>1) if v&1 else v>>1
    def float(s):
        f=s.b[s.i]
        if f==0: s.i+=1;return 0.0
        bits=f|s.b[s.i+1]<<8|s.b[s.i+2]<<16|s.b[s.i+3]<<24;s.i+=4
        bits=((bits<<23)|(bits>>9))&0xffffffff
        return struct.unpack('<f',struct.pack('<I',bits))[0]
    def str(s):
        j=s.b.index(0,s.i);v=s.b[s.i:j].decode('utf8','replace');s.i=j+1;return v
B=['bool','byte','int','uint','float','string','int64','uint64']
def parse_schema(b):
    r=R(b);n=r.uint();defs=[]
    for _ in range(n):
        name=r.str();kind=r.byte();fc=r.uint();fs=[]
        for _ in range(fc):
            fn=r.str();t=r.int();arr=r.byte();val=r.uint()
            fs.append((fn,t,arr,val))
        defs.append((name,kind,fs))
    return defs
def rd(r,t,defs):
    if t<0:
        n=B[~t]
        if n=='bool':return bool(r.byte())
        if n=='byte':return r.byte()
        if n=='int':return r.int()
        if n=='uint':return r.uint()
        if n=='float':return r.float()
        if n=='string':return r.str()
        if n in('int64','uint64'):
            v=r.uint()
            if n=='int64': return ~(v>>1) if v&1 else v>>1
            return v
    name,kind,fs=defs[t]
    if kind==0:
        v=r.uint()
        for f in fs:
            if f[3]==v:return f[0]
        return v
    if kind==1:
        o={}
        for fn,ft,arr,val in fs: o[fn]=rdf(r,ft,arr,defs)
        return o
    o={}
    while True:
        fid=r.uint()
        if fid==0:break
        for fn,ft,arr,val in fs:
            if val==fid: o[fn]=rdf(r,ft,arr,defs);break
        else: raise Exception('bad field %d in %s'%(fid,name))
    return o
def rdf(r,t,arr,defs):
    if arr:
        n=r.uint()
        if t==~1: v=list(r.b[r.i:r.i+n]);r.i+=n;return v
        return [rd(r,t,defs) for _ in range(n)]
    return rd(r,t,defs)
if __name__=='__main__':
    defs=parse_schema(open('schema.bin','rb').read())
    idx=[i for i,d in enumerate(defs) if d[0]=='Message'][0]
    msg=rd(R(open('data.bin','rb').read()),idx,defs)
    nodes=msg['nodeChanges']
    print(len(nodes),list(msg.keys()))
    json.dump(nodes,open('nodes.json','w'),default=lambda x:x.hex() if isinstance(x,bytes) else str(x))
