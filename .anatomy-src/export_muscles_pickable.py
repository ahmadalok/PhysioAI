# .anatomy-src/export_muscles_pickable.py
# Per-muscle, sex-neutral export. Unlike export_layers.py (which joins the WHOLE
# muscular system into one mesh, making picking impossible), this produces ONE
# named node per muscle per side, named exactly like the catalog id (with __l/__r),
# so React Three Fiber's raycaster resolves the clicked muscle directly.
#
# Muscles that Z-Anatomy splits into anatomical sub-parts (deltoid, rhomboids,
# erector spinae, biceps femoris, gastrocnemius) have several source objects that
# map to the SAME target node name in data/muscle-map.json; those parts are joined
# into a single node so each muscle stays one pickable target.
#
# Only the mapped subset is exported. Everything unmapped (including genitalia) is
# simply never included -> the result is inherently sex-neutral.
import bpy, os, sys, json
from collections import OrderedDict

ROOT = r"C:\Users\ahmad\Desktop\physioai"
OUT_DIR = os.path.join(ROOT, "public", "models", "anatomy")
MAP_PATH = os.path.join(ROOT, "data", "muscle-map.json")
DECIMATE_RATIO = 0.25  # per-muscle default; lower if the file is too large
# Muscles whose surface definition carries the read of the figure (the six-pack
# grooves of the rectus abdominis, the oblique/flank shape). Decimate these far
# less so the tendinous intersections and contours survive.
HIGH_DETAIL_RATIO = 0.9  # near-full detail so the six-pack grooves survive
HIGH_DETAIL = {
    "rectus_abdominis", "external_oblique", "internal_oblique",
    "pyramidalis", "linea_alba", "serratus_anterior",
}
MUSCLE_RGBA = (0.72, 0.16, 0.15, 1.0)

def log(*a):
    print("[EXPORT2]", *a); sys.stdout.flush()

with open(MAP_PATH, "r", encoding="utf-8") as f:
    NAME_MAP = json.load(f)  # source object name -> target node name

# Group source object names by their target node name (order preserved).
groups = OrderedDict()
for src_name, node_name in NAME_MAP.items():
    groups.setdefault(node_name, []).append(src_name)

def find_collection(prefix):
    for c in bpy.data.collections:
        if c.name.startswith(prefix):
            return c
    return None

def all_objs(coll, out):
    for o in coll.objects:
        out.append(o)
    for ch in coll.children:
        all_objs(ch, out)

def clear_selection():
    for o in bpy.context.scene.objects:
        o.select_set(False)
    bpy.context.view_layer.objects.active = None

def make_material():
    mat = bpy.data.materials.new("mat_muscle")
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = MUSCLE_RGBA
        if "Roughness" in bsdf.inputs:
            bsdf.inputs["Roughness"].default_value = 0.75
    return mat

if bpy.context.mode != 'OBJECT':
    bpy.ops.object.mode_set(mode='OBJECT')

# Unhide everything so source objects are selectable / joinable.
for c in bpy.data.collections:
    try: c.hide_viewport = False
    except Exception: pass
for o in bpy.data.objects:
    try:
        o.hide_set(False); o.hide_viewport = False; o.hide_select = False
    except Exception: pass

coll = find_collection("4: Muscular system")
if not coll:
    log("MISSING muscular system collection"); raise SystemExit

source = []
all_objs(coll, source)
by_name = {o.name: o for o in source if o.type == 'MESH'}

scene_coll = bpy.context.scene.collection
shared_mat = make_material()
exported = []

for node_name, src_names in groups.items():
    clear_selection()
    copies = []
    for src_name in src_names:
        o = by_name.get(src_name)
        if not o:
            log("WARN missing source object:", src_name); continue
        copy = o.copy()
        copy.data = o.data.copy()
        copy.name = node_name + "__part" + str(len(copies))
        copy.data.name = copy.name
        scene_coll.objects.link(copy)
        copies.append(copy)
    if not copies:
        log("WARN no sources resolved for", node_name); continue

    # Join all parts into the first copy (preserves world geometry).
    target = copies[0]
    clear_selection()
    for c in copies:
        c.select_set(True)
    bpy.context.view_layer.objects.active = target
    if len(copies) > 1:
        bpy.ops.object.join()
    target.name = node_name
    target.data.name = node_name

    # Decimate this muscle only. Detail-critical muscles keep more geometry.
    # Node names carry an __l/__r side suffix; strip it before matching the
    # (side-less) HIGH_DETAIL ids, or every muscle silently gets the default.
    base_id = node_name[:-3] if node_name.endswith("__l") or node_name.endswith("__r") else node_name
    bpy.context.view_layer.objects.active = target
    dec = target.modifiers.new(name="dec", type='DECIMATE')
    dec.ratio = HIGH_DETAIL_RATIO if base_id in HIGH_DETAIL else DECIMATE_RATIO
    bpy.ops.object.modifier_apply(modifier=dec.name)

    # One shared material for a consistent muscle colour.
    target.data.materials.clear()
    target.data.materials.append(shared_mat)

    exported.append(target)
    log("node", node_name, "from", len(src_names), "part(s) ->",
        len(target.data.vertices), "verts")

log("prepared", len(exported), "muscle nodes")
if not exported:
    raise SystemExit

# Export exactly the prepared nodes, kept SEPARATE, into one glb.
clear_selection()
for o in exported:
    o.select_set(True)
bpy.context.view_layer.objects.active = exported[0]

os.makedirs(OUT_DIR, exist_ok=True)
out_path = os.path.join(OUT_DIR, "muscles.glb")
bpy.ops.export_scene.gltf(
    filepath=out_path,
    use_selection=True,
    export_format='GLB',
    export_apply=True,
    export_yup=True,
)
sz = os.path.getsize(out_path) / (1024 * 1024)
log("WROTE", out_path, "(%.1f MB)" % sz, "with", len(exported), "named nodes")

# Cleanup the temporary copies.
for o in exported:
    bpy.data.objects.remove(o, do_unlink=True)
log("=== DONE ===")
