import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { marksOnly } from '../scripts/site.mjs'

const json = (p) => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url)))
const slugs = readdirSync(new URL('../src/towns', import.meta.url))
const has = (slug, file) => existsSync(new URL(`../src/towns/${slug}/${file}`, import.meta.url))
const places = Object.fromEntries(slugs.filter((s) => has(s, 'law.json')).map((s) => [s, json(`src/towns/${s}/law.json`)]))
/** The checks behind each row of the block (docs/wiki/pages/991-accessibility-law.md). */
const CHECKS = {
  pictures: ['ACC-02'],
  keyboard: ['ACC-06'],
  captions: ['ACC-07'],
  statement: ['ACC-05'],
  documents: ['DOC-01', 'DOC-02', 'DOC-03', 'DOC-04', 'DOC-05', 'DOC-06'],
  language: ['ACC-03'],
  auto: ['ACC-01'],
  request: [],
}
const ALL = Object.values(CHECKS).flat()

test('law block: every place with findings has an entry, and no other place does', () => {
  assert.deepEqual(Object.keys(places), slugs.filter((s) => has(s, 'cards.json')))
})

const { places: reading } = json('data/law-reading.json')
test('law block: a mark with no finding rests on a recorded reading', () => {
  for (const [slug, place] of Object.entries(places)) for (const [row, v] of Object.entries(place.rows)) {
    if (v.problem) { assert.equal(reading[slug]?.[row]?.result, 'problem', `${slug} ${row}`); assert.ok(v.note, `${slug} ${row} needs a note`) }
  }
  for (const [slug, rows] of Object.entries(reading))
    for (const [row, r] of Object.entries(rows))
      assert.ok(
        places[slug].rows[row]?.[r.result] || (r.result === 'problem' && places[slug].rows[row]?.found),
        `${slug} ${row}: the reading is not shown`,
      )
})
test('law block: only recordings and requests are left without a recorded result', () => {
  for (const [slug, place] of Object.entries(places)) for (const row of Object.keys(CHECKS)) {
    const v = place.rows[row]
    if (row !== 'captions' && row !== 'request') assert.ok(v?.found || v?.problem || v?.none || v?.note, `${slug} ${row}`)
  }
})

// “none found” is typed, so it is held to the results table of the keyboard check, the only test it rests on so far
const KEYBOARD_NAMES = { skopje: 'City of Skopje' }
// read only when a claim needs it
const keyboard = () => readFileSync(new URL('../docs/wiki/pages/992-keyboard-check.md', import.meta.url), 'utf8')
test('law block: “none found” rests on a recorded run that failed nothing', () => {
  for (const [slug, place] of Object.entries(places)) for (const [row, v] of Object.entries(place.rows)) {
    if (!v.none || reading[slug]?.[row]?.result === 'none') continue
    assert.equal(row, 'keyboard', `${slug} ${row}: no record to hold “none found” to`)
    if (!existsSync(new URL('../docs/wiki', import.meta.url))) continue // the results table is not part of a copy
    const line = keyboard().split('\n').find((l) => l.startsWith(`| ${KEYBOARD_NAMES[slug]} |`))
    assert.ok(line, `${slug} has no line in the keyboard results`)
    assert.ok(/\| Pass/.test(line) && !/Fail/.test(line), line)
  }
})

// no place with rows is unpublished today, so the rule for one is tested on every place’s rows
test('law block: an unpublished place would carry its marks and nothing else of the draft', () => {
  for (const slug of Object.keys(places)) {
    const draftLaw = marksOnly(places[slug])
    assert.deepEqual(Object.keys(draftLaw), ['rows'], slug)
    for (const [row, v] of Object.entries(draftLaw.rows)) {
      const r = places[slug].rows[row]
      assert.equal(v.problem, !!(r.problem || r.found?.length), `${slug} ${row}`)
      assert.equal(v.found, undefined, `${slug} ${row} carries finding numbers`)
      assert.ok(!/(finding|наод)\S* \d/i.test(JSON.stringify(v.note ?? '')), `${slug} ${row}: the note names a finding`)
    }
  }
})

for (const [slug, place] of Object.entries(places)) {
  const cards = json(`src/towns/${slug}/cards.json`).findings
  test(`law block, ${slug}: every finding listed belongs to its row`, () => {
    for (const [row, v] of Object.entries(place.rows)) {
      assert.ok(row in CHECKS, `unknown row ${row}`)
      for (const n of v.found ?? []) {
        const c = cards[n]
        assert.ok(c, `finding ${n} has no card`)
        assert.ok(CHECKS[row].includes(c.check), `finding ${n} is ${c.check}, not a ${row} check`)
        assert.ok(['fail', 'partly', 'open'].includes(c.outcome), `finding ${n} is “${c.outcome}”`)
      }
      if (v.found) assert.ok(v.found.some((n) => ['fail', 'partly'].includes(cards[n].outcome)), `${row} rests on no failed check`)
      if (v.none) assert.ok(!Object.values(cards).some((c) => CHECKS[row].includes(c.check) && c.outcome === 'fail'), `${row} says none found`)
    }
  })
  test(`law block, ${slug}: no failed check is left out without a reason`, () => {
    const listed = new Set(Object.values(place.rows).flatMap((v) => v.found ?? []).map(String))
    const missing = Object.entries(cards).filter(([n, c]) => ALL.includes(c.check) && ['fail', 'partly'].includes(c.outcome) && !listed.has(n) && !(n in place.left)).map(([n, c]) => `${n} ${c.check}`)
    assert.deepEqual(missing, [])
    // a row whose only failed results are left out must say so: “no result is recorded” would be untrue
    for (const n of Object.keys(place.left)) {
      const row = Object.keys(CHECKS).find((r) => CHECKS[r].includes(cards[n]?.check))
      if (row && ['fail', 'partly'].includes(cards[n].outcome)) assert.ok(place.rows[row]?.found || place.rows[row]?.note, `${row}: finding ${n} is left out and the row gives no reason`)
    }
  })
}
