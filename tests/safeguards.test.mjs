// The safeguards every finding must meet before it is published. The parts a program can check are checked here, and npm test fails
// without them; the parts it cannot check (was the source really opened, does a picture show a person) are written in the rules.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const json = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'))
const towns = readdirSync(join(ROOT, 'src/towns'), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name)
const optional = (p, none) => (existsSync(join(ROOT, p)) ? json(p) : none)
const LEDGER = optional('data/money-checks.json', null) // a working list: not in the public copy of the code

const findings = towns.flatMap((t) => optional(`public/towns/${t}/data/${t}-findings.json`, { findings: [] }).findings.map((f) => ({ ...f, key: `${t}/${f.number}` })))
const amendments = towns.flatMap((t) => {
  const contracts = optional(`src/towns/${t}/contracts.json`, { contracts: [] }).contracts
  return optional(`src/towns/${t}/amendment-findings.json`, []).map((a) => {
    const numbers = a.mk.match(/\d{4,6}\/20\d\d/g) ?? []
    return { ...a, key: `${t}/${a.id}`, numbers, contracts: contracts.filter((c) => numbers.includes(c.n)) }
  })
})
const amounts = (s) => (s.match(/(?<![\d.,])\d{1,3}(?:[.,]\d{3})+(?!\d)/g) ?? []).map((x) => Number(x.replace(/[.,]/g, '')))

test('every finding has a source and a date', () => {
  for (const f of findings) {
    assert.ok(f.source_mk && f.source_en, `${f.key} has no source`)
    assert.match(`${f.source_mk} ${f.finding_mk}`, /20\d\d/, `${f.key} has no date`)
  }
})

test('a finding describes and does not accuse', () => {
  const accuse = /скандал|криминал|корумпиран|кражб|украд|наместен[аио]? (?:тендер|набавк)|незаконск|малверзац|измам|проневер|сомнителн|срамот|scandal|criminal|\bcorrupt\b|theft|stolen|rigged|illegal|embezzl|fraud|suspicious|shameful/i
  for (const f of findings) for (const k of ['headline_mk', 'headline_en', 'finding_mk', 'finding_en', 'why_mk', 'why_en']) assert.doesNotMatch(f[k] ?? '', accuse, `${f.key} (${k}) accuses: say what was seen`)
})

test('every finding says what it does not mean or what was not read, in both languages', () => {
  for (const f of findings) for (const k of ['limits_mk', 'limits_en']) assert.ok((f[k] ?? '').trim().length > 30, `${f.key} has no ${k}: say what the finding does not mean, or what was not read`)
})

test('amounts are the same in both languages, in every finding', () => {
  const set = (s) => [...new Set(amounts(s ?? ''))].sort((x, y) => x - y)
  for (const f of findings) for (const k of ['headline', 'finding', 'limits']) assert.deepEqual(set(f[`${k}_mk`]), set(f[`${k}_en`]), `${f.key} (${k}): the amounts differ between the languages`)
})

test('a saved picture of the procurement portal does not show the time it was taken', () => {
  for (const t of towns) for (const r of Object.values(optional(`public/towns/${t}/evidence/index.json`, { findings: {} }).findings)) {
    if (r.screenshot && /e-nabavki\.gov\.mk/.test(r.url)) assert.equal(r.clock, 'removed', `${t}/${r.id}: the portal’s clock is in the picture; take it out and look at the picture`)
  }
})

test('an amended contract: the amounts agree in both languages, and the percentage follows from them', () => {
  for (const a of amendments) {
    const mk = amounts(a.mk)
    assert.deepEqual([...new Set(mk)].sort(), [...new Set(amounts(a.en))].sort(), `${a.key}: the amounts differ between the languages`)
    for (const lang of ['mk', 'en']) {
      const p = a.headline[lang].match(/(\d+(?:[.,]\d+)?)\s?%/)
      if (!p) continue
      const said = Number(p[1].replace(',', '.'))
      assert.ok(mk.some((x) => mk.some((y) => x !== y && Math.abs((Math.abs(y - x) / x) * 100 - said) <= 0.6)), `${a.key}: no two amounts in the text give ${said}%`)
    }
  }
})

test('an amended contract: says that an amendment is not wrong by itself, which part it is for, and whether the contract was terminated', () => {
  for (const a of amendments) {
    assert.match(a.limits.mk, /не значи/i, `${a.key}: “limits” must say that an amendment is not by itself wrong`)
    assert.ok(a.numbers.length, `${a.key} does not name the procurement`)
    if (a.numbers.some((n) => a.contracts.filter((c) => c.n === n).length > 1)) assert.match(a.mk, /(^|[^а-ш])дел/i, `${a.key}: the procurement has several contracts, so say which part was amended`)
    if (a.contracts.some((c) => c.terminated)) assert.match(a.mk, /раскинат/i, `${a.key}: the portal marks the contract as terminated, and the text does not say so`)
  }
})

test('a finding about a contract has a record of what was opened on the portal', { skip: !LEDGER && 'no data/money-checks.json here' }, () => {
  const earlier = new Set(LEDGER.earlier)
  // the list of findings from before this rule may only get shorter: a new finding is never added to it
  assert.ok(earlier.size <= LEDGER.earlierAtStart, 'a finding was added to “earlier”: open its source and record it under “opened” instead')
  for (const key of new Set([...amendments.map((a) => a.key), ...findings.filter((f) => /e-nabavki\.gov\.mk/.test(f.url ?? '')).map((f) => f.key)])) {
    const r = LEDGER.opened[key]
    if (!r) { assert.ok(earlier.has(key), `${key}: open the notice and the contract’s own record, then add it to data/money-checks.json`); continue }
    assert.match(r.date, /^20\d\d-\d\d-\d\d$/, key)
    assert.ok(['whole', 'part'].includes(r.scope), `${key}: scope is “whole” or “part”`)
    assert.equal(typeof r.terminated, 'boolean', `${key}: terminated is true or false`)
    const a = amendments.find((x) => x.key === key)
    if (a?.contracts.length) assert.equal(r.terminated, a.contracts.some((c) => c.terminated === true), `${key}: “terminated” does not agree with contracts.json`)
  }
})
