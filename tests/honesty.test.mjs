// The site, the documents and the data must say the same about who read the findings and what is saved as evidence, and nothing
// may say how many people are behind the project. Run by npm test.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const read = (p) => readFileSync(join(ROOT, p), 'utf8')
const area = JSON.parse(read('site.json')).area
const DOCS = ['README.md', 'docs/CHARTER.md', 'docs/ANONYMITY.md', 'docs/BENCHMARK.md'].filter((f) => existsSync(join(ROOT, f)))
const files = (dir) =>
  readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((e) =>
    e.isDirectory()
      ? /^(cache|audits)$/.test(e.name)
        ? []
        : files(`${dir}/${e.name}`)
      : /\.(ts|tsx|mjs|js|css|py|json|md)$/.test(e.name)
        ? [`${dir}/${e.name}`]
        : [],
  )
const CODE = ['src', 'kit', 'scripts', 'apps', 'data'].flatMap(files)

test('a place is never called checked: its findings are published, or not yet', () => {
  const list = read('src/smart/Places.tsx')
  assert.match(list, /Објавени наоди/); assert.match(list, /Findings published/)
  assert.doesNotMatch(list, /Проверено на|Checked on|Not checked yet|Уште не е проверено/)
  for (const f of CODE.filter((x) => /^src\/.*\.tsx?$/.test(x) && !x.startsWith('src/towns/'))) assert.doesNotMatch(read(f), /has already been checked|marked checked|is not checked yet|уште нема проверка|означена како проверена/, f)
})

test('nothing public says that one person is behind the project', () => {
  // two letters ask a municipality about the maintainer of its own website
  const letters = /^src\/towns\/(butel|gazibaba)\/asks\.ts$/
  for (const f of [...DOCS, ...CODE].filter((x) => !letters.test(x) && x !== 'scripts/public-copy.mjs')) {
    const hit = read(f).match(/\b(?:the|a fork's)\s+(?:\*\s+)?maintainer\b(?! of)|\bone author\b|\bthe author(?:'s|’s)? (?:is|computer|browser)\b|одржувачот (?:ги|одлучува|го прегледува)|Авторот не се/i)
    assert.equal(hit, null, `${f}: “${hit?.[0]}”`)
  }
  for (const f of DOCS) assert.doesNotMatch(read(f), /There is no group behind|\bno members\b/i, f)
})

test('the README and the charter promise nothing the project does not do', () => {
  assert.doesNotMatch(read('README.md'), /7[- ]day|right of reply/i)
  if (!existsSync(join(ROOT, 'docs/CHARTER.md'))) return
  assert.doesNotMatch(read('docs/CHARTER.md'), /Evidence archived for every finding\.|There is no channel for replies/)
  if (area.corrections) for (const f of DOCS) assert.doesNotMatch(read(f), /\bno contact\b(?! details)/i, f)
})

// only for the site these numbers are about: a copy made with kit/create.mjs has no "mostlyUnread"
test('the documents say that most findings were not read by a person, with the real evidence numbers', { skip: !area.mostlyUnread }, () => {
  const e = JSON.parse(read('src/areaFacts.json')).evidence
  assert.equal(e.picture + e.record + e.none, e.total)
  for (const f of ['README.md', 'docs/CHARTER.md']) {
    const s = read(f)
    assert.match(s, /Most have not been read by a person/, f)
    for (const words of [
      `Of the ${e.total} findings`,
      `${e.picture} have a saved picture`,
      `${e.record} have only a technical record`,
      `${e.none} have nothing saved`,
    ])
      assert.ok(s.includes(words), `${f} must say “${words}”: the numbers in src/areaFacts.json have changed`)
  }
  assert.match(read('src/components/ReadBy.tsx'), /Повеќето не ги прочитал човек/)
})
