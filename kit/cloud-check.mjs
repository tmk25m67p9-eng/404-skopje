// Does each website answer this computer? One robots.txt and one home page per site, a second apart. Saves nothing.
import { readFileSync } from 'node:fs'
import { politeFetch, robotsSeen } from './lib/polite.mjs'

const read = (f) => JSON.parse(readFileSync(f, 'utf8'))
const registry = read('kit/registry.json')
const sites = [...read('site.json').places.map((p) => registry[p]?.site), 'https://e-nabavki.gov.mk'].filter(Boolean)
for (const site of sites) {
  const home = await politeFetch(site, { ms: 25000 }).then(async (r) => `${r.status}, ${(await r.text()).length} characters`, (e) => (e.robots ? 'not asked' : e.cause?.code ?? e.name))
  console.log(`${site}\trobots.txt: ${robotsSeen[new URL(site).origin]}\thome page: ${home}`)
}
