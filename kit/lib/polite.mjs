/**
 * The manners every kit tool shares when it reads a real website: one request at a time, at least 1.1 seconds between requests to the same host,
 * robots.txt obeyed (also after a redirect), and a plain user agent with no contact details. Addresses on this computer are not slowed down.
 *
 *   politeFetch(url, options)   like fetch(); throws an error with .robots = true when robots.txt does not allow the address
 *   robotsOk(url)               whether robots.txt allows it
 *   pace(url, send)             waits for this host's turn, then calls `send`, for requests made some other way (a page in a browser: openPage in browser.mjs)
 *
 * An exception holds only for the town that names it, in src/towns/<town>/reading.json, with the date and the reason:
 *   certificateNotChecked   hosts whose certificate chain is incomplete; their pages are read without checking it
 *   captionsDespiteRobots   a video service's automatic captions are read although its robots.txt does not allow their address (kit/transcripts.py)
 * A new town has no such file. The site names every exception on its page about the method.
 */
import https from 'node:https'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export const UA = '404-kit/1.0'

const TOWNS = fileURLToPath(new URL('../../src/towns/', import.meta.url))
/** What a town's reading.json allows; empty for a town without one. */
export const exceptionsOf = (town) => { const file = `${TOWNS}${town}/reading.json`; return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {} }
const unverified = new Set((existsSync(TOWNS) ? readdirSync(TOWNS) : []).flatMap((town) => exceptionsOf(town).certificateNotChecked ?? []))
export const certificateNotChecked = (url) => { try { return unverified.has(new URL(url).hostname) } catch { return false } }

const lax = new https.Agent({ rejectUnauthorized: false, keepAlive: false }) // for the hosts above only, never for the whole process
/** fetch() without the certificate check: the same answer shape, no redirect following, body read whole. */
function insecureFetch(url, { method = 'GET', headers = {}, signal } = {}) {
  return new Promise((resolve, reject) => {
    if (!certificateNotChecked(url)) return reject(new Error('no town names this host in its reading.json'))
    const req = https.request(url, { method, headers, agent: lax, signal }, (res) => {
      const chunks = []
      res.on('data', (c) => chunks.push(c)); res.on('error', reject)
      res.on('end', () => {
        const h = new Headers(); for (const [k, v] of Object.entries(res.headers)) if (v != null) h.set(k, Array.isArray(v) ? v.join(', ') : v)
        const nobody = method === 'HEAD' || [101, 204, 205, 304].includes(res.statusCode)
        resolve(new Response(nobody ? null : Buffer.concat(chunks), { status: res.statusCode, statusText: res.statusMessage, headers: h }))
      })
    })
    req.on('error', reject); req.end()
  })
}
const get = (url, opts) => (certificateNotChecked(url) ? insecureFetch(url, opts) : fetch(url, opts))
const GAP = 1100
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
export const isLocal = (u) => /^(localhost|127\.0\.0\.1|\[::1\])$/.test(new URL(u).hostname)

function parseRobots(txt) {
  const groups = []
  let cur = null
  for (const raw of txt.split(/\r?\n/)) {
    const m = raw.replace(/#.*/, '').trim().match(/^([A-Za-z-]+)\s*:\s*(.*)$/)
    if (!m) continue
    const k = m[1].toLowerCase(), v = m[2].trim()
    if (k === 'user-agent') { if (!cur || cur.rules.length) { cur = { agents: [], rules: [] }; groups.push(cur) } cur.agents.push(v.toLowerCase()) }
    else if (cur && (k === 'disallow' || k === 'allow')) cur.rules.push([k, v])
  }
  const mine = groups.filter((g) => g.agents.some((a) => a !== '*' && a && '404-kit'.includes(a)))
  return (mine.length ? mine : groups.filter((g) => g.agents.includes('*'))).flatMap((g) => g.rules)
}
/** The longest matching rule wins; between equals, "allow". */
export function allowed(rules, path) {
  let best = null
  for (const [k, v] of rules) {
    if (!v) continue
    const re = new RegExp('^' + v.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\\$$/, '$'))
    if (re.test(path) && (!best || v.length > best.v.length || (v.length === best.v.length && k === 'allow'))) best = { k, v }
  }
  return !best || best.k === 'allow'
}

const last = {}            // host -> when the latest request to it was answered, or began if it still waits
/** The pause is counted from here. A request can leave later than it was asked for (a busy computer, a slow connection), so it is called again once there is an answer. */
export const restart = (url) => { last[new URL(url).hostname] = Date.now() }
let queue = Promise.resolve() // callers wait in one line, so requests are started one after another
export async function pace(url, send) {
  if (isLocal(url)) return send()
  const host = new URL(url).hostname
  const turn = queue.then(async () => {
    const wait = (last[host] ?? 0) + GAP - Date.now()
    if (wait > 0) await sleep(wait)
    restart(url)
  })
  queue = turn.catch(() => {})
  await turn
  try { return await send() } finally { restart(url) }
}

const robots = {} // origin -> rules
/** What was found at each origin's robots.txt, for reports. */
export const robotsSeen = {}
/** Lets a robots.txt that could not be read be asked for once more, later in the same run. One that was read stays as it was. */
export function askRobotsAgain(url) {
  const { origin } = new URL(url)
  if (/unreachable|HTTP 5/.test(robotsSeen[origin] ?? '')) { delete robots[origin]; delete robotsSeen[origin] }
}
export async function robotsOk(url) {
  if (isLocal(url)) return true
  const u = new URL(url)
  if (!(u.origin in robots)) {
    let rules = [], seen = 'none'
    try {
      const file = `${u.origin}/robots.txt`
      const r = await pace(file, () => get(file, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(20000) }))
      if (r.ok && /text|plain/.test(r.headers.get('content-type') || 'text')) { rules = parseRobots(await r.text()); seen = 'read' }
      // a server error is not permission: nothing more is read from this address
      else if (r.status >= 500) { rules = [['disallow', '/']]; seen = `HTTP ${r.status}, so nothing read` }
      else { seen = `HTTP ${r.status}`; await r.body?.cancel() }
    } catch (e) { rules = [['disallow', '/']]; seen = `unreachable (${e.cause?.code || e.name}), so nothing read` }
    robots[u.origin] = rules; robotsSeen[u.origin] = seen
  }
  return allowed(robots[u.origin], u.pathname + u.search)
}

export const refusal = (url) => Object.assign(new Error(`robots.txt does not allow ${url}`), { robots: true })

export async function politeFetch(url, { ms = 20000, redirect = 'follow', headers = {}, ...options } = {}) {
  let target = new URL(url).href
  for (let hop = 0; hop < 6; hop++) {
    if (!(await robotsOk(target))) throw refusal(target)
    const r = await pace(target, () => get(target, { ...options, redirect: 'manual', headers: { 'user-agent': UA, ...headers }, signal: AbortSignal.timeout(ms) }))
    const to = r.headers.get('location')
    if (redirect === 'manual' || r.status < 300 || r.status >= 400 || !to) return r
    await r.body?.cancel()
    if (r.status === 303 || ((r.status === 301 || r.status === 302) && options.method === 'POST')) { delete options.method; delete options.body }
    target = new URL(to, target).href
  }
  throw new Error('too many redirects')
}
