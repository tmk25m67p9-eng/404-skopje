// The lists of council sessions (src/towns/*/sessions.ts): what a visitor could be misled by.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { withTowns } from '../scripts/towns.mjs'

const { places } = JSON.parse(readFileSync(new URL('../site.json', import.meta.url), 'utf8'))
const towns = []
await withTowns(places, ({ slug, TOWN }) => { towns.push({ slug, S: TOWN.sessions, example: TOWN.checkedTranscript }) })
const list = (S) => S.terms.flatMap((x) => x.sessions)

test('every place has a list of sessions that says where recordings were looked for', () => {
  for (const { slug, S } of towns) for (const key of ['looked', 'about']) for (const lang of ['mk', 'en']) assert.ok(S?.[key]?.[lang], `${slug}: ${key} ${lang}`)
})

test('a date is a real day, is not after the check, and says what it rests on', () => {
  for (const { slug, S } of towns) for (const s of list(S)) {
    const at = `${slug} ${s.n ?? s.name?.en}`
    assert.ok(s.n || s.name, `${slug}: a session with neither number nor name`)
    assert.equal(!!s.date, !!s.from, `${at}: date and source go together`)
    if (s.date) assert.ok(new Date(s.date).toISOString().slice(0, 10) === s.date && s.date <= S.checked, `${at}: ${s.date}`)
  }
})

test('sessions with a date stand newest first', () => {
  for (const { slug, S } of towns) for (const x of S.terms) {
    const dates = x.sessions.filter((s) => s.date).map((s) => s.date)
    assert.deepEqual(dates, dates.toSorted().reverse(), `${slug}, ${x.name.en}`)
  }
})

test('a recording is listed once, and the sentence about recordings fits the list', () => {
  for (const { slug, S } of towns) {
    const ids = list(S).flatMap((s) => (s.videos ?? []).map((v) => v.id))
    assert.equal(new Set(ids).size, ids.length, `${slug}: a recording is listed twice`)
    for (const id of ids) assert.match(id, /^[\w-]{11}$/, slug)
    assert.equal(S.recordings, ids.length > 1 ? 'many' : ids.length ? 'one' : 'none', slug)
  }
})

test('the published transcript is in the list, and says which part it is when the session has several recordings', () => {
  for (const { slug, S, example } of towns.filter((x) => x.example)) {
    const s = list(S).find((x) => x.videos?.some((v) => v.id === example))
    assert.ok(s, `${slug}: ${example} is not in the list`)
    if (s.videos.length > 1) assert.ok(s.videos.find((v) => v.id === example).part, `${slug}: the transcript does not say it is only a part`)
  }
})
