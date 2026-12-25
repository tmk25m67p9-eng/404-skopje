// The parts of docs/STYLE-GUIDE.md that can be read off the source. Every page is measured by tests/style.mjs.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const files = readdirSync('src', { recursive: true }).filter((f) => /\.(tsx|ts|css)$/.test(f) && !f.startsWith('towns')).map((f) => [f, readFileSync(`src/${f}`, 'utf8')])
const found = (pattern) => files.flatMap(([f, text]) => text.split('\n').flatMap((line, i) => (pattern.test(line) ? [`src/${f}:${i + 1}`] : [])))

test('icons come in the guide’s sizes only', () => {
  assert.deepEqual(found(/<NlIcon [^>]*size="(?!sm"|md"|lg"|art")/), [])
})

test('notices are made with the Notice component and nothing else', () => {
  assert.deepEqual(found(/utrecht-alert|sm-caution|sm-safe|\banote\b|recheck--summary|<NlAlert|<Caution/), [])
})

test('no typed ticks, crosses or shapes where an icon belongs', () => {
  assert.deepEqual(found(/[✓✔✕✖✗◐▶★⚠]/), [])
})
