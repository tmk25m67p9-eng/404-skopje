#!/usr/bin/env node
/**
 * Reads the exact versions and licences of everything installed and writes src/content/licenses.generated.json.
 * Run it after any dependency change:  npm run licenses
 *
 * "ships" = packages that end up inside the published site (production dependencies and everything they need).
 * "build"  = tools used only to build, type-check or check the work; they never reach a visitor.
 */
import { fileURLToPath } from 'node:url'
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs'

const root = fileURLToPath(new URL('../', import.meta.url))
const read = (p) => JSON.parse(readFileSync(p, 'utf8'))
const pj = read(root + 'package.json')

const meta = (name) => {
  const p = `${root}node_modules/${name}/package.json`
  return existsSync(p) ? read(p) : null
}
const licenseOf = (d) => {
  const l = d.license ?? d.licenses
  if (!l) return 'UNKNOWN'
  return typeof l === 'string' ? l : Array.isArray(l) ? l.map((x) => x.type).join(' OR ') : l.type ?? 'UNKNOWN'
}
const repoOf = (d) => {
  const r = typeof d.repository === 'string' ? d.repository : d.repository?.url ?? d.homepage ?? ''
  return r.replace(/^git\+/, '').replace(/^git:\/\//, 'https://').replace(/^git@github.com:/, 'https://github.com/').replace(/\.git$/, '')
}

// What is really inside the built site: build once with a source map and read which node_modules packages went in.
// (Walking package.json dependencies over-counts: e.g. the design-token package lists ~100 packages of which only
// one CSS file reaches the browser.)
import { execFileSync } from 'node:child_process'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { readSite } from './site.mjs'
const tmp = mkdtempSync(tmpdir() + '/licenses-')
execFileSync('npx', ['vite', 'build', '--sourcemap', '--outDir', tmp, '--logLevel', 'error'], { cwd: root, stdio: 'inherit' })
const ships = new Map()
const pkgOf = (src) => {
  const m = src.replace(/\\/g, '/').match(/node_modules\/((?:@[^/]+\/)?[^/]+)\//g)
  if (!m) return null
  return m[m.length - 1].replace(/^node_modules\//, '').replace(/\/$/, '')
}
for (const f of readdirSync(tmp + '/assets').filter((f) => f.endsWith('.js.map'))) {
  for (const src of read(`${tmp}/assets/${f}`).sources) { const n = pkgOf(src); if (n) { const d = meta(n); if (d) ships.set(n, d) } }
}
// CSS is not in the JS source map: the two stylesheets imported in src/styles/shared.ts
const shared = readFileSync(root + 'src/styles/shared.ts', 'utf8')
for (const m of shared.matchAll(/import '((?:@[^/]+\/)?[^/']+)(?:\/[^']*)?\.css'/g)) { const d = meta(m[1]); if (d) ships.set(m[1], d) }

const all = new Map()
const scan = (dir, prefix = '') => {
  for (const e of readdirSync(dir)) {
    if (e.startsWith('.')) continue
    if (e.startsWith('@')) { scan(`${dir}/${e}`, e + '/'); continue }
    // a package made for one operating system says which computer this list was made on: it is left out
    const d = meta(prefix + e); if (d && !d.os && !d.cpu) all.set(prefix + e, d)
  }
}
scan(root + 'node_modules')

const row = (name, d) => ({ name, version: d.version, license: licenseOf(d), repo: repoOf(d), description: (d.description ?? '').slice(0, 140) })
const direct = [
  ...Object.keys(pj.dependencies ?? {}).map((n) => ({ ...row(n, meta(n)), kind: 'ships' })),
  ...Object.keys(pj.devDependencies ?? {}).map((n) => ({ ...row(n, meta(n)), kind: 'build' })),
]
const tally = (names) => {
  const c = {}
  for (const n of names) { const l = licenseOf(all.get(n) ?? ships.get(n)); c[l] = (c[l] ?? 0) + 1 }
  return Object.fromEntries(Object.entries(c).sort((a, b) => b[1] - a[1]))
}
const out = {
  generated: new Date().toISOString().slice(0, 10),
  direct,
  shipped: [...ships].map(([n, d]) => row(n, d)).sort((a, b) => a.name.localeCompare(b.name)),
  shipsCount: ships.size,
  shipsLicences: tally([...ships.keys()]),
  allCount: all.size,
  allLicences: tally([...all.keys()]),
  // anything that isn't plainly permissive deserves a human look
  review: [...all].filter(([, d]) => !/^(MIT|ISC|BSD-[23]-Clause|Apache-2\.0|0BSD|BlueOak-1\.0\.0|CC0-1\.0|Python-2\.0|MIT-0|Unlicense|EUPL-1\.2|\(MIT OR [^)]*\)|\(MIT AND [^)]*\))$/.test(licenseOf(d))).map(([n, d]) => ({ name: n, version: d.version, license: licenseOf(d) })),
}
writeFileSync(root + 'src/content/licenses.generated.json', JSON.stringify(out, null, 2) + '\n')
console.log(`direct ${direct.length}, shipped ${out.shipsCount}, installed ${out.allCount}`)
console.log('shipped licences:', out.shipsLicences)
console.log('needs a human look:', out.review)

// ---- docs/OPEN-SOURCE.md, from the same data the site page uses ----
const manual = read(root + 'src/content/opensource.manual.json')
const photos = readSite()
  .places.filter((p) => p.photo)
  .map(({ name, photo }) => ({
    name: `${photo.caption.en} (${photo.artist}, Wikimedia Commons)`,
    license: photo.license,
    url: photo.page,
    what: { en: `On the home page of ${name.en}. Made smaller, metadata removed; on some screens cropped to fill its frame.` },
  }))
const table = (rows) =>
  [
    '| Name | Licence | What it does here |',
    '|---|---|---|',
    ...rows.map((r) => `| [${r.name}](${r.url}) | ${r.license} | ${r.what.en}${r.note ? ' *' + r.note.en + '*' : ''} |`),
  ].join('\n')
const md = `# Open source we use

Generated by \`npm run licenses\` on ${out.generated}. Do not edit by hand: change \`src/content/opensource.manual.json\` or the dependencies.

## Inside the published site (${out.shipped.length} packages)

These are the packages that really end up in what a visitor downloads, measured from a build's source map.

| Package | Version | Licence |
|---|---|---|
${out.shipped.map((p) => `| ${p.name} | ${p.version} | ${p.license} |`).join('\n')}

## Design foundations

${table(manual.foundations)}

## Typography and icons

${table(manual.typography)}

## Photographs

${table(photos)}

## Tools used to build and check (never shipped)

All ${out.direct.filter((d) => d.kind === 'build').length} direct build dependencies and ${out.allCount} packages installed in total. Licences across everything installed: ${Object.entries(out.allLicences).map(([l, n]) => `${l} ${n}`).join(', ')}.
Needs a human look: ${out.review.map((r) => `${r.name} ${r.version} (${r.license})`).join(', ') || 'nothing'}. \`caniuse-lite\` is browser-support data used only by the build tooling.

${table(manual.tools)}

## Projects we learned from (no code used)

${table(manual.modelled)}

## Sibling prototypes embedded in the site

${table(manual.related)}

## Not open source, so you know

${manual.notOpen.map((n) => `- **${n.name}.** ${n.what.en}`).join('\n')}

## Data

${manual.data.en}

## Our own licence

${manual.ours.en}
`
writeFileSync(root + 'docs/OPEN-SOURCE.md', md)
console.log('wrote docs/OPEN-SOURCE.md')
