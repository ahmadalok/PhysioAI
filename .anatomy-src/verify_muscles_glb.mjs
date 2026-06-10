// .anatomy-src/verify_muscles_glb.mjs
// Parses the GLB JSON chunk and checks that every mapped muscle node name is
// present and that there is more than one mesh (i.e., not the old fused export).
import fs from 'node:fs'

const GLB = 'public/models/anatomy/muscles.glb'
const map = JSON.parse(fs.readFileSync('data/muscle-map.json', 'utf8'))
const expected = new Set(Object.values(map))

const buf = fs.readFileSync(GLB)
// GLB: 12-byte header, then chunks. First chunk (8-byte header) is JSON.
const jsonLen = buf.readUInt32LE(12)
const json = JSON.parse(buf.slice(20, 20 + jsonLen).toString('utf8'))

const nodeNames = new Set((json.nodes ?? []).map((n) => n.name).filter(Boolean))
const meshCount = (json.meshes ?? []).length

const missing = [...expected].filter((n) => !nodeNames.has(n))
console.log(
  `meshes=${meshCount} nodes=${nodeNames.size} expected=${expected.size} missing=${missing.length}`
)
if (meshCount < 2) {
  console.error('FAIL: looks fused (meshCount < 2)')
  process.exit(1)
}
if (missing.length) {
  console.error('FAIL: missing nodes ->', missing.join(', '))
  process.exit(1)
}
console.log('GLB OK: all mapped muscle nodes present and separate')
