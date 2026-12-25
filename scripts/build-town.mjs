// Builds one place alone to dist-<slug>/ with the same publish gates as the main site.
// Usage: node scripts/build-town.mjs <slug>      (a place with no data folder is refused)
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'

const slug = process.argv[2]
if (!slug || !/^[a-z-]+$/.test(slug)) { console.error('Usage: node scripts/build-town.mjs <slug>'); process.exit(1) }
if (!existsSync(`src/towns/${slug}/town.ts`)) { console.error(`No data for ${slug} in src/towns.`); process.exit(1) }
const env = { ...process.env, VITE_TOWN: slug, VITE_UNREVIEWED: slug, OUT_DIR: `dist-${slug}` }
delete env.VITE_PLACES
delete env.VITE_METHOD
const run = (...args) => execFileSync(process.execPath, args, { env, stdio: 'inherit' })
run('scripts/export-data.mjs')
run('node_modules/vite/bin/vite.js', 'build', '--outDir', env.OUT_DIR, '--emptyOutDir', '--logLevel', 'warn')
run('scripts/prune-dist.mjs')
run('scripts/check-dist.mjs')
console.log(`build-town ok: ${slug} is in ${env.OUT_DIR}/.`)
