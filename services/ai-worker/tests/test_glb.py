import json
import struct
import tempfile
import unittest
from pathlib import Path
from thrift_hub_ai_worker.pipelines.glb import inspect_glb

def make_glb(doc, binary=b"\x00"*36):
    raw=json.dumps(doc).encode()
    raw+=b" "*((-len(raw))%4)
    content=struct.pack("<I4s",len(raw),b"JSON")+raw+struct.pack("<I4s",len(binary),b"BIN\x00")+binary
    return struct.pack("<4sII",b"glTF",2,len(content)+12)+content

def model():
    return {"asset":{"version":"2.0"},"buffers":[{"byteLength":36}],"bufferViews":[{"buffer":0,"byteLength":36}],"accessors":[{"bufferView":0,"componentType":5126,"count":3,"type":"VEC3"}],"meshes":[{"primitives":[{"attributes":{"POSITION":0}}]}],"nodes":[{"mesh":0}],"scenes":[{"nodes":[0]}],"scene":0}

class GlbTests(unittest.TestCase):
    def validate(self, data):
        with tempfile.TemporaryDirectory() as root:
            path=Path(root)/"test.glb"
            path.write_bytes(data)
            return inspect_glb(path)

    def test_minimal_triangle(self):
        self.assertEqual(self.validate(make_glb(model()))[1],1)

    def test_invalid_header(self):
        with self.assertRaises(ValueError): self.validate(b"X"*24)

    def test_external_buffer(self):
        doc=model()
        doc["buffers"][0]["uri"]="https://example.invalid/asset"
        with self.assertRaises(ValueError): self.validate(make_glb(doc))

    def test_bad_bounds(self):
        doc=model()
        doc["accessors"][0]["count"]=100
        with self.assertRaises(ValueError): self.validate(make_glb(doc))

    def test_external_texture(self):
        doc=model()
        doc["images"]=[{"uri":"https://example.invalid/image.png"}]
        with self.assertRaises(ValueError): self.validate(make_glb(doc))

    def test_duplicate_mesh(self):
        doc=model()
        doc["nodes"].append({"mesh":0})
        with self.assertRaises(ValueError): self.validate(make_glb(doc))

if __name__=="__main__":
    unittest.main()
