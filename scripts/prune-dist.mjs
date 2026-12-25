// The publish gates must hold in the files, not only in the pages: after the build, remove from dist what is not published
// (the files of towns this site does not list, documents with publish:false, and every session transcript except the checked example).
// Without this the pages hide them but the files stay reachable by address.
import { existsSync, readdirSync, rmSync } from 'node:fs'
import { listedWithData, withTowns } from './towns.mjs'
import { readSite } from './site.mjs'

const OUT = process.env.OUT_DIR || 'dist'
const listed = listedWithData()
const removed = []
const remove = (path) => { rmSync(`${OUT}/towns/${path}`, { recursive: true }); removed.push(path) }
const site = readSite(process.env.NODE_ENV)
// a place on the list that is not checked yet keeps one thing: the photograph its page shows (photo.json), with nothing of its draft
const pictured = site.places.filter((p) => !p.hasData && p.photo).map((p) => p.slug)
for (const slug of existsSync(`${OUT}/towns`) ? readdirSync(`${OUT}/towns`) : []) {
  if (listed.includes(slug)) continue
  if (!pictured.includes(slug) || !existsSync(`${OUT}/towns/${slug}/photos`)) { remove(slug); continue }
  for (const f of readdirSync(`${OUT}/towns/${slug}`)) if (f !== 'photos') remove(`${slug}/${f}`)
}
await withTowns(listed, ({ slug, TOWN }) => {
  if (existsSync(`${OUT}/towns/${slug}/documents`)) {
    const keep = new Set((TOWN.documents ?? []).filter((d) => d.publish).map((d) => d.slug))
    for (const f of readdirSync(`${OUT}/towns/${slug}/documents`)) if (!keep.has(f)) remove(`${slug}/documents/${f}`)
  }
  // transcripts name private people: only the list and the one checked copy (names removed) are published
  const tr = `${OUT}/towns/${slug}/transcripts`
  if (existsSync(tr)) {
    const keep = TOWN.checkedTranscript ? ['index.json', `${TOWN.checkedTranscript}.checked.json`] : []
    if (!keep.length) remove(`${slug}/transcripts`)
    else for (const f of readdirSync(tr)) if (!keep.includes(f)) remove(`${slug}/transcripts/${f}`)
  }
  // a photograph taken off the page (no photo.json) is not published either: it would travel without its credit
  if (!site.places.find((p) => p.slug === slug).photo && existsSync(`${OUT}/towns/${slug}/photos`)) remove(`${slug}/photos`)
})
// a share picture of another place or list has no page to belong to
const share = site.places.length === 1 ? site.places[0].slug : site.area.share
for (const f of readdirSync(OUT)) if (/^og-.+\.png$/.test(f) && f !== `og-${share}.png`) { rmSync(`${OUT}/${f}`); removed.push(f) }
console.log('prune-dist:', removed.length ? `removed ${removed.length > 12 ? `${removed.length} files and folders` : removed.join(', ')}` : 'nothing to remove')
