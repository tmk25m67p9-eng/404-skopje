// The whole way a stranger goes: a copy for a town that does not exist, its first finding as the example says, the tests and the build.
// Run with: npm run test:fork. The town's website is a small server on this computer; nothing is downloaded.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { existsSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const run = promisify(execFile)
const folder = mkdtempSync(join(tmpdir(), '404-fork-')), copy = join(folder, '404-izmislovo'), town = join(copy, 'src/towns/izmislovo')
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(VITE_|NODE_|TOWN$|OUT_DIR$)/.test(k)))
const inCopy = (...args) => run(process.execPath, args, { cwd: copy, env, maxBuffer: 1e8 })
const read = (file) => readFileSync(join(copy, file), 'utf8')
const change = (file, from, to) => { const text = readFileSync(file, 'utf8'); assert.ok(text.includes(from), `${file} has no ${from}`); writeFileSync(file, text.replace(from, to)) }

const site = createServer((req, res) => {
  if (req.url !== '/') { res.writeHead(404).end('not found'); return }
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end('<!doctype html><html><title>Општина Измислово</title><h1>Општина Измислово</h1><img src="grb.png"><a href="/uslugi">Услуги</a></html>')
})

let said
before(async () => {
  await new Promise((done) => site.listen(0, '127.0.0.1', done))
  const made = await run(process.execPath, ['kit/create.mjs', 'izmislovo', `http://127.0.0.1:${site.address().port}`, '--mk=Измислово', '--en=Izmislovo', '--to', copy, '--no-install'], { env })
  said = made.stdout
  symlinkSync(resolve('node_modules'), join(copy, 'node_modules'), 'junction')
})
after(() => { site.close(); if (process.env.KEEP) console.log(`kept: ${copy}`); else rmSync(folder, { recursive: true, force: true }) })

test('the copy is a site of its own, with one other town as the example', () => {
  assert.deepEqual(readdirSync(join(copy, 'src/towns')).sort(), ['izmislovo', 'karpos'])
  assert.deepEqual(JSON.parse(read('site.json')).places, ['izmislovo'])
  assert.equal(JSON.parse(read('package.json')).name, '404-izmislovo')
  assert.equal(JSON.parse(read('kit/sites/izmislovo.json'))[0].id, 'opstina', 'the measuring tools have no site to open')
  assert.doesNotMatch(read('site.json') + read('src/towns/karpos/town.ts'), /corrections|mostlyUnread/, 'the address for corrections and what was read there belong to the site it was copied from')
  for (const f of ['README.md', 'docs/CHARTER.md']) assert.doesNotMatch(read(f), /findings that stand|Skopje/, `${f} still speaks of the site it was copied from`)
  assert.doesNotMatch(read('src/areaFacts.json') + read('src/sameProblem.json'), /skopje|aerodrom/, 'what was counted over the places it was copied from')
  assert.ok(!existsSync(join(copy, 'CLAUDE.md')) && !existsSync(join(copy, 'docs/changelog')), 'a working paper of this project is in the copy')
  assert.ok(!existsSync(join(copy, 'src/towns/karpos/reading.json')), 'an exception to the reading rules is not inherited')
})

test('the copy keeps the maker’s name out of commits, also when making it stops halfway, and says so last', async () => {
  const neutral = async (dir) => (await run('git', ['config', '--local', 'user.email'], { cwd: dir, env })).stdout.trim()
  assert.equal(await neutral(copy), 'contributors@noreply.invalid')
  assert.match(said, /STOP before your first commit[\s\S]*1\. done[\s\S]*Read docs\/ANONYMITY\.md before you publish\.\n-+\n$/)
  const half = join(folder, 'half')
  await assert.rejects(run(process.execPath, ['kit/create.mjs', 'nikade', `http://127.0.0.1:${site.address().port}/nothing`, '--to', half, '--no-install'], { env }))
  assert.equal(await neutral(half), 'contributors@noreply.invalid')
})

test('a copy is never written into the project it is made from', async () => {
  for (const to of [['--to'], ['--to', 'inside']]) await assert.rejects(run(process.execPath, ['kit/create.mjs', 'nikade', ...to], { env }), /Say where the copy goes|outside this project/)
  assert.ok(!existsSync('inside'))
})

test('a town with no findings written yet builds, and says so', async () => {
  await inCopy('node_modules/vite/bin/vite.js', 'build', '--logLevel', 'error')
  assert.ok(existsSync(join(copy, 'dist/index.html')))
})

test('the first finding, written as the example says, passes the tests and reaches the site', async () => {
  renameSync(join(town, 'findings.example.ts'), join(town, 'findings.ts'))
  const example = readFileSync(join(town, 'findings.ts'), 'utf8')
  const [, imports, fields] = example.match(/\* {3}(import .*?) {2,}.*\n \* {3}(findings: .*?,) {2,}/)
  change(join(town, 'town.ts'), "import CARD from './card.json'", `import CARD from './card.json'\n${imports}`)
  change(join(town, 'town.ts'), '  ...CARD,', `  ${fields}\n  ...CARD,`)
  change(join(town, 'card.json'), /,\s*"reviewed": false/.exec(readFileSync(join(town, 'card.json'), 'utf8'))[0], '')
  for (const check of ['check-severity', 'check-legal', 'check-checklist', 'export-data']) await inCopy(`scripts/${check}.mjs`)
  await inCopy('node_modules/typescript/bin/tsc', '--noEmit')
  await inCopy('--test', 'tests/data.test.mjs', 'tests/text.test.mjs', 'tests/law.test.mjs', 'tests/honesty.test.mjs')
  await inCopy('node_modules/vite/bin/vite.js', 'build', '--logLevel', 'error')
  await inCopy('scripts/prune-dist.mjs'); await inCopy('scripts/check-dist.mjs')
  const built = readdirSync(join(copy, 'dist'), { recursive: true }).filter((f) => /\.(js|html|json|csv)$/.test(f)).map((f) => read(`dist/${f}`)).join('\n')
  assert.match(built, /Пример: услугите на интернет се празни/)
  assert.doesNotMatch(built, /Карпош|Karpoš|Скопје|Skopje/, 'the site it was copied from is still in the built pages')
})
