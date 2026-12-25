/**
 * The thinking behind kit/weekly-check.mjs, apart from the network, the clock and the disk, so that it can be tested without them.
 *
 *   addressesOf(files)        every cited address, with the findings that cite it
 *   visitAll(addresses, …)    asks for each once, never two requests at a time to one site; returns what each answered
 *   secondLook(run, …)       asks once more, some minutes later, for what did not open
 *   compare(state, run)       the new state, and what changed since the last run
 *   report / monday           the two lists people read
 *
 * What is kept between runs is addresses, answers, dates and fingerprints. Never the text of a page.
 */
import { createHash } from 'node:crypto'

export const PORTAL = 'e-nabavki.gov.mk'
/** Sites that refuse automated visitors: never asked, always reported as not checked. */
const SKIP = { 'cair.gov.mk': 'refuses automated visitors; it is checked once a month in a normal browser' }
/** Only whether it opens: the text of these pages is made by scripts or differs for every visitor. */
const OPEN_ONLY = new Set(['www.youtube.com'])
const FILE = /\.(pdf|docx?|xlsx?|pptx?|odt|ods|csv|zip|rar|7z|jpe?g|png|gif|webp|mp4)$/i

const hostOf = (u) => new URL(u).hostname
export const isFile = (u) => FILE.test(new URL(u).pathname)
const skipped = (host) => Object.keys(SKIP).find((s) => host === s || host.endsWith(`.${s}`))
const hash = (s, n = 16) => createHash('sha256').update(s).digest('hex').slice(0, n)

/** files: [{ town, findings: [{ number, url, importance }] }], as in public/towns/<place>/data/<place>-findings.json */
export function addressesOf(files) {
  const cited = {}
  for (const { town, findings } of files) for (const f of findings) if (f.url) (cited[f.url] ??= []).push({ place: town, n: f.number })
  return cited
}

// ---------------------------------------------------------------- the readable text of a page, as a set of lines

const ENTITY = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }
const point = (n, whole) => (n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : whole)
const decode = (s) => s.replace(/&(?:#(\d+)|#x([\da-f]+)|([a-z]+));/gi, (m, d, x, name) => (d ? point(+d, m) : x ? point(parseInt(x, 16), m) : ENTITY[name.toLowerCase()] ?? m))
const MONTH = '(?:јан|фев|мар|апр|мај|јун|јул|авг|сеп|окт|ное|дек|jan|feb|mar|apr|may|maj|jun|jul|aug|sep|oct|okt|nov|dec|dek|shk|pri|qer|kor|gus|sht|tet|nën|nen|dhj)[\\p{L}]*\\.?'
const DATES = [
  /\b\d{4}-\d{2}-\d{2}(?:t[\d:.+z-]+)?/gu,
  /\b\d{1,2}[./]\s?\d{1,2}[./]\s?\d{4}/gu,
  new RegExp(`(?<!\\d)\\d{1,2}\\.?\\s${MONTH},?\\s\\d{4}`, 'gu'),
  new RegExp(`(?<!\\p{L})${MONTH}\\s\\d{1,2},?\\s\\d{4}`, 'gu'),
  /\b\d{1,2}:\d{2}:\d{2}\b/gu,
  /(?:пред|para)\s\d+\s\p{L}+/gu, /\b\d+\s\p{L}+\sago\b/gu,
]
const COUNTER = /посет|прегледи|прегледан|онлајн|корисници|views?\b|visit|online|vizit|shikime|hits|°|℃/u

/**
 * Lines of text without what differs by itself: dates and times, "3 hours ago", the numbers in visitor counters and weather.
 * The price: a page where only a date changed counts as unchanged. The Monday run reads the pages; this only points.
 */
export function linesOf(html) {
  const text = decode(html.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<(script|style|noscript|template|svg|iframe|select)\b[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<\/?(?:p|div|li|ul|ol|br|hr|h[1-6]|t[rdh]|table|section|article|header|footer|nav|main|aside|title|option|button|form|label|dt|dd|figcaption|blockquote|a)\b[^>]*>/gi, '\n').replace(/<[^>]*>/g, ''))
  const lines = new Set()
  for (const raw of text.split('\n')) {
    let l = raw.normalize('NFKC').toLowerCase().replace(/[\s\u200b\u00ad]+/g, ' ').trim()
    for (const d of DATES) l = l.replace(d, '')
    if (COUNTER.test(l)) l = l.replace(/\d+/g, '')
    if (/[\p{L}\d]/u.test(l)) lines.add(l.trim())
  }
  return lines
}
/** A line with its numbers taken out, as a short fingerprint: enough to know "the visitor line" again without keeping it. */
const shape = (line) => hash(line.replace(/\d+/g, '#'), 10)
/** What two visits minutes apart did not both show: it differs on every visit, so it says nothing. */
export function restless(a, b) {
  return [...new Set([...[...a].filter((l) => !b.has(l)), ...[...b].filter((l) => !a.has(l))].map(shape))]
}
/** Lines that at least three pages and half of a site's pages share: menus, footers, the latest news beside every text. */
export function shared(pages) {
  const own = new Map(pages.map((p) => [p.final, p.lines])), count = new Map()
  for (const lines of own.values()) for (const l of lines) count.set(l, (count.get(l) ?? 0) + 1)
  return new Set([...count].filter(([, c]) => c >= 3 && c * 2 >= own.size).map(([l]) => l))
}
export function fingerprint(lines, common = new Set(), ignore = []) {
  const drop = new Set(ignore)
  return hash([...lines].filter((l) => !common.has(l) && !drop.has(shape(l))).sort().join('\n'))
}
const characters = (lines) => [...lines].reduce((s, l) => s + l.length, 0)

// ---------------------------------------------------------------- asking

const CERT = /CERT|SELF_SIGNED|UNABLE_TO|ALTNAME|ERR_TLS/
/**
 * One address. kind: ok | gone (4xx) | server (5xx) | net (no answer) | refused | robots | cert | down (robots.txt itself did not answer, so nothing may be read)
 * get(url, options) must behave like politeFetch, and seen like its robotsSeen.
 */
export async function visit(url, { get, seen = {} }) {
  let target = url, method = isFile(url) ? 'HEAD' : 'GET'
  try {
    for (let hop = 0; hop < 7; hop++) {
      const r = await get(target, { method, redirect: 'manual', ms: 30000 })
      const to = r.headers.get('location')
      if (r.status >= 300 && r.status < 400 && to) { await r.body?.cancel(); target = new URL(to, target).href; continue }
      // some servers do not know HEAD: ask in the ordinary way and stop after the headers
      if (method === 'HEAD' && [404, 405, 501].includes(r.status)) { method = 'GET'; continue }
      const type = r.headers.get('content-type') ?? ''
      const answer = { final: target, detail: `HTTP ${r.status}` }
      if (!r.ok) { await r.body?.cancel(); return { ...answer, kind: [401, 403, 429].includes(r.status) ? 'refused' : r.status >= 500 ? 'server' : 'gone', limit: r.status === 429 } }
      if (isFile(url) || !/html|text\/plain|^$/i.test(type)) {
        await r.body?.cancel()
        if (isFile(url) && /html/i.test(type)) return { ...answer, kind: 'gone', detail: 'a page instead of the file' }
        const h = (k) => r.headers.get(k) ?? ''
        const mark = h('content-length') + h('last-modified') || h('etag')
        return { ...answer, kind: 'ok', file: true, fp: mark ? hash(`${type}|${mark}`) : null }
      }
      return { ...answer, kind: 'ok', lines: linesOf(await r.text()) }
    }
    return { kind: 'gone', final: url, detail: 'redirects without end' }
  } catch (e) {
    const code = String(e.cause?.code || (e.name === 'Error' ? e.message : e.name))
    if (e.robots) {
      // politeFetch says "not allowed" for a rule, and also when robots.txt could not be read at all: those are different things
      const said = seen[new URL(target).origin] ?? ''
      if (CERT.test(said)) return { kind: 'cert', final: target, detail: 'its certificate cannot be verified' }
      if (/unreachable|HTTP 5/.test(said)) return { kind: hostOf(target) === hostOf(url) ? 'down' : 'net', final: target, detail: said.replace(', so nothing read', '') }
      return { kind: 'robots', final: target, detail: 'robots.txt does not allow it' }
    }
    if (CERT.test(code)) return { kind: 'cert', final: target, detail: 'its certificate cannot be verified' }
    return { kind: 'net', final: target, detail: code === 'TimeoutError' ? 'no answer in 30 seconds' : code }
  }
}

/** The site a host belongs to: www.x.gov.mk, gis.x.gov.mk and x.gov.mk are one, so that it never gets two requests at once. */
export const siteOf = (host) => (/^[\d.]+$/.test(host) ? host : host.split('.').slice(/\.(gov|edu|com|org)\.mk$/.test(host) ? -3 : -2).join('.'))
/** Calls work(items) for each site's items, up to eight sites side by side, the longest lists first. */
async function perSite(items, host, work) {
  const groups = Object.values(Object.groupBy(items, (x) => siteOf(host(x)))).sort((a, b) => b.length - a.length)
  await Promise.all(Array.from({ length: 8 }, async () => { while (groups.length) await work(groups.shift()) }))
}

/** Every address once. Eight sites are asked side by side, each with one request at a time. */
export async function visitAll(urls, { get, seen, say = () => {} }) {
  const queues = new Map(), results = {}, sites = {}
  for (const u of urls) { const h = hostOf(u); if (!queues.has(h)) queues.set(h, []); queues.get(h).push(u) }
  const lanes = [...queues].map(([host, left]) => ({ host, left, done: [], total: left.length }))
  const close = (lane, kind, detail) => { for (const u of lane.left) results[u] = { kind, detail, unasked: true }; lane.left = [] }
  let n = 0
  await perSite(lanes, (l) => l.host, async (own) => { for (const lane of own) while (lane.left.length) {
    const u = lane.left.shift(), r = results[u] = await visit(u, { get, seen })
    lane.done.push(u); n += 1
    if (n % 25 === 0) say(`  ${n} of ${urls.length} asked`)
    const last3 = lane.done.slice(-3).map((x) => results[x].kind)
    if (r.kind === 'down') { sites[lane.host] = r.detail; close(lane, 'down', r.detail) }
    // it stopped answering, now or halfway: the site is the news, not these three pages
    else if (last3.length === 3 && last3.every((k) => k === 'net')) { sites[lane.host] = r.detail; for (const x of lane.done.slice(-3)) results[x].kind = 'down'; close(lane, 'down', r.detail) }
    // told to slow down, or refused three times and never let in: leave
    else if (r.limit || (lane.done.length === 3 && last3.every((k) => k === 'refused'))) close(lane, 'refused', r.detail)
  } })
  for (const { host, done, total } of lanes) {
    const kinds = done.map((u) => results[u].kind)
    if (!sites[host] && kinds.every((k) => k === 'net' || k === 'server') && (total > 1 || kinds[0] === 'net')) {
      sites[host] = results[done[0]].detail
      for (const u of done) results[u].kind = 'down'
    }
  }
  return { results, sites }
}

/**
 * What did not open is asked for once more after a pause, so that a short fault is not called a failure.
 * A site that did not answer at all is taken as it is the second time; of any other site only the pages that now open are taken.
 */
export async function secondLook({ results, sites }, { pause = async () => {}, again = () => {}, ...tools }) {
  const failed = Object.keys(results).filter((u) => results[u].kind === 'down' || BROKEN.has(results[u].kind))
  if (!failed.length) return { results, sites, opened: 0 }
  await pause(failed.length)
  for (const u of failed) again(u)
  const second = await visitAll(failed, tools), out = { ...results }, still = { ...sites }
  for (const h of Object.keys(sites)) { delete still[h]; if (second.sites[h]) still[h] = second.sites[h] }
  for (const u of failed) if (sites[hostOf(u)] || second.results[u].kind === 'ok') out[u] = second.results[u]
  return { results: out, sites: still, opened: failed.filter((u) => out[u].kind === 'ok').length }
}

/** Adds the fingerprints. `again(url)` visits a page a second time; it is used for new pages and for those that look changed. */
export async function readTexts(results, state, again) {
  const byHost = Object.groupBy(Object.entries(results).filter(([, r]) => r.lines), ([u]) => hostOf(u))
  await perSite(Object.entries(byHost), ([host]) => host, async (own) => { for (const [host, pages] of own) {
    const common = shared(pages.map(([, r]) => r))
    for (const [u, r] of pages) {
      if (OPEN_ONLY.has(host) || characters(r.lines) < 40) { r.fp = null; continue } // nothing readable: only "opens" is known
      const old = state.addresses?.[u], known = old?.ignore ?? []
      r.ignore = known
      r.fp = fingerprint(r.lines, common, known)
      if (old?.fp === r.fp) continue
      const second = await again(u)
      if (!second?.lines) { if (old?.fp) r.unsure = true; continue }
      const fresh = restless(r.lines, second.lines).filter((s) => !known.includes(s))
      if (!fresh.length) continue
      r.ignore = [...known, ...fresh].slice(-300)
      r.fp = fingerprint(r.lines, common, r.ignore)
      // the old fingerprint included these parts, so the two cannot be compared: say so instead of calling it a change
      if (old?.fp) r.unsure = true
    }
  } })
  for (const r of Object.values(results)) delete r.lines
}

// ---------------------------------------------------------------- comparing with the last run

const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5)
/**
 * Weekly checks in a row with the same answer, and the day the last of them was counted. A run less than five days after that day belongs to
 * the same week (a test, or a run started again); more than ten days means that a week was missed, and the count starts again.
 */
const inRow = (prev, same, date) => {
  const gap = prev && same ? daysBetween(prev.counted ?? prev.date, date) : Infinity
  return gap < 5 ? { weeks: prev.weeks ?? 1, counted: prev.counted ?? prev.date } : { weeks: gap <= 10 ? (prev.weeks ?? 1) + 1 : 1, counted: date }
}
const plain = (u) => {
  let p = u
  try {
    p = decodeURI(u)
  } catch {
    /* not valid percent codes: compare as it is */
  }
  return p
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/#.*$/, '')
    .replace(/\/$/, '')
}
const isHome = (u) => new URL(u).pathname === '/' && !new URL(u).search
const BROKEN = new Set(['gone', 'server', 'net'])
const KEEP_EVENTS = 120

/**
 * run: { date, results, sites, portal: { up, detail } }.
 * An address counts as broken after two weekly checks in a row, and as open again after two. A week it could not be asked is neither, and starts the count again.
 */
export function compare(state, { date, results, sites, portal }) {
  const events = [], next = { date, portal: null, sites: {}, addresses: {}, events: [] }
  const add = (type, about, text) => events.push({ date, type, about, text })

  const wasUp = state.portal
  next.portal = { up: portal.up, detail: portal.detail, date, ...inRow(wasUp, wasUp?.up === portal.up, date) }
  if (wasUp && wasUp.up !== portal.up) add('portal', PORTAL, portal.up ? 'answers again' : `does not answer (${portal.detail})`)

  for (const [host, detail] of Object.entries(sites)) {
    const was = state.sites?.[host]
    next.sites[host] = { detail, date, ...inRow(was, true, date) }
    if (state.date && !was) add('site', host, `the whole site does not answer (${detail})`)
    if (next.sites[host].weeks === 2 && was?.weeks !== 2) add('site2', host, 'the whole site has not answered for two weeks in a row')
  }
  const asked = new Set(Object.keys(results).map(hostOf))
  for (const host of Object.keys(state.sites ?? {})) if (!sites[host] && asked.has(host)) add('site', host, 'the site answers again')

  for (const [u, r] of Object.entries(results)) {
    const was = state.addresses?.[u]
    if (r.kind !== 'ok' && !BROKEN.has(r.kind)) { // not checked: what was known stays as it was
      next.addresses[u] = { ...was, unchecked: { kind: r.kind, detail: r.detail } }
      if (state.date && r.kind !== 'down' && was && was.unchecked?.kind !== r.kind) add('unread', u, `cannot be read: ${r.detail}`)
      continue
    }
    const open = r.kind === 'ok', same = was?.open === open
    const now = { open, detail: r.detail, date, ...inRow(was, same, date) }
    now.broken = was?.broken ?? false // two weeks in a row at some time, and not open for two since
    if (!open) {
      if (now.weeks >= 2 && !now.broken) { now.broken = true; add('broken', u, `has not opened for two weeks in a row (${r.detail})`) }
      else if (state.date && was?.open !== false && !now.broken) add('shut', u, `did not open (${r.detail})`)
      for (const k of ['final', 'fp', 'file', 'ignore', 'stir']) if (was?.[k] !== undefined) now[k] = was[k]
    } else {
      if (was?.broken && was.open === false) add('opens', u, 'opens, after it was broken')
      if (now.broken && now.weeks >= 2) { now.broken = false; add('opens2', u, 'opens again, two weeks in a row') }
      now.final = plain(r.final) === plain(u) ? undefined : r.final
      if (now.final && was?.open !== undefined && plain(now.final) !== plain(was.final ?? u))
        add('moved', u, isHome(now.final) && !isHome(u) ? 'now leads to the home page of the site' : `now leads to ${now.final}`)
      else if (!now.final && was?.final) add('moved', u, 'opens at its own address again')
      now.fp = r.fp; now.file = r.file; if (r.ignore?.length) now.ignore = r.ignore
      // `stir`: weeks in a row with a different text. After the third it is a page that always changes, and is no longer listed
      const changed = was?.fp && r.fp && was.fp !== r.fp && !r.unsure
      const sameWeek = was && now.counted === (was.counted ?? was.date)
      now.stir = changed ? (sameWeek ? Math.max(1, was.stir ?? 0) : (was.stir ?? 0) + 1) : sameWeek ? was.stir ?? 0 : 0
      if (changed && now.stir <= 3)
        add(
          'text',
          u,
          r.file
            ? 'the file is different (size or date)'
            : now.stir === 3
              ? 'the text changed for the third week in a row; it is not listed again until it is still for a week'
              : 'the text changed',
        )
      now.unsure = r.unsure || undefined
    }
    next.addresses[u] = now
  }
  next.events = [...(state.events ?? []).filter((e) => daysBetween(e.date, date) < KEEP_EVENTS), ...events]
  return { state: next, events }
}

// ---------------------------------------------------------------- what people read

const short = (u) => { let p = u; try { p = decodeURI(u) } catch { /* as it is */ } return p.replace(/[<>|`\s]/g, '') }
/** "Karpoš 23, 45; Centar 4" */
export function who(cites, names) {
  const by = {}
  for (const { place, n } of cites) (by[place] ??= new Set()).add(n)
  return Object.entries(by).map(([p, ns]) => `${names[p] ?? p} ${[...ns].sort((a, b) => a - b).join(', ')}`).join('; ')
}
const ofHost = (cited, host) => Object.entries(cited).filter(([u]) => hostOf(u) === host).flatMap(([, c]) => c)
const eventLine = (e, cited, names, dated) => {
  const cites = e.about === PORTAL ? null : cited[e.about] ?? (e.about.includes('/') ? [] : ofHost(cited, e.about))
  if (cites && !cites.length) return null // no finding cites it any more
  return `- ${dated ? `${e.date}: ` : ''}${cites ? `**${who(cites, names)}**: ` : ''}${short(e.about)} ${e.text}`
}
const list = (title, rows) => (rows.length ? [`\n## ${title}`, ...rows] : [])
const count = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

export function report({ state, events, before, cited, names, seconds }) {
  const all = Object.entries(state.addresses), fresh = all.filter(([, a]) => !a.unchecked)
  const skip = Object.keys(cited).filter((u) => skipped(hostOf(u)))
  const row = ([u, a], text) => `- **${who(cited[u], names)}**: ${short(u)} (${text ?? a.detail})`
  const open = fresh.filter(([, a]) => a.open), shut = fresh.filter(([, a]) => !a.open)
  const compared = open.filter(([, a]) => a.fp && !a.unsure).length
  const changes = events.map((e) => eventLine(e, cited, names)).filter(Boolean)
  const by = {}
  for (const [u, a] of all) if (a.unchecked && a.unchecked.kind !== 'down') (by[a.unchecked.detail] ??= []).push(u)
  return [
    `# Weekly check of the addresses, ${state.date}`,
    'Written by `npm run check:weekly`. Nothing here is a finding: a person or the Monday run opens the page first.',
    `\n${count(fresh.length, 'address was', 'addresses were')} asked in ${Math.max(1, Math.round(seconds / 60))} min: ${open.length} open, ${shut.length} do not. ${compared} can be compared by text or file size; for the other ${open.length - compared} only whether they open is known. The procurement portal is ${state.portal.up ? 'up' : `down (${state.portal.detail}), ${count(state.portal.weeks, 'week')} in a row`}.`,
    `\n## What changed${before ? ` since ${before}` : ''}`,
    ...(before ? (changes.length ? changes : ['Nothing.']) : ['This is the first run, so there is nothing to compare with yet.']),
    ...list('Whole sites that do not answer', Object.entries(state.sites).map(([h, s]) => `- ${h} (${s.detail}), ${count(s.weeks, 'week')} in a row. Findings: ${who(ofHost(cited, h), names)}`)),
    ...list('Broken: did not open two weeks in a row', shut.filter(([, a]) => a.broken).map((x) => row(x))),
    ...list('Did not open this week; broken only if it is the same next week', shut.filter(([, a]) => !a.broken).map((x) => row(x))),
    ...list('Not checked', [
      ...Object.entries(SKIP).map(([h, why]) => [h, why, skip.filter((u) => skipped(hostOf(u)) === h)]).filter(([, , u]) => u.length).map(([h, why, u]) => `- ${h}: ${why}. ${count(u.length, 'address', 'addresses')}: ${who(u.flatMap((x) => cited[x]), names)}`),
      ...Object.entries(by).map(([why, u]) => `- ${why}: ${u.map((x) => `**${who(cited[x], names)}** ${short(x)}`).join('; ')}`),
    ]),
  ].join('\n') + '\n'
}

/** Weeks since a fixed Monday, so that the quarter moves on by one every Monday, also over the new year. */
export const quarterOf = (date) => ((Math.floor(daysBetween('2026-01-05', date) / 7) % 4) + 4) % 4

/** The Monday run's list: what the script flagged this week, every Substantial finding and a quarter of the rest. */
export function monday({ state, files, cited, names, date, since }) {
  const q = quarterOf(date), age = state.date ? daysBetween(state.date, date) : Infinity
  const flagged = (state.events ?? []).filter((e) => e.date >= since), hits = new Set()
  const mark = (cites) => { for (const c of cites ?? []) hits.add(`${c.place}/${c.n}`) }
  for (const e of flagged) mark(cited[e.about] ?? (e.about === PORTAL || e.about.includes('/') ? [] : ofHost(cited, e.about)))
  for (const [u, a] of Object.entries(state.addresses ?? {})) if (a.broken) mark(cited[u])
  const rows = files.map(({ town, findings }) => {
    const readable = findings.filter((f) => !f.url || !skipped(hostOf(f.url)))
    const pick = (test) => readable.filter(test).map((f) => f.number)
    const isHit = (f) => hits.has(`${town}/${f.number}`), big = (f) => f.importance === 'substantial'
    return { town, flagged: pick(isHit), big: pick((f) => big(f) && !isHit(f)), rest: pick((f) => !big(f) && !isHit(f) && f.number % 4 === q), no: findings.length - readable.length }
  })
  const say = (ns) => ns.join(', ') || 'none'
  return [
    `# To check on ${date}`,
    age === Infinity ? '\n**The script has never run.** Run it first.' : age > 0 ? `\n**The script did not run today; its last result is ${age} days old (${state.date}).** Run it first. If it fails, start the summary with this.` : '\nThe script ran today.',
    `\n${rows.reduce((s, r) => s + r.flagged.length + r.big.length + r.rest.length, 0)} findings: flagged since ${since} or broken now, every Substantial one, and quarter ${q + 1} of 4 of the rest. No finding is listed twice.`,
    ...rows.map((r) => `\n## ${names[r.town] ?? r.town}\n- Flagged: ${say(r.flagged)}\n- Substantial: ${say(r.big)}\n- This week’s quarter: ${say(r.rest)}${r.no ? `\n- Not possible by program: ${r.no}, all on a site that refuses automated visitors. Mark them “not”.` : ''}`),
    ...list('What the script flagged', flagged.map((e) => eventLine(e, cited, names, true)).filter(Boolean)),
  ].join('\n') + '\n'
}

/** The addresses the script asks for itself. */
export const toAsk = (cited) => Object.keys(cited).filter((u) => hostOf(u) !== PORTAL && !skipped(hostOf(u)))
