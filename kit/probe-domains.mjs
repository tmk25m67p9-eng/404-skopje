#!/usr/bin/env node
/**
 * Finds the working website of every place in kit/municipalities.mjs and whether it exposes WordPress's public API.
 * Usage: node kit/probe-domains.mjs            (all, writes kit/registry.json)
 *        node kit/probe-domains.mjs strumica   (one, prints the result)
 * Polite (kit/lib/polite.mjs): one request at a time, robots.txt obeyed, a plain user agent.
 */
import { writeFileSync, readFileSync, existsSync } from 'node:fs'
import { MUNICIPALITIES } from './municipalities.mjs'
import { politeFetch } from './lib/polite.mjs'
import { isMain } from './lib/main.mjs'

const REG = new URL('./registry.json', import.meta.url)

async function get(url, ms = 12000) {
  try {
    const r = await politeFetch(url, { ms })
    const type = r.headers.get('content-type') || ''
    return { ok: r.ok, status: r.status, url: r.url, type, text: r.ok ? await r.text() : '' }
  } catch (e) {
    return { ok: false, status: 0, url, type: '', text: '', error: String(e.cause?.code || e.name) }
  }
}

/** Whether the site at this address exposes WordPress's public list of pages. */
export async function hasWordPress(origin) {
  const api = await get(origin + '/wp-json/wp/v2/pages?per_page=1&_fields=id')
  return api.ok && api.type.includes('json') && api.text.trim().startsWith('[')
}

export async function probe(slug) {
  const candidates = [`https://${slug}.gov.mk`, `https://www.${slug}.gov.mk`, `http://${slug}.gov.mk`, `https://opstina${slug.replace(/-/g, '')}.gov.mk`]
  for (const base of candidates) {
    const home = await get(base + '/')
    if (!home.ok) continue
    const origin = new URL(home.url).origin
    const wordpress = await hasWordPress(origin)
    return { site: origin, wordpress, checked: new Date().toISOString().slice(0, 10) }
  }
  return { site: null, wordpress: false, checked: new Date().toISOString().slice(0, 10) }
}

const only = isMain(import.meta.url) ? process.argv[2] ?? '' : null
if (only) {
  console.log(JSON.stringify(await probe(only), null, 1))
} else if (only === '') {
  const reg = existsSync(REG) ? JSON.parse(readFileSync(REG, 'utf8')) : {}
  for (const m of MUNICIPALITIES) {
    reg[m.slug] = { name: m.name, ...(await probe(m.slug)) }
    const r = reg[m.slug]
    console.log(`${m.slug.padEnd(20)} ${r.site ?? '—'} ${r.wordpress ? 'WP' : ''}`)
    writeFileSync(REG, JSON.stringify(reg, null, 1) + '\n')
  }
  const all = Object.values(reg)
  console.log(`\n${all.filter((r) => r.site).length}/${all.length} reachable, ${all.filter((r) => r.wordpress).length} with the WordPress API`)
}
