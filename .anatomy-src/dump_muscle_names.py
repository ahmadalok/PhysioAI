# .anatomy-src/dump_muscle_names.py
# Lists candidate muscle objects in the "4: Muscular system" collection so we can
# map Z-Anatomy's anatomical names to our catalog ids. Run inside Blender
# (Scripting / Text Editor -> Run Script). Writes a JSON file to disk.
import bpy, sys, json, os

OUT = r"C:\Users\ahmad\Desktop\physioai\.anatomy-src\muscle_names_dump.json"

def find_collection(prefix):
    for c in bpy.data.collections:
        if c.name.startswith(prefix):
            return c
    return None

SKIP_SUFFIX = {"j", "g"}  # placeholders + flat text labels (see export script)

def is_real(o):
    if o.type != 'MESH' or not o.data or len(o.data.vertices) < 8:
        return False
    suffix = o.name.rsplit('.', 1)[1] if '.' in o.name else ''
    return suffix not in SKIP_SUFFIX

def gather(c, out):
    for o in c.objects:
        if is_real(o):
            out.append({"name": o.name, "verts": len(o.data.vertices)})
    for ch in c.children:
        gather(ch, out)

coll = find_collection("4: Muscular system")
out = []
if coll:
    gather(coll, out)
out.sort(key=lambda r: r["name"].lower())
with open(OUT, "w", encoding="utf-8") as f:
    json.dump(out, f, indent=2)
print("[DUMP] wrote", len(out), "names ->", OUT)
sys.stdout.flush()
