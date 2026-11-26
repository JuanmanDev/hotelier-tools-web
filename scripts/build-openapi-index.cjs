// Builds data/openapi-index.json from public/openapi/hotelier-tools-openapi.json.
// Usage: node scripts/build-openapi-index.cjs  (or npm run openapi:index)
// Re-run after downloading a new copy of the spec so the API reference page matches it.
const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..')
const specPath = path.join(root, 'public/openapi/hotelier-tools-openapi.json')
const outPath = path.join(root, 'data/openapi-index.json')

const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'))
const METHODS = ['get', 'post', 'put', 'patch', 'delete']

const groups = new Map()
let operations = 0
for (const [route, item] of Object.entries(spec.paths)) {
  for (const method of METHODS) {
    const op = item[method]
    if (!op) continue
    operations++
    const tag = (op.tags && op.tags[0]) || 'Other'
    if (!groups.has(tag)) groups.set(tag, [])
    const permission = Array.isArray(op['x-permission']) ? op['x-permission'].join(', ') : (op['x-permission'] || '')
    groups.get(tag).push({
      method: method.toUpperCase(),
      path: route,
      summary: op.summary || '',
      permission,
      operationId: op.operationId || '',
      // Public routes need no key; everything else needs a Bearer token
      auth: Array.isArray(op.security) && op.security.length === 0 ? 'public' : 'bearer',
    })
  }
}

const index = {
  generatedFrom: 'public/openapi/hotelier-tools-openapi.json',
  title: spec.info.title,
  version: spec.info.version,
  openapi: spec.openapi,
  pathCount: Object.keys(spec.paths).length,
  operationCount: operations,
  groupCount: groups.size,
  servers: (spec.servers || []).map(s => s.url),
  groups: [...groups.entries()]
    .sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]))
    .map(([tag, ops]) => ({ tag, count: ops.length, operations: ops })),
}

fs.writeFileSync(outPath, JSON.stringify(index, null, 2) + '\n')
console.log(`openapi index: ${index.pathCount} paths, ${index.operationCount} operations, ${index.groupCount} groups -> data/openapi-index.json`)
