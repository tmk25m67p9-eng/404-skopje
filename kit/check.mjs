#!/usr/bin/env node
/**
 * Runs the yardstick's technical checks on every site of one town, in a real browser, and writes kit/audits/<slug>-checks.json.
 * Public pages only, one at a time, with a pause, obeying robots.txt (kit/lib/polite.mjs). A rendered page loads its own files as it would for any
 * visitor; the pacing is between pages and between the tool's own requests. Needs Chromium (npm run setup).
 *
 *   node kit/check.mjs karpos                       (sites from kit/sites/<slug>.json)
 *   node kit/check.mjs strumica https://strumica.gov.mk https://example.mk
 *
 * Areas covered (docs/BENCHMARK.md): A accessibility (axe-core, WCAG 2.0 to 2.2 A and AA plus best practice), H privacy (third-party requests,
 * trackers, cookies before consent, privacy notice), I security hygiene (HTTPS, redirect, HSTS, headers, certificate, mail authentication,
 * exposed software version), M emergencies (any warning or emergency information on the home page), N inclusion (language, phone layout,
 * page weight, other languages). These are measurements, not judgements: a person reads them and writes the findings.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { promises as dns } from 'node:dns'
import { isIP } from 'node:net'
import tls from 'node:tls'
import { launchBrowser, newVisitor, openPage, quiet } from './lib/browser.mjs'
import { pace, politeFetch } from './lib/polite.mjs'

const AXE = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8')
const slug = process.argv[2]
if (!slug) { console.error('usage: node kit/check.mjs <town> [site urls...]'); process.exit(1) }
const flags = process.argv.slice(3).filter((g) => g.startsWith('--'))
const given = process.argv.slice(3).filter((g) => !g.startsWith('--'))
// the usability proxies (kit/usability.mjs): with --usability-only nothing else is run
if (flags.includes('--usability-only')) { const { runUsability } = await import('./usability.mjs'); await runUsability(slug, flags); process.exit(0) }
const file = `kit/sites/${slug}.json`
// sites marked with a group (the schools) are listed for the usability tasks; the town-wide audit leaves them out unless --all is given
const all = flags.includes('--all')
const sites = given.length ? given.map((u, i) => ({ id: `site${i + 1}`, name: u, url: u })) : existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')).filter((x) => all || !x.group) : []
if (!sites.length) { console.error(`no sites: give urls or create ${file}`); process.exit(1) }

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const TRACKERS = /google-analytics|googletagmanager|doubleclick|googlesyndication|facebook\.(net|com)|fbcdn|connect\.facebook|hotjar|clarity\.ms|matomo|piwik|addthis|sharethis|twitter\.com|platform\.twitter|linkedin\.com\/px|tiktok|yandex|mc\.yandex/i
const FONTS = /fonts\.googleapis|fonts\.gstatic|use\.typekit|fontawesome\.com/i
const EMBED = /youtube\.com|youtu\.be|vimeo|maps\.google|google\.com\/maps|twitter|facebook\.com\/plugins/i
const EMERGENCY = /вонредн|предупредув|прекин на вода|без вода|без струја|пожар|невреме|поплав|евакуац|112|alert|emergency|warning|outage/i
const PRIVACY = /приватност|заштита на личн|колачиња|cookie|privacy|политика за/i

const regDomain = (host) => {
  const p = host.replace(/^www\./, '').split('.')
  const sl = ['com', 'gov', 'org', 'edu', 'net', 'co']
  return p.length > 2 && sl.includes(p[p.length - 2]) ? p.slice(-3).join('.') : p.slice(-2).join('.')
}

async function certInfo(host) {
  if (isIP(host)) return { valid: false, error: 'an address without a name has no certificate', expires: null, issuer: null }
  return pace(`https://${host}/`, () => new Promise((resolve) => {
    const s = tls.connect({ host, port: 443, servername: host, timeout: 10000, rejectUnauthorized: false }, () => {
      const c = s.getPeerCertificate(); const ok = s.authorized
      s.end()
      resolve({
        valid: ok,
        error: ok ? null : String(s.authorizationError),
        expires: c?.valid_to ? new Date(c.valid_to).toISOString().slice(0, 10) : null,
        issuer: c?.issuer?.O || c?.issuer?.CN || null,
      })
    })
    s.on('error', (e) => resolve({ valid: false, error: String(e.message), expires: null, issuer: null }))
    s.on('timeout', () => { s.destroy(); resolve({ valid: false, error: 'timeout', expires: null, issuer: null }) })
  }))
}
async function txt(name) { try { return (await dns.resolveTxt(name)).map((r) => r.join('')) } catch { return [] } }

async function siteLevel(url) {
  const u = new URL(url); const host = u.hostname; const out = { host }
  const get = async (target) => { try { const r = await politeFetch(target, { redirect: 'manual', ms: 15000 }); await r.body?.cancel(); return r } catch (e) { return { error: String(e.message) } } }
  const http = await get(`http://${host}/`)
  out.httpRedirectsToHttps = http.error ? null : (http.status >= 300 && http.status < 400 && /^https:/i.test(http.headers.get('location') || ''))
  out.httpStatus = http.error ?? http.status
  const https = await get(`https://${host}/`)
  out.httpsReachable = !https.error
  if (!https.error) {
    const h = https.headers
    out.headers = {
      hsts: !!h.get('strict-transport-security'),
      csp: !!h.get('content-security-policy'),
      xFrame: !!(h.get('x-frame-options') || /frame-ancestors/.test(h.get('content-security-policy') || '')),
      noSniff: /nosniff/i.test(h.get('x-content-type-options') || ''),
      referrer: !!h.get('referrer-policy'),
      server: h.get('server') || null,
      poweredBy: h.get('x-powered-by') || null,
    }
  }
  out.cert = await certInfo(host)
  const rd = regDomain(host)
  const spf = (await txt(rd)).filter((t) => /^v=spf1/i.test(t)); const dmarc = (await txt(`_dmarc.${rd}`)).filter((t) => /^v=DMARC1/i.test(t))
  out.mail = { domain: rd, spf: spf.length > 0, dmarc: dmarc.length > 0, dmarcPolicy: (dmarc[0]?.match(/p=(\w+)/) || [])[1] || null }
  const sec = await get(`https://${host}/.well-known/security.txt`); out.securityTxt = !sec.error && sec.status === 200
  const rob = await get(`https://${host}/robots.txt`); out.robots = !rob.error && rob.status === 200
  return out
}

async function pageCheck(browser, url, siteHost) {
  const computer = await newVisitor(browser, { viewport: { width: 1280, height: 900 } }), page = await computer.newPage()
  const reqs = []
  page.on('response', (r) => reqs.push({ url: r.url(), status: r.status(), type: r.request().resourceType(), bytes: Number(r.headers()['content-length'] || 0) }))
  const res = { url }
  try {
    const resp = await openPage(page, url)
    res.status = resp?.status() ?? null; res.finalUrl = page.url()
    res.loadMs = await page.evaluate(() => Math.round(performance.getEntriesByType('navigation')[0]?.loadEventEnd ?? 0))
    await quiet(page)
    // accessibility
    await page.evaluate(AXE)
    const axe = await page.evaluate(async () => {
      const r = await window.axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] },
      })
      return {
        version: window.axe.version,
        violations: r.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          help: v.help,
          nodes: v.nodes.length,
          sample: v.nodes[0]?.html.slice(0, 600),
        })),
        incomplete: r.incomplete.length,
      }
    })
    // the sample keeps only the tag and its class, id, role and type: no text, addresses or descriptions, which could name a person
    for (const v of axe.violations) {
      const tag = v.sample?.match(/^<([a-z0-9-]+)/i)?.[1]
      v.sample = tag ? `<${tag}${(v.sample.match(/^<[^>]*/)[0].match(/\s(?:class|id|role|type)="[^"]*"/g) ?? []).join('')}>`.slice(0, 160) : null
    }
    res.axe = axe
    // page facts
    res.facts = await page.evaluate(([eSrc, pSrc]) => {
      const q = (s) => document.querySelector(s)
      const text = document.body.innerText || ''
      const imgs = [...document.images]
      return {
        title: document.title, lang: document.documentElement.lang || null,
        viewportMeta: !!q('meta[name=viewport]'), generator: q('meta[name=generator]')?.content || null,
        h1: document.querySelectorAll('h1').length, images: imgs.length, imagesNoAlt: imgs.filter((i) => !i.hasAttribute('alt') || !i.alt.trim()).length,
        hreflang: [...document.querySelectorAll('link[rel=alternate][hreflang]')].map((l) => l.hreflang),
        langSwitch: [...document.querySelectorAll('a')].filter((a) => /^(en|english|al|shqip|ελληνικά|gr|еn|mk)$/i.test((a.textContent || '').trim()) || /\/(en|al|gr)\/?$/i.test(a.getAttribute('href') || '')).length,
        emergencyHits: (text.match(new RegExp(eSrc, 'gi')) || []).slice(0, 8),
        privacyLink: [...document.querySelectorAll('a')].some((a) => new RegExp(pSrc, 'i').test(a.textContent || '')),
        cookieBanner: !!q('[id*=cookie i],[class*=cookie i],[id*=consent i],[class*=consent i],[class*=gdpr i]'),
        forms: document.forms.length, textLength: text.length,
        links: (() => { const nav = [...new Set([...document.querySelectorAll('header a[href], nav a[href], .menu a[href], [class*=menu] a[href]')].map((a) => a.href))]; const all = [...new Set([...document.querySelectorAll('a[href]')].map((a) => a.href))]; return (nav.length >= 4 ? nav : [...nav, ...all]).slice(0, 80) })(),
        httpLinks: [...document.querySelectorAll('a[href^="http://"],img[src^="http://"],script[src^="http://"],link[href^="http://"]')].length,
      }
    }, [EMERGENCY.source, PRIVACY.source])
    res.cookies = (await computer.cookies(page.url())).map((c) => ({ name: c.name, domain: c.domain, secure: c.secure, session: c.expires === -1 }))
    // requests
    const hosts = {}
    for (const r of reqs) { try { const h = new URL(r.url).hostname; if (h) hosts[h] = (hosts[h] || 0) + 1 } catch { /* data: addresses have no host */ } }
    const own = regDomain(siteHost)
    const third = Object.entries(hosts).filter(([h]) => regDomain(h) !== own)
    res.requests = {
      total: reqs.length,
      bytes: reqs.reduce((s, r) => s + r.bytes, 0),
      thirdParty: third.map(([host, n]) => ({ host, n, tracker: TRACKERS.test(host), font: FONTS.test(host), embed: EMBED.test(host) })),
      httpRequests: reqs.filter((r) => r.url.startsWith('http://')).length,
      bigImages: reqs.filter((r) => r.type === 'image' && r.bytes > 500000).length,
      failed: reqs.filter((r) => r.status >= 400).length,
    }
    // phone layout
    const phone = await newVisitor(browser, { phone: true }), small = await phone.newPage()
    await openPage(small, url).finally(() => sleep(600))
    res.phone = await small.evaluate(() => ({ overflowX: document.documentElement.scrollWidth > window.innerWidth + 2, scrollWidth: document.documentElement.scrollWidth }))
    await phone.close()
  } catch (e) { res.error = String(e.message).slice(0, 200) }
  await computer.close()
  return res
}

const out = { slug, checked: new Date().toISOString().slice(0, 10), tool: '404 kit/check.mjs', sites: [] }
const browser = await launchBrowser({ args: ['--disable-features=HttpsUpgrades,HttpsFirstBalancedModeAutoEnable'] })
try {
  for (const s of sites) {
    console.log(`\n== ${s.name} ${s.url}`)
    const host = new URL(s.url).hostname
    const site = { ...s, level: await siteLevel(s.url), pages: [] }
    const home = await pageCheck(browser, s.url, host); site.pages.push(home)
    console.log(`  home: ${home.error ?? `${home.status}, ${home.axe?.violations.length} axe rules failed, ${home.requests?.thirdParty.length} third-party hosts`}`)
    const next = (home.facts?.links || []).filter((l) => {
      try {
        const u = new URL(l)
        return u.hostname === host && u.pathname !== '/' && !/\.(pdf|docx?|xlsx?|zip|rar|jpg|png)$/i.test(u.pathname) && l.split('#')[0] !== s.url
      } catch {
        return false
      }
    })
    for (const l of [...new Set(next.map((x) => x.split('#')[0]))].slice(0, 4)) {
      await sleep(1500)
      const p = await pageCheck(browser, l, host); site.pages.push(p)
      console.log(`  ${l.slice(0, 70)}: ${p.error ?? `${p.axe?.violations.length} axe rules failed`}`)
    }
    // the addresses found on a page are only used to pick the next ones: only their number is stored, as news addresses can carry names
    for (const p of site.pages) if (p.facts) p.facts.links = p.facts.links.length
    out.sites.push(site)
    await sleep(2000)
  }
} finally { await browser.close() }
mkdirSync('kit/audits', { recursive: true })
writeFileSync(`kit/audits/${slug}-checks.json`, JSON.stringify(out, null, 2))
console.log(`\nwrote kit/audits/${slug}-checks.json`)
// and the usability proxies, on the real sites, when the town has tasks (skip with --no-usability)
if (!flags.includes('--no-usability') && !given.length && existsSync(`kit/tasks/${slug}.json`)) { const { runUsability } = await import('./usability.mjs'); await runUsability(slug, flags) }
