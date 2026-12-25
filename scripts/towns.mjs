/**
 * For scripts that read town data: which towns have it, and a way to open them one at a time exactly as the pages do.
 */
import { existsSync, readdirSync } from 'node:fs'
import { createServer } from 'vite'
import { readSite } from './site.mjs'

/** Every town folder with data, listed on the site or not: the checks keep the examples sound too. */
export const townsWithData = () => readdirSync('src/towns').filter((s) => existsSync(`src/towns/${s}/town.ts`) && existsSync(`src/towns/${s}/card.json`))
/** The places this build holds that have data. */
export const listedWithData = () => readSite(process.env.NODE_ENV).places.filter((p) => p.hasData).map((p) => p.slug)

/** Reads the site's TypeScript for a script. It is no web server: it opens no port and writes no cache, so any number can run at once. */
export const openSource = () => createServer({ server: { middlewareMode: true, ws: false, watch: null }, optimizeDeps: { noDiscovery: true, include: [] }, appType: 'custom', logLevel: 'error' })

/** Calls `fn` once per town, with that town open. `load` imports a module of the site (vite reads the TypeScript). */
export async function withTowns(slugs, fn) {
  const before = { one: process.env.VITE_TOWN, list: process.env.VITE_PLACES, drafts: process.env.VITE_UNREVIEWED }
  // a script that asks for a town gets its data, reviewed or not; what a build lists is decided by listedWithData()
  process.env.VITE_UNREVIEWED = slugs.join(',')
  delete process.env.VITE_TOWN
  if (slugs.length) process.env.VITE_PLACES = slugs.join(',')
  const server = await openSource()
  try {
    const load = (path) => server.ssrLoadModule(path)
    const towns = await load('/src/town/index.ts')
    for (const slug of slugs) { await towns.openPlace(slug); await fn({ slug, TOWN: towns.TOWN, load }) }
    return load
  } finally {
    await server.close()
    for (const [key, value] of [
      ['VITE_TOWN', before.one],
      ['VITE_PLACES', before.list],
      ['VITE_UNREVIEWED', before.drafts],
    ]) {
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
  }
}
