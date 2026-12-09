import struct,zlib,zstandard,json
d=open('/home/claude/fig/canvas.fig','rb').read()
off=12;chunks=[]
while off<len(d):
    n=struct.unpack('<I',d[off:off+4])[0];off+=4
    chunks.append(d[off:off+n]);off+=n
schema=zlib.decompress(chunks[0],-15)
open('schema.bin','wb').write(schema)
data=zstandard.ZstdDecompressor().decompressobj().decompress(chunks[1])
open('data.bin','wb').write(data)
print(len(schema),len(data))
