// What must hold in the data of a town (every place in site.json unless TOWN=slug[,slug] is set). Run with: npm test
import { describe, test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { listedWithData, withTowns } from '../scripts/towns.mjs'
import { homeExamples, standing } from '../scripts/home-examples.mjs'

const TOP = homeExamples().tries.budget ?? []
const SLUGS = process.env.TOWN ? process.env.TOWN.split(',').filter(Boolean) : listedWithData()
const json = (f) => JSON.parse(readFileSync(f, 'utf8'))

// inside describe() no test starts before every town's tests are known. Never add `--test-force-exit` to npm test: it quits before the last results are counted
describe('the data of each town', () => withTowns(SLUGS, async ({ slug, TOWN, load }) => {
  const D = `src/towns/${slug}`, name = (t) => `${slug}: ${t}`
  const { numbered } = await load('/src/town/numbered.ts')
  const all = numbered(TOWN.findings), ids = new Set(all.map((e) => e.n))

  const changes = TOWN.changes ?? { findings: [], method: [] } // a new town has no changes.ts and no recheck.ts yet
  const { nameIn } = await load('/src/text/links.ts')
  // read now, while this town is the open one: a test's own body runs later
  const [{ repairs }, { totals, placeStories }, { register }] = await Promise.all(['/src/fixed.ts', '/src/stories.ts', '/src/record.ts'].map(load))
  const counted = { total: totals().all, listed: register().map((r) => r.n), fixed: repairs().filter((x) => x.status === 'fixed').map((x) => x.finding), stories: placeStories() }

  test(name('the council tool: votes are the same in both languages, and each question belongs to an item'), () => {
    const c = TOWN.council
    if (!c) return
    for (const d of c.decisions) {
      const mk = d.plain.mk.match(/ Гласање: (.+)\.$/)?.[1], en = d.plain.en.match(/ Vote: (.+)\.$/)?.[1]
      const both = [[/(\d+) за/, /(\d+) for/], [/(\d+|ниту еден) против/, /(\d+|none) against/], [/(\d+) воздржан/, /(\d+) abstained/]]
      const n = (text, re) => text?.match(re)?.[1].replace(/ниту еден|none/, '0')
      for (const [a, b] of both) assert.equal(n(mk, a), n(en, b), `item ${d.n}`)
      assert.equal(!!mk, /Гласање|Vote:/.test(d.plain.mk + d.plain.en), `item ${d.n}: the vote is the last sentence`)
      assert.equal(d.plain.mk.startsWith('Не помина'), /not adopted/.test(d.plain.en), `item ${d.n}: the outcome`)
    }
    if (!c.tool) return
    const known = new Set(c.decisions.map((d) => d.n)), asked = c.tool.ask.map((a) => a.n)
    assert.equal(new Set(asked).size, asked.length)
    for (const n of [...asked, ...(c.tool.alike ?? []).flatMap((a) => a.ns)]) assert.ok(known.has(n), `no item ${n}`)
    for (const [n, w] of Object.entries(c.tool.whyNot ?? {})) {
      const d = c.decisions.find((x) => x.n === Number(n)), [yes, no, abstained] = ['for', 'against', 'abstained'].map((k) => Number(d?.plain.en.match(new RegExp(`(\\d+) ${k}`))?.[1] ?? 0))
      assert.ok(d?.plain.mk.startsWith('Не помина') && yes > no, `item ${n}: not adopted, with more for than against`)
      assert.ok(w.present >= yes + no + abstained, `item ${n}: not more votes than members present`)
      assert.equal(yes > w.present / 2, !!w.still, `item ${n}: enough votes by the general rule needs its own sentence`)
      assert.ok(c.tool.rule, 'the rule has its source')
    }
    assert.ok(c.tool.noVotes || c.decisions.every((d) => / Vote: /.test(d.plain.en)), 'it says why votes are missing')
  })

  test(name('the page of digital contracts says the same as the list of all contracts, and stores amounts the English way (1,770,000)'), () => {
    const own = TOWN.contracts?.own, rows = TOWN.contractsAll?.contracts
    if (!own || !rows) return
    assert.equal(own.total, rows.length, 'total')
    for (const [year, n] of Object.entries(own.byYear)) assert.equal(n, rows.filter((r) => r.date.startsWith(year)).length, year)
    for (const r of own.digital) {
      assert.match(r.mkd, /^\d{1,3}(,\d{3})*(\.\d+)?$/, `${r.mkd}: src/i18n.tsx turns the English form into the Macedonian one`)
      assert.ok(rows.some((c) => c.date === r.date && Math.abs(c.value - Number(r.mkd.replaceAll(',', ''))) < 1), `${r.mkd} of ${r.date} is not in contracts.json`)
    }
  })

  const { askedFrom } = await load('/src/askedFrom.ts')
  test(name('the link back from a letter leads only to a page of the site, in the site’s own words'), () => {
    if (all.length) assert.deepEqual(askedFrom(`#/naodi?id=${all[0].n}`), { href: `#/naodi?id=${all[0].n}`, label: { mk: `Наод № ${all[0].n}`, en: `Finding № ${all[0].n}` } })
    // every page that opens the letter must be known, or its link back would silently disappear
    const used = readdirSync('src/pages').flatMap((f) => [...readFileSync(`src/pages/${f}`, 'utf8').matchAll(/askHref\(.*?'(#\/[^']+)'/g)].map((m) => m[1]))
    assert.ok(used.length >= 3, 'the pages that open the letter were not found')
    for (const href of used) assert.equal(askedFrom(href)?.href, href)
    for (const bad of [
      null,
      '',
      'javascript:alert(1)',
      ' javascript:alert(1)',
      '#/naodi?id=1\njavascript:alert(1)',
      'https://example.com/',
      '//example.com',
      '#/naodi?id=99999',
      '#/naodi?id=1&x=1',
      '#/toString',
      '__proto__',
      'constructor',
    ])
      assert.equal(askedFrom(bad), null, String(bad))
  })
  // the kit copies addresses from other people's sites into these files, and pages turn them into links
  test(name('no address in the data runs code when it is opened'), () => {
    const files = readdirSync(D, { recursive: true }).filter((f) => /\.(ts|json)$/.test(f))
    assert.ok(files.length, 'no data file was read')
    for (const f of files) assert.doesNotMatch(readFileSync(`${D}/${f}`, 'utf8'), /["'`(]\s*(?:javascript|vbscript|data):/i, f)
  })

  // „линкот „X““ in a text: X must open that link (src/text/links.ts), or links.ts must say why it cannot
  test(name('a link our texts call by name is a link, or the reason is given'), () => {
    const links = TOWN.links ?? []
    const texts = readdirSync(D).filter((f) => /\.(ts|json)$/.test(f) && f !== 'links.ts').map((f) => readFileSync(`${D}/${f}`, 'utf8')).join('\n').toLowerCase()
    const say = links.flatMap((l) => l.say.map((s) => s.toLowerCase()))
    for (const s of say) { assert.ok(texts.includes(s), `links.ts: no text says ${s}`); const [a, b] = nameIn(s); assert.ok(a > 0 && b > a, `links.ts: no name in quotation marks in ${s}`) }
    for (const l of links) assert.ok('url' in l ? /^https?:\/\//.test(l.url) : l.none, 'links.ts: neither an address nor a reason')
    const held = new Set()
    for (const s of say) { const [a, b] = nameIn(s); for (let i = texts.indexOf(s); i >= 0; i = texts.indexOf(s, i + 1)) for (let c = i + a; c < i + b; c++) held.add(c) }
    const named = [/(?:линк(?:от|ови|овите|а)?|банер(?:от|и|ите)?)\s„([^“”'"\n]{2,80})[“”]/gu, /“([^“”'"\n]{2,80})”\s(?:menu |text )?(?:link|banner)s?\b/gu, /\b(?:link|banner)s?\s(?:called |named )?“([^“”'"\n]{2,80})”/gu]
    const loose = named.flatMap((r) => [...texts.matchAll(r)]).filter((m) => !held.has(m.index + m[0].indexOf(m[1]))).map((m) => m[0])
    assert.deepEqual([...new Set(loose)], [], `add them to ${D}/links.ts`)
  })

  test(name('every finding has its own permanent number, and none has disappeared'), () => {
    assert.ok(all.every((e) => e.item.id !== undefined), 'a finding has no id')
    // a finding is merged or, if it was false, listed as withdrawn: no other number may be missing, and none is used again
    const withdrawn = new Set([...(TOWN.findings.withdrawn ?? []), ...(TOWN.findings.unused ?? [])])
    for (let n = 1; n <= Math.max(...ids); n++) assert.ok(ids.has(n) || withdrawn.has(n), `finding ${n} is missing`)
    for (const n of withdrawn) assert.ok(!ids.has(n), `withdrawn number ${n} is used again`)
  })

  test(name('moving a finding does not change any number'), () => {
    const groups = [...TOWN.findings.groups].reverse().map((g) => ({ ...g, items: [...g.items].reverse() }))
    const moved = new Map(numbered({ ...TOWN.findings, groups }).map((e) => [e.n, e.item]))
    for (const e of all) assert.equal(moved.get(e.n), e.item)
  })

  test(name('two findings cannot share a number'), () => {
    const [g] = TOWN.findings.groups
    assert.throws(() => numbered({ groups: [{ ...g, items: [g.items[0], g.items[0]] }] }), /used twice/)
  })

  test(name('ratings, notes and re-check results point at findings that exist'), () => {
    for (const name of ['classification', 'severity', 'headlines', 'certainty', 'priority', 'limits', 'fixes']) {
      for (const n of Object.keys(TOWN[name] ?? {})) assert.ok(ids.has(Number(n)), `${name} names finding ${n}`)
    }
    if (TOWN.recheck) for (const e of all.filter((x) => !x.item.mergedInto)) assert.ok(TOWN.recheck.results[e.n], `finding ${e.n} has no result in recheck.ts`)
  })

  // the box „Исправки и историја“ and the page „Што се промени“ read changes.ts only: a re-check result must be written there too
  test(name('a finding the re-check marked fixed or changed is in the history of changes'), () => {
    const { findings, method } = changes
    for (const [n, r] of Object.entries(TOWN.recheck?.results ?? {})) {
      const own = [...findings.filter((x) => x.finding === Number(n)), ...method.filter((x) => x.findings?.includes(Number(n)))]
      if (r.state === 'fixed') assert.ok(own.some((x) => x.status === 'fixed'), `finding ${n} is fixed: add it to findings in changes.ts`)
      if (r.state === 'partly') assert.ok(own.some((x) => x.status === 'partly'), `finding ${n} is partly fixed: add it to findings in changes.ts`)
      if (r.state === 'changed') assert.ok(own.some((x) => x.date >= TOWN.recheck.date), `finding ${n} has changed: add an entry to changes.ts`)
    }
  })

  test(name('a withdrawn finding is shown as our mistake, with the reason, and a corrected one still exists'), () => {
    const wrong = changes.method.flatMap((m) => (m.wrong ? m.wrong.findings.map((n) => [n, m.wrong.as]) : []))
    for (const n of TOWN.findings.withdrawn ?? []) assert.ok(wrong.some(([m, as]) => m === n && as === 'withdrawn'), `finding ${n} is withdrawn: add an entry with „wrong“ to method in changes.ts`)
    for (const [n, as] of wrong) assert.equal(ids.has(n), as === 'corrected', `finding ${n} is ${as}`)
  })

  test(name('a fixed finding is in no total, and still in the lists'), () => {
    assert.deepEqual(counted.listed, all.filter((e) => !e.item.mergedInto).map((e) => e.n))
    assert.equal(counted.total, counted.listed.length - counted.fixed.length)
    for (const n of counted.fixed) {
      assert.ok(counted.listed.includes(n))
      for (const s of counted.stories) assert.ok(!s.problems.includes(n), `finding ${n} is fixed and still counted in ${s.def.id}`)
    }
  })

  test(name('no saved copy of a page keeps its pictures'), { skip: !existsSync(`public/towns/${slug}/evidence/index.json`) }, () => {
    const { findings } = json(`public/towns/${slug}/evidence/index.json`)
    const kept = Object.entries(findings).filter(([, r]) => (r.screenshot || r.pdf) && r.pictures !== 'removed').map(([n]) => n)
    assert.deepEqual(kept, [], 'run kit/hide-pictures.py, or capture again with kit/evidence.mjs')
  })
}))

// npm leaves .gitignore out of a package, so kit/create.mjs writes it into a new copy from kit/gitignore.txt
test('the .gitignore a new copy gets is this one', () => {
  assert.equal(readFileSync('kit/gitignore.txt', 'utf8'), readFileSync('.gitignore', 'utf8'))
})

// The first card of the home page must not fall with the first municipality that fixes its budget (scripts/home-examples.mjs)
test('when what the first card of the home page shows is fixed, the next backup takes its place', () => {
  const keys = ['a/1', 'b/2', 'c/3'], state = (told) => (k) => told[k] ?? 'not'
  assert.deepEqual(standing(keys, state({})), keys)
  assert.equal(standing(keys, state({ [keys[0]]: 'fixed' }))[0], keys[1])
  assert.equal(standing(keys, state({ [keys[0]]: 'partly', [keys[1]]: 'fixed' }))[0], keys[2], 'a partly fixed one steps aside too')
  assert.deepEqual(standing(['a/1'], state({ 'a/1': 'changed' })), ['a/1'], 'a change that fixes nothing keeps the card')
  assert.deepEqual(standing(['a/1'], () => undefined), [], 'a finding that does not exist is never shown')
})

test('every budget on the first card of the home page, and every backup, has its own line that gives no results', { skip: TOP.some((k) => !SLUGS.includes(k.split('/')[0])) }, () => {
  for (const k of TOP) {
    const [slug, n] = k.split('/'), line = readFileSync(`src/towns/${slug}/budget-line.ts`, 'utf8')
    assert.match(line, /results: 0,/, k)
    assert.match(line, new RegExp(`stands on finding ${n}\\b`), k)
  }
})

test('similar findings in other municipalities: one from each, never the same place, and the closest one', async () => {
  const { elsewhere } = await import('../src/elsewhere.ts')
  const { groups } = json('src/sameProblem.json')
  for (const [slug, n] of groups.flat()) {
    const slugs = elsewhere(groups, slug, n).map((x) => x[0])
    assert.ok(slugs.length && !slugs.includes(slug) && new Set(slugs).size === slugs.length, `${slug} ${n}`)
  }
  const made = [[['a', 1, 'Скриени линкови за коцкање', ''], ['b', 1, 'Скриен текст за коцкање', ''], ['b', 2, 'Страници со туѓ код', ''], ['c', 5, 'Туѓ код на сајтот', '']]]
  assert.deepEqual(elsewhere(made, 'a', 1).map((x) => x.slice(0, 2)), [['b', 1], ['c', 5]])
  assert.deepEqual(elsewhere(made, 'c', 5).map((x) => x.slice(0, 2)), [['a', 1], ['b', 2]])
  assert.deepEqual(elsewhere(made, 'a', 9), [])
})
