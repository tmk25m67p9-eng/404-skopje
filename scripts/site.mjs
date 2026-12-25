/**
 * Which places this build holds, and how their data reaches the pages.
 *
 *   site.json                   the list of places and the words about the area they belong to
 *   src/towns/<slug>/card.json  name, official name, website and the date of the last check
 *                               ("spellings": other ways people write it in an address; they lead to its plain page)
 *   src/towns/<slug>/town.ts    everything found there; without it the place is listed as "no findings published yet"
 *
 * "reviewed": false in a card keeps a place "no findings published yet" although it has data (a draft from the automatic checks).
 * VITE_UNREVIEWED=karpos shows that draft, for the person reviewing it. Never publish a build made that way.
 *
 * VITE_TOWN=strumica builds that one town on its own; VITE_PLACES=centar,karpos builds that list.
 * A list of one has no chooser and keeps the short addresses (#/naodi).
 *
 * The pages import the result as 'virtual:site'. Only the listed places are bundled, and each place's data
 * is a separate file that a visitor downloads only when opening that place.
 */
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const ID = 'virtual:site'
/** The same problem in other places: a file of its own, downloaded only on a finding's page. */
const SAME = 'virtual:same-problem'
/** Optional data files in a town folder that are added to the town without editing town.ts. */
const EXTRAS = ['callouts', 'law', 'promises', 'usability']

const json = (file) => JSON.parse(readFileSync(`${ROOT}${file}`, 'utf8'))

export function readSite(mode = 'development') {
  const env = { ...loadEnv(mode, ROOT, 'VITE_'), ...process.env }
  const config = json('site.json')
  const slugs = env.VITE_TOWN ? [env.VITE_TOWN] : env.VITE_PLACES ? env.VITE_PLACES.split(',').map((s) => s.trim()).filter(Boolean) : config.places
  if (!slugs?.length) throw new Error('site.json lists no places.')
  const drafts = (env.VITE_UNREVIEWED ?? '').split(',').map((s) => s.trim())
  const places = slugs.map((slug) => {
    const dir = `src/towns/${slug}`
    if (!existsSync(`${ROOT}${dir}/card.json`)) throw new Error(`No town "${slug}" (missing ${dir}/card.json). Create it with: npm run new-town ${slug}`)
    const { reviewed, ...card } = json(`${dir}/card.json`)
    const hasData = existsSync(`${ROOT}${dir}/town.ts`) && (reviewed !== false || drafts.includes(slug))
    // an unpublished draft shows its marks in the accessibility law block, decided 19 December 2026: the marks only,
    // never its finding numbers or anything else of the draft
    const draftLaw = !hasData && existsSync(`${ROOT}${dir}/law.json`) ? marksOnly(json(`${dir}/law.json`)) : undefined
    const reading = existsSync(`${ROOT}${dir}/reading.json`) ? json(`${dir}/reading.json`) : undefined
    if (reading) delete reading.why // for whoever works on the project; the page says it in both languages
    const photo = existsSync(`${ROOT}${dir}/photo.json`) ? json(`${dir}/photo.json`) : undefined
    return { slug, ...card, photo, reading, draftLaw, hasData, extras: hasData ? EXTRAS.filter((x) => existsSync(`${ROOT}${dir}/${x}.json`)) : [] }
  })
  // totals over all places (scripts/area-facts.mjs): only for the list in site.json itself, so that a build of one town or
  // of another list does not carry them
  const own = !env.VITE_TOWN && !env.VITE_PLACES && places.length > 1 && existsSync(`${ROOT}src/areaFacts.json`)
  const facts = own ? json('src/areaFacts.json') : null
  // the file may still hold the totals of another list (a copy of this project with its own places, or a list changed since
  // the last build): they would name places that are not here, so they wait for the next `npm run export`
  const fits = facts?.checked > 0 && facts.list?.join() === config.places.join()
  return { area: config.area, first: config.first, multi: places.length > 1, places, facts: fits ? facts : null }
}

/** Only where the totals are shown too: a build of one town must not name other places. */
function sameProblem(mode) {
  if (!readSite(mode).facts || !existsSync(`${ROOT}src/sameProblem.json`)) return []
  const { list, groups } = json('src/sameProblem.json')
  return list?.join() === json('site.json').places.join() ? groups : []
}

export const marksOnly = ({ rows }) => ({ rows: Object.fromEntries(Object.entries(rows).map(([id, { found, problem, none, note }]) => [id, { problem: !!(problem || found?.length), none, note }])) })

function moduleSource(site) {
  const place = ({ hasData, extras, checked, draftLaw, spellings: _, ...card }) => {
    // a place counts as checked only when it also has data to show
    const fields = JSON.stringify(hasData ? { ...card, checked } : card).slice(1, -1)
    if (!hasData) return `{ ${fields}${draftLaw ? `, draftLaw: ${JSON.stringify(draftLaw)}` : ''} }`
    const files = ['town.ts', ...extras.map((x) => `${x}.json`)].map((f) => `import('/src/towns/${card.slug}/${f}')`)
    const names = ['t', ...extras]
    const merged = ['...t.default', ...extras.map((x) => `${x}: ${x}.default`)]
    return `{ ${fields}, load: async () => { const [${names.join(', ')}] = await Promise.all([${files.join(', ')}]); return { ${merged.join(', ')} } } }`
  }
  return [
    `export const AREA = ${JSON.stringify(site.area)}`,
    `export const FIRST = ${JSON.stringify(site.first ?? null)}`,
    `export const MULTI = ${site.multi}`,
    `export const FACTS = ${JSON.stringify(site.facts)}`,
    `export const PLACES = [\n${site.places.map(place).join(',\n')}\n]`,
  ].join('\n')
}

export function sitePlugin() {
  let mode = 'development'
  return {
    name: 'site-places',
    enforce: 'pre',
    config(_, env) { mode = env.mode },
    resolveId: (id) => (id === ID || id === SAME ? `\0${id}` : undefined),
    // law.json also holds notes for whoever works on the project (how it was filled in, why a result was left out): not for visitors
    transform(_code, id) {
      if (!/\/src\/towns\/[^/]+\/law\.json$/.test(id.split('?')[0])) return
      return { code: JSON.stringify({ rows: JSON.parse(readFileSync(id.split('?')[0], 'utf8')).rows }), map: null }
    },
    load: (id) => (id === `\0${ID}` ? moduleSource(readSite(mode)) : id === `\0${SAME}` ? `export default ${JSON.stringify(sameProblem(mode))}` : undefined),
    // in development, a change to the list or a card, or a town gaining its first data file, takes effect by itself. The list is read anew and the
    // page reloaded; the server is not restarted, because every export writes areaFacts.json and a restart left the pages with a map blank
    configureServer(server) {
      server.watcher.add(`${ROOT}site.json`)
      server.watcher.add(`${ROOT}src/areaFacts.json`)
      server.watcher.add(`${ROOT}src/sameProblem.json`)
      const listed = /\/(site\.json|src\/(areaFacts|sameProblem)\.json|src\/towns\/[^/]+\/(card|law)\.json)$/
      const data = new RegExp(`/src/towns/[^/]+/(town\\.ts|(${EXTRAS.join('|')})\\.json)$`)
      const again = () => {
        const { moduleGraph, hot } = server.environments.client
        for (const id of [ID, SAME]) { const m = moduleGraph.getModuleById(`\0${id}`); if (m) moduleGraph.invalidateModule(m) }
        hot.send({ type: 'full-reload' })
      }
      server.watcher.on('change', (file) => { if (listed.test(file)) again() })
      for (const event of ['add', 'unlink']) server.watcher.on(event, (file) => { if (listed.test(file) || data.test(file)) again() })
    },
  }
}
