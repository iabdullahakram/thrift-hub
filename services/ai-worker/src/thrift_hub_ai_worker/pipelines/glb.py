"""Bounded binary glTF inspection before any asset is stored."""
import json
import struct
from pathlib import Path

MAX_BYTES = 5 * 1024 * 1024
MAX_TRIANGLES = 100_000
SAFE_EXTENSIONS = {"KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_clearcoat"}


def inspect_glb(path: Path) -> tuple[int, int]:
    size = path.stat().st_size
    if not 20 <= size <= MAX_BYTES:
        raise ValueError("GLB exceeds size budget")
    data = path.read_bytes()
    magic, version, declared = struct.unpack_from("<4sII", data)
    if (magic, version, declared) != (b"glTF", 2, size):
        raise ValueError("Invalid GLB header")
    offset, chunks = 12, {}
    while offset < size:
        if offset + 8 > size:
            raise ValueError("Truncated chunk")
        length, kind = struct.unpack_from("<I4s", data, offset)
        offset += 8
        if length % 4 or offset + length > size or kind in chunks or kind not in (b"JSON", b"BIN\x00"):
            raise ValueError("Invalid GLB chunk")
        chunks[kind] = data[offset:offset + length]
        offset += length
    if list(chunks) != [b"JSON", b"BIN\x00"]:
        raise ValueError("Embedded binary GLB required")
    doc = json.loads(chunks[b"JSON"])
    def audit(value, depth=0):
        if depth > 40:
            raise ValueError("Excessive JSON nesting")
        if isinstance(value, dict):
            if "uri" in value or set(value.get("extensions", {})) - SAFE_EXTENSIONS:
                raise ValueError("External URI or unsupported extension")
            for child in value.values():
                audit(child, depth+1)
        elif isinstance(value, list):
            for child in value:
                audit(child, depth+1)
    audit(doc)
    if doc.get("asset", {}).get("version") != "2.0":
        raise ValueError("glTF 2 required")
    if set(doc.get("extensionsUsed", [])) - SAFE_EXTENSIONS:
        raise ValueError("Unsupported extension")
    if doc.get("animations") or doc.get("skins"):
        raise ValueError("Static models only")
    buffers = doc.get("buffers", [])
    if len(buffers) != 1 or "uri" in buffers[0] or not 0 < buffers[0]["byteLength"] <= len(chunks[b"BIN\x00"]):
        raise ValueError("Embedded buffer required")
    if len(doc.get("images", [])) > 8:
        raise ValueError("Excessive textures")
    for item in doc.get("images", []):
        if "uri" in item or item.get("mimeType") not in ("image/png", "image/jpeg") or "bufferView" not in item:
            raise ValueError("Embedded PNG/JPEG textures only")
    views = doc.get("bufferViews", [])
    for view in views:
        if view.get("buffer") != 0 or not 0 <= view.get("byteOffset", 0) <= buffers[0]["byteLength"] or not 0 < view["byteLength"] <= buffers[0]["byteLength"] - view.get("byteOffset", 0):
            raise ValueError("Out-of-bounds buffer view")
    accessors = doc.get("accessors", [])
    for acc in accessors:
        if "sparse" in acc or not 0 < acc["count"] <= 300_000 or not 0 <= acc.get("bufferView", -1) < len(views):
            raise ValueError("Invalid accessor")
        widths = {5120:1, 5121:1, 5122:2, 5123:2, 5125:4, 5126:4}
        shapes = {"SCALAR":1,"VEC2":2,"VEC3":3,"VEC4":4,"MAT2":4,"MAT3":9,"MAT4":16}
        element = widths[acc["componentType"]] * shapes[acc["type"]]
        view = views[acc["bufferView"]]
        stride = view.get("byteStride", element)
        start = acc.get("byteOffset", 0)
        if stride < element or start < 0 or start + (acc["count"] - 1) * stride + element > view["byteLength"]:
            raise ValueError("Accessor exceeds buffer view")
    triangles = 0
    meshes = doc.get("meshes", [])
    if not meshes or len(meshes) > 64:
        raise ValueError("Missing or excessive meshes")
    for mesh in meshes:
        for primitive in mesh["primitives"]:
            if primitive.get("mode", 4) != 4 or "targets" in primitive:
                raise ValueError("Static triangles only")
            index = primitive.get("indices", primitive["attributes"]["POSITION"])
            if not isinstance(index, int) or not 0 <= index < len(accessors):
                raise ValueError("Invalid primitive accessor")
            count = accessors[index]["count"]
            if count % 3:
                raise ValueError("Incomplete triangle")
            triangles += count // 3
    if not 1 <= triangles <= MAX_TRIANGLES:
        raise ValueError("Triangle budget exceeded")
    # Prevent cheap instancing from multiplying the geometry budget.
    nodes = doc.get("nodes", [])
    if len(nodes) > 128 or sum("mesh" in n for n in nodes) != len(meshes):
        raise ValueError("Excessive mesh instances")
    if len({n["mesh"] for n in nodes if "mesh" in n}) != len(meshes):
        raise ValueError("Duplicate mesh instance")
    return size, triangles
