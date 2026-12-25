// The weekly check (kit/lib/weekly.mjs), with made-up sites: no network, no clock. Run with: npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { addressesOf, compare, fingerprint, linesOf, monday, quarterOf, readTexts, report, restless, secondLook, shared, siteOf, toAsk, visit, visitAll } from '../kit/lib/weekly.mjs'

const html = (body, headers = {}) => () => new Response(body, { headers: { 'content-type': 'text/html; charset=utf-8', ...headers } })
const status = (n, headers) => () => new Response(null, { status: n, headers })
const fail = (code) => { throw Object.assign(new TypeError('fetch failed'), { cause: { code } }) }
/** A made-up internet: address -> what answers. Notes every request. */
const net = (answers, log = []) => ({ log, get: async (url, o) => { log.push(`${o.method} ${url}`); const a = answers[url]; return a ? a(o) : status(404)() } })
const PORTAL_UP = { up: true, detail: 'HTTP 200' }
const A = 'https://a.gov.mk/x'
const week = (n, late = 0) => new Date(Date.UTC(2026, 11, 28 + 7 * n + late)).toISOString().slice(0, 10) // runs over the new year
/** One address through several weeks: each step is a kind, or null for a week without a run. Returns the events of each week. */
const live = (steps, extra = () => ({})) => {
  let state = {}
  const out = []
  steps.forEach((kind, i) => {
    if (!kind) {
      out.push([])
      return
    }
    const r = compare(state, { date: week(i), results: { [A]: { kind, detail: kind, final: A, ...extra(i) } }, sites: {}, portal: PORTAL_UP })
    state = r.state
    out.push(r.events.map((e) => e.type))
  })
  return { out, state }
}

test('what differs by itself is not a change: dates, times, counters, scripts, the order of parts', () => {
  const page = (date, visits, extra = '') => `<title>Буџет</title><script>var a="${visits}"</script><!-- ${visits} --><p>Денес е ${date}</p><div>Посети: ${visits}</div><p>Буџетот изнесува 1.200 денари</p>${extra}`
  const fp = (h) => fingerprint(linesOf(h))
  assert.equal(fp(page('23.12.2026', 100)), fp(page('24.12.2026', 131)))
  assert.equal(fp(page('23 декември 2026', 1)), fp(page('2 јануари 2027', 2)))
  assert.notEqual(fp(page('23.12.2026', 1)), fp(page('23.12.2026', 1, '<p>Ребаланс</p>')))
  assert.notEqual(fp('<p>Буџетот изнесува 1.200 денари</p>'), fp('<p>Буџетот изнесува 1.300 денари</p>'))
  assert.equal(fp('<p>а&amp;б</p><p>в</p>'), fp('<div>в</div>\n<div>А&#38;Б</div>'))
})

test('parts that all pages of a site share, and parts that differ between two visits, are left out', () => {
  const pages = ['1', '2', '3', '4'].map((n) => ({ final: n, lines: linesOf(`<p>мени</p><p>текст ${n}</p>`) }))
  assert.deepEqual([...shared(pages)], ['мени'])
  assert.deepEqual([...shared([pages[0], pages[0], pages[0]])], [], 'three addresses that lead to one page are one page')
  const [a, b] = [linesOf('<p>број 17</p><p>важно</p>'), linesOf('<p>број 99</p><p>важно</p>')], ignore = restless(a, b)
  assert.equal(fingerprint(a, undefined, ignore), fingerprint(b, undefined, ignore))
  assert.equal(fingerprint(a, undefined, ignore), fingerprint(linesOf('<p>важно</p>')))
})

test('only the addresses that can be asked are asked', () => {
  const cited = addressesOf([
    {
      town: 'a',
      findings: [
        { number: 1, url: A },
        { number: 4, url: A },
        { number: 2, url: 'https://e-nabavki.gov.mk/x#/1' },
        { number: 3, url: 'https://cair.gov.mk/x' },
        { number: 5, url: 'https://www.cair.gov.mk/x' },
        { number: 6, url: '' },
      ],
    },
  ])
  assert.deepEqual(toAsk(cited), [A])
  assert.deepEqual(cited[A].map((c) => c.n), [1, 4])
  assert.deepEqual(['www.a.gov.mk', 'gis.a.gov.mk', 'a.mk', 'www.a.mk', '217.16.84.66'].map(siteOf), ['a.gov.mk', 'a.gov.mk', 'a.mk', 'a.mk', '217.16.84.66'])
})

test('a file is asked for by its headers only, and a page in its place is not the file', async () => {
  const pdf = (len) => net({ 'https://a.gov.mk/b.pdf': status(200, { 'content-type': 'application/pdf', 'content-length': len }) })
  const n = pdf('10'), r = await visit('https://a.gov.mk/b.pdf', n)
  assert.deepEqual(n.log, ['HEAD https://a.gov.mk/b.pdf'])
  assert.equal(r.kind, 'ok')
  assert.notEqual(r.fp, (await visit('https://a.gov.mk/b.pdf', pdf('11'))).fp)
  assert.equal((await visit('https://a.gov.mk/b.pdf', net({ 'https://a.gov.mk/b.pdf': html('<p>нема</p>') }))).kind, 'gone')
})

test('each answer is called what it is', async () => {
  const kind = async (answer, seen) => (await visit(A, { ...net({ [A]: answer }), seen })).kind
  assert.equal(await kind(html('x')), 'ok')
  assert.equal(await kind(status(404)), 'gone')
  assert.equal(await kind(status(500)), 'server')
  assert.equal(await kind(status(403)), 'refused')
  assert.equal(await kind(() => fail('ECONNREFUSED')), 'net')
  assert.equal(await kind(() => fail('UNABLE_TO_VERIFY_LEAF_SIGNATURE')), 'cert')
  const robots = () => { throw Object.assign(new Error('robots'), { robots: true }) }
  assert.equal(await kind(robots, { 'https://a.gov.mk': 'read' }), 'robots')
  assert.equal(await kind(robots, { 'https://a.gov.mk': 'unreachable (ETIMEDOUT), so nothing read' }), 'down')
  const moved = await visit(A, net({ [A]: status(301, { location: '/y' }), 'https://a.gov.mk/y': html('x') }))
  assert.deepEqual([moved.kind, moved.final], ['ok', 'https://a.gov.mk/y'])
})

test('a site that is down is asked three times, not for every address; a refusal is not pressed', async () => {
  const urls = Array.from({ length: 9 }, (_, i) => `https://a.gov.mk/${i}`)
  const run = async (answer) => {
    const n = net(Object.fromEntries(urls.map((u) => [u, answer])))
    return { ...(await visitAll([...urls, 'https://b.mk/'], n)), asked: n.log.filter((l) => l.includes('a.gov')).length }
  }
  const down = await run(() => fail('ETIMEDOUT'))
  assert.equal(down.asked, 3)
  assert.deepEqual(Object.keys(down.sites), ['a.gov.mk'])
  assert.ok(urls.every((u) => down.results[u].kind === 'down'))
  assert.equal(down.results['https://b.mk/'].kind, 'gone')
  const no = await run(status(403))
  assert.equal(no.asked, 3)
  assert.ok(urls.every((u) => no.results[u].kind === 'refused') && !no.sites['a.gov.mk'])
  assert.equal((await run(status(429))).asked, 1)
  assert.equal((await run(status(404))).asked, 9)
})

test('a site never gets two requests at once, also over its www and other hosts', async () => {
  let now = 0, most = 0, all = 0, together = 0
  const get = async (url) => {
    const own = url.includes('a.gov.mk')
    all += 1
    together = Math.max(together, all)
    if (own) {
      now += 1
      most = Math.max(most, now)
    }
    await new Promise((r) => setTimeout(r, 2))
    if (own) now -= 1
    all -= 1
    return html('x')()
  }
  await visitAll(['https://a.gov.mk/1', 'https://www.a.gov.mk/2', 'https://gis.a.gov.mk/3', 'https://b.mk/', 'https://c.mk/'], { get })
  assert.equal(most, 1)
  assert.ok(together > 1, 'different sites are asked side by side')
})

test('one failure is not a finding: broken in the second week, open again in the second', () => {
  assert.deepEqual(live(['ok', 'gone', 'net', 'server', 'ok', 'ok', 'ok']).out, [[], ['shut'], ['broken'], [], ['opens'], ['opens2'], []])
  assert.deepEqual(live(['ok', 'gone', 'ok', 'gone']).out.flat(), ['shut', 'shut'], 'one week is not two')
  assert.deepEqual(live(['gone', null, 'gone']).out.flat(), [], 'a week without a run breaks the row')
  assert.deepEqual(live(['gone', 'down', 'gone']).out.flat(), [], 'a week the site was down is not a week the page was broken')
  assert.deepEqual(live(['gone', 'gone', 'ok', 'gone', 'ok', 'ok']).out.flat(), ['broken', 'opens', 'opens', 'opens2'])
})

test('a second run in the same week does not count as another week, and a late Monday run still does', () => {
  let state = {}
  const run = (date, kind) => {
    const r = compare(state, { date, results: { [A]: { kind, detail: kind, final: A } }, sites: {}, portal: PORTAL_UP })
    state = r.state
    return r.events.map((e) => e.type)
  }
  assert.deepEqual([run(week(0), 'gone'), run(week(0), 'gone'), run(week(0, 4), 'gone')].flat(), [])
  assert.deepEqual(run(week(1), 'gone'), ['broken'], 'the run on Friday did not move the count')
  assert.deepEqual(run(week(1), 'gone'), [], 'and it is said once')
  state = {}
  assert.deepEqual([run(week(0), 'gone'), run(week(1, 2), 'gone')].flat(), ['broken'])
})

test('what did not open is asked for once more, after a pause', async () => {
  const B = 'https://a.gov.mk/y', C = 'https://b.mk/', D = 'https://c.mk/'
  let later = false
  const tools = net({
    [A]: () => html('x')(), [B]: () => (later ? html('x')() : status(500)()), [C]: () => (later ? html('x')() : fail('ETIMEDOUT')), [D]: () => fail('ETIMEDOUT'),
  })
  const first = await visitAll([A, B, C, D], tools)
  assert.deepEqual(Object.keys(first.sites).sort(), ['b.mk', 'c.mk'])
  const asked = tools.log.length, forgotten = []
  const r = await secondLook(first, { ...tools, pause: async () => { later = true }, again: (u) => forgotten.push(u) })
  assert.deepEqual([A, B, C, D].map((u) => r.results[u].kind), ['ok', 'ok', 'ok', 'down'])
  assert.deepEqual([Object.keys(r.sites), r.opened, tools.log.length - asked, forgotten.length], [['c.mk'], 2, 3, 3])
  later = false
  const page = await secondLook(await visitAll([A, B], tools), { ...tools })
  assert.deepEqual([page.results[B].kind, page.sites], ['server', {}], 'one page that fails twice is not a whole site')
})

test('a refusal is "not checked", said once, and changes nothing that was known', () => {
  const { out, state } = live(['ok', 'refused', 'refused', 'ok'], () => ({ fp: 'same' }))
  assert.deepEqual(out, [[], ['unread'], [], []])
  assert.equal(state.addresses[A].unchecked, undefined)
})

test('a changed text and a moved page are listed; a page that always changes is listed for three weeks only', () => {
  assert.deepEqual(live(['ok', 'ok', 'ok'], (i) => ({ fp: i ? 'b' : 'a' })).out, [[], ['text'], []])
  assert.deepEqual(live(['ok', 'gone', 'ok'], (i) => ({ fp: `${i}` })).out, [[], ['shut'], ['text']], 'compared with the last time it opened')
  assert.deepEqual(live(Array(7).fill('ok'), (i) => ({ fp: `${Math.min(i, 5)}` })).out, [[], ['text'], ['text'], ['text'], [], [], []])
  assert.deepEqual(live(['ok', 'ok', 'ok', 'ok'], (i) => ({ final: i === 1 || i === 2 ? 'https://a.gov.mk/' : A })).out, [[], ['moved'], [], ['moved']])
  assert.deepEqual(live(['ok', 'ok'], (i) => ({ final: i ? 'https://www.a.gov.mk/x/' : A })).out.flat(), [], 'www and a slash are not a move')
})

test('a part that differs on every visit is learned, and not called a change', async () => {
  let state = {}, turn = 0
  const long = 'Ова е доволно долг текст за страница што може да се спореди.'
  const page = () => html(`<p>${long}</p><p>фото ${'абвгдѓ'[turn++ % 6]}</p>`)
  const run = async (n, body) => {
    const tools = net({ [A]: body ?? (() => page()()) })
    const { results, sites } = await visitAll([A], tools)
    await readTexts(results, state, (u) => visit(u, tools))
    const r = compare(state, { date: week(n), results, sites, portal: PORTAL_UP })
    state = r.state
    return r.events.map((e) => e.type)
  }
  for (let n = 0; n < 5; n++) assert.deepEqual(await run(n), [], `week ${n}`)
  assert.deepEqual(await run(5, html(`<p>${long}</p><p>фото а</p><p>нов ред</p>`)), ['text'])
  assert.ok(!JSON.stringify(state).includes('текст') && !JSON.stringify(state).includes('фото'), 'no text of a page is kept')
})

test('a site that is down is one line, and its addresses are not listed as broken', () => {
  const cited = { [A]: [{ place: 'a', n: 1 }], 'https://a.gov.mk/y': [{ place: 'a', n: 2 }] }, names = { a: 'Место' }
  let state = compare({}, { date: week(0), results: Object.fromEntries(Object.keys(cited).map((u) => [u, { kind: 'ok', final: u, detail: 'HTTP 200' }])), sites: {}, portal: PORTAL_UP }).state
  const down = { results: Object.fromEntries(Object.keys(cited).map((u) => [u, { kind: 'down', detail: 'ETIMEDOUT' }])), sites: { 'a.gov.mk': 'ETIMEDOUT' }, portal: { up: false, detail: 'HTTP 503' } }
  const seen = []
  for (const n of [1, 2, 3]) { const r = compare(state, { date: week(n), ...down }); state = r.state; seen.push(r.events.map((e) => e.type)); if (n === 1) { const text = report({ ...r, before: week(0), cited, names, seconds: 60 }); assert.match(text, /\*\*Место 1, 2\*\*: a\.gov\.mk the whole site does not answer/); assert.doesNotMatch(text, /a\.gov\.mk\/[xy]/); assert.match(text, /portal is down/) } }
  assert.deepEqual(seen, [['portal', 'site'], ['site2'], []])
})

test('the Monday list has every flagged and every Substantial finding, and all the others within four weeks', () => {
  const findings = Array.from({ length: 20 }, (_, i) => ({ number: i + 1, importance: i < 3 ? 'substantial' : 'small', url: i === 19 ? 'https://cair.gov.mk/x' : `https://a.gov.mk/${i + 1}` }))
  const files = [{ town: 'a', findings }], cited = addressesOf(files), names = { a: 'Место' }
  const state = {
    date: '2026-12-28',
    addresses: {},
    events: [
      { date: '2026-12-24', type: 'text', about: 'https://a.gov.mk/7', text: 'the text changed' },
      { date: '2026-12-01', type: 'text', about: 'https://a.gov.mk/8', text: 'the text changed' },
    ],
  }
  const seen = new Set()
  for (const date of ['2026-12-28', '2027-01-04', '2027-01-11', '2027-01-18']) {
    const text = monday({ state, files, cited, names, date, since: '2026-12-21' })
    assert.match(text, /Flagged: 7\n- Substantial: 1, 2, 3\n/)
    assert.match(text, /Not possible by program: 1/)
    assert.equal(/did not run today/.test(text), date !== '2026-12-28')
    for (const n of text.match(/quarter: (.*)/)[1].matchAll(/\d+/g)) seen.add(Number(n[0]))
  }
  assert.deepEqual([...seen].sort((a, b) => a - b), Array.from({ length: 16 }, (_, i) => i + 4).filter((n) => n !== 7))
  assert.deepEqual(['2026-12-28', '2027-01-03', '2027-01-04'].map(quarterOf).map((q, _, [first]) => q === first), [true, true, false])
  assert.match(monday({ state: {}, files, cited, names, date: '2026-12-28', since: '2026-12-21' }), /has never run/)
})
