#!/usr/bin/env node
/**
 * Audits one municipality's public website and writes kit/audits/<slug>.json.
 * Only public pages are read, with the manners in kit/lib/polite.mjs: one request at a time, robots.txt obeyed, a plain user agent.
 *
 *   node kit/audit.mjs strumica                 (site from kit/registry.json)
 *   node kit/audit.mjs strumica https://strumica.gov.mk
 *
 * WordPress sites are read through their public API (pages, posts, media); other sites get homepage checks.
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { politeFetch, robotsSeen } from './lib/polite.mjs'
import { isMain } from './lib/main.mjs'

const MAX_MEDIA = 30000

const TEMPLATE = /lorem ipsum|123 Street|New York, USA|\+012 345|Mon - Fri : 09|Your Company|example\.com|Just another WordPress site|This is an example page/i
const CONSTRUCTION = /во изработка|под изработка|under construction|coming soon/i
const PRIVATE_MAIL = /[\w.\-]+@(?:yahoo|gmail|hotmail|outlook|mt\.net|t-home)\.[a-z.]+/gi
const CYR = /[Ѐ-ӿ]/
const LAT = /[A-Za-z]/

const text = (html = '') =>
  html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&#8211;/g, '–')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim()

/** `body: false` asks only whether the address answers: the file or page behind it is not downloaded. */
async function get(url, { json = false, ms = 20000, body: wanted = true } = {}) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const r = await politeFetch(url, { ms })
      if (!wanted) await r.body?.cancel()
      const body = !wanted ? null : json ? (r.ok ? await r.json() : null) : await r.text()
      return { ok: r.ok, status: r.status, url: r.url, headers: r.headers, body }
    } catch (e) {
      if (e.robots) return { ok: false, status: 0, url, headers: new Headers(), body: null, blocked: true }
      if (attempt === 1) return { ok: false, status: 0, url, headers: new Headers(), body: null, error: String(e.cause?.code || e.name) }
    }
  }
}

async function all(base, type, fields, cap = Infinity, totals = {}) {
  const out = []
  for (let page = 1; out.length < cap; page++) {
    const r = await get(`${base}/wp-json/wp/v2/${type}?per_page=100&page=${page}&_fields=${fields}`, { json: true, ms: 40000 })
    if (!r.ok || !Array.isArray(r.body) || r.body.length === 0) { if (!r.ok) totals[type] = { ...totals[type], stopped: r.blocked ? 'robots.txt' : `HTTP ${r.status || r.error} at page ${page}` }; break }
    totals[type] = { ...totals[type], onSite: Number(r.headers.get('x-wp-total') || 0) || null }
    out.push(...r.body)
    const pages = Number(r.headers.get('x-wp-totalpages') || 0)
    if (pages && page >= pages) break
    process.stdout.write(`\r  ${type}: ${out.length}`)
  }
  process.stdout.write('\n')
  totals[type] = { ...totals[type], read: out.length }
  return out
}

/** The document for the latest year named in its file name (a 2024 budget uploaded in 2026 loses to a 2026 one), then by upload date. */
function newest(list, re, skip = /zavrsna|завршна|nacrt|нацрт|rebalans|ребаланс|izmen|измен|kvartal|квартал|kalendar|календар|calendar/i) {
  const year = (m) => Math.max(0, ...(decodeURIComponent(m.source_url).split('/').pop().match(/20\d\d/g) || []).map(Number))
  return list
    .filter((m) => re.test(decodeURIComponent(m.source_url || '')) && !skip.test(decodeURIComponent(m.source_url)))
    .sort((a, b) => year(b) - year(a) || (b.date || '').localeCompare(a.date || ''))[0]
}

async function homepage(site) {
  const r = await get(site + '/')
  const html = r.body || ''
  const imgs = html.match(/<img\b[^>]*>/gi) || []
  const lang = (html.match(/<html[^>]*\blang=["']([^"']+)/i) || [])[1] || null
  const title = text((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '')
  const insecure = site.startsWith('https://') ? await get(site.replace('https://', 'http://') + '/', { ms: 10000 }) : null
  // Every distinct link on the home page on the council's own host, checked once (capped so it stays polite).
  const hrefs = [...new Set((html.match(/<a\b[^>]*\shref=(["'])(.*?)\1/gi) || []).map((t) => t.replace(/^[\s\S]*?href=(["'])(.*?)\1[\s\S]*$/i, '$2').replace(/&amp;/g, '&')))]
  const own = []
  for (const h of hrefs) {
    if (/^(#|mailto:|tel:|javascript:)/i.test(h.trim())) continue
    try { const u = new URL(h, site + '/'); if (u.host === new URL(site).host) own.push(u.href) } catch { own.push(h) }
  }
  const brokenLinks = [], notChecked = []
  for (const u of [...new Set(own)].slice(0, 80)) {
    const r = await get(u, { ms: 15000, body: false })
    // "too many requests" and "refused" say nothing about whether the page exists
    if (r.blocked) notChecked.push({ url: u, why: 'robots.txt' })
    else if (r.status === 429 || r.status === 403) notChecked.push({ url: u, why: `HTTP ${r.status}` })
    else if (!r.ok) brokenLinks.push({ url: u, status: r.status, error: r.error })
  }
  return {
    status: r.status,
    title,
    lang,
    images: imgs.length,
    imagesWithoutAlt: imgs.filter((i) => !/\balt=["'][^"']/i.test(i)).length,
    viewport: /name=["']viewport/i.test(html),
    privateMail: [...new Set((text(html).match(PRIVATE_MAIL) || []).map((m) => m.split('@')[1].toLowerCase()))],
    template: TEMPLATE.test(html),
    httpStaysInsecure: insecure ? insecure.ok && insecure.url.startsWith('http://') : null,
    linksOnPage: new Set(own).size,
    linksChecked: Math.min(new Set(own).size, 80) - notChecked.length,
    notChecked,
    brokenLinks,
    // How many link tags on the home page point at a broken address (one broken address can sit behind many tiles).
    brokenLinkTags: (html.match(/<a\b[^>]*\shref=(["'])(.*?)\1/gi) || []).filter((t) => brokenLinks.some((b) => { try { return new URL(t.replace(/^[\s\S]*?href=(["'])(.*?)\1[\s\S]*$/i, '$2').replace(/&amp;/g, '&'), site + '/').href === b.url } catch { return false } })).length,
  }
}

export async function audit(slug, site, wordpress) {
  const started = new Date().toISOString()
  console.log(`Auditing ${site} …`)
  const result = { slug, site, checked: started.slice(0, 10), wordpress: !!wordpress, home: await homepage(site) }
  if (!wordpress) return Object.assign(result, { robots: { ...robotsSeen } })

  const totals = {}
  const pages = await all(site, 'pages', 'id,title,link,slug,content', Infinity, totals)
  const posts = await all(site, 'posts', 'id,date,link,title,content', 600, totals)
  const media = await all(site, 'media', 'date,mime_type,alt_text,source_url', MAX_MEDIA, totals)

  const P = pages.map((p) => ({ title: text(p.title?.rendered), link: p.link, slug: decodeURIComponent(p.slug || ''), raw: p.content?.rendered || '', text: text(p.content?.rendered) }))
  const empty = P.filter((p) => p.text.replace(/\[[^\]]*\]/g, '').trim().length < 40)
  const find = (re) => P.find((p) => re.test(p.title) || re.test(p.slug))

  const images = media.filter((m) => (m.mime_type || '').startsWith('image/'))
  const pdfs = media.filter((m) => m.mime_type === 'application/pdf')

  const mixed = new Set()
  for (const p of [...P, ...posts.map((x) => ({ text: text(x.title?.rendered) + ' ' + text(x.content?.rendered) }))]) {
    for (const w of p.text.split(/[^\p{L}]+/u)) if (w.length > 2 && CYR.test(w) && LAT.test(w)) mixed.add(w)
  }

  const now = Date.now()
  const recent = posts.filter((p) => now - new Date(p.date).getTime() < 30 * 864e5)
  const sessionPosts = posts.filter((p) => /седниц/i.test(text(p.title?.rendered)))
  const videoOnly = sessionPosts.filter((p) => /youtube|youtu\.be/i.test(p.content?.rendered || '') && text(p.content?.rendered).length < 120)

  const budget = newest(pdfs, /budz|budž|буџет|budget/i)
  const gazette = newest(pdfs, /glasnik|гласник/i, /^$/)
  const foiPage = find(/јавен карактер|slobod|слободен пристап/i)

  Object.assign(result, {
    totals,
    robots: { ...robotsSeen },
    counts: { pages: P.length, posts: posts.length, media: media.length, images: images.length, pdfs: pdfs.length },
    imagesWithoutAlt: images.filter((m) => !(m.alt_text || '').trim()).length,
    emptyPages: empty.map((p) => ({ title: p.title, link: p.link })),
    samplePage: (P.find((p) => p.slug === 'sample-page' || /This is an example page/i.test(p.text)) || {}).link || null,
    shopLeftovers: P.filter((p) => /\[woocommerce_/i.test(p.raw)).map((p) => p.link),
    templateText: P.filter((p) => TEMPLATE.test(p.raw)).map((p) => ({ title: p.title, link: p.link })),
    underConstruction: P.filter((p) => CONSTRUCTION.test(p.text)).map((p) => ({ title: p.title, link: p.link })),
    // the front page itself often carries such a name: it is not a second version
    homeVariants: P.filter((p) => /^home[\s-]?\d|^насловна \d/i.test(p.title) || /^home-\d/.test(p.slug)).map((p) => p.link).filter((l) => new URL(l).pathname !== '/'),
    privateMail: [...new Set(P.flatMap((p) => p.text.match(PRIVATE_MAIL) || []).map((m) => m.split('@')[1].toLowerCase()))],
    privateMailCount: new Set(P.flatMap((p) => p.text.match(PRIVATE_MAIL) || []).map((m) => m.toLowerCase())).size,
    mixedScriptWords: mixed.size,
    eServices: (() => { const p = find(/^е-? ?услуги|e-?uslugi/i); return p ? { link: p.link, empty: empty.includes(p) } : null })(),
    procurement: (() => { const p = find(/јавни набавки|javni-nabavki/i); return p ? { link: p.link, empty: empty.includes(p) } : null })(),
    posts30: recent.length,
    lastPost: posts.map((p) => p.date).sort().pop() || null,
    sessions: { posts: sessionPosts.length, videoOnly: videoOnly.length, example: videoOnly[0]?.link || null },
    documents: {
      budget: budget ? { url: budget.source_url, date: budget.date.slice(0, 10) } : null,
      gazette: gazette ? { url: gazette.source_url, date: gazette.date.slice(0, 10) } : null,
      foiPage: foiPage?.link || null,
      forms: pdfs.filter((m) => /baranj|барањ|obrazec|образец|formular/i.test(decodeURIComponent(m.source_url))).length,
    },
  })
  console.log(`Done in ${Math.round((Date.now() - new Date(started).getTime()) / 1000)} s`)
  return result
}

// CLI
if (isMain(import.meta.url)) {
  const [slug, siteArg] = process.argv.slice(2)
  if (!slug) { console.error('Usage: node kit/audit.mjs <slug> [https://site]'); process.exit(1) }
  const regPath = new URL('./registry.json', import.meta.url)
  const reg = existsSync(regPath) ? JSON.parse(readFileSync(regPath, 'utf8')) : {}
  const site = (siteArg || reg[slug]?.site || '').replace(/\/$/, '')
  if (!site) { console.error(`No site known for "${slug}". Pass the address: node kit/audit.mjs ${slug} https://…`); process.exit(1) }
  const wordpress = siteArg ? (await get(site + '/wp-json/wp/v2/pages?per_page=1&_fields=id', { json: true })).ok : reg[slug]?.wordpress
  const out = await audit(slug, site, wordpress)
  mkdirSync(new URL('./audits/', import.meta.url), { recursive: true })
  writeFileSync(new URL(`./audits/${slug}.json`, import.meta.url), JSON.stringify(out, null, 1) + '\n')
  console.log(`Wrote kit/audits/${slug}.json`)
}
