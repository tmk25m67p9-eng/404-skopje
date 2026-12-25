// The anonymity check must find a planted person, must never pass after checking nothing, and must never promise anonymity.
// Every name here is made up and put together from pieces, so that the check does not find them in this file. Run with: npm test
import { describe, test } from 'node:test'
import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { chmodSync, cpSync, existsSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir, userInfo } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(dirname(fileURLToPath(import.meta.url)))
const FAKE = { user: ['zorn', 'ikov'].join(''), first: ['Izmi', 'slena'].join(''), last: ['Nepos', 'toeva'].join(''), cyr: ['Непос', 'тоева'].join(''), mail: ['izmi.nepos', 'primer-firma.com'].join('@') }
const full = `${FAKE.first} ${FAKE.last}`

/** A small project in a new folder, on a “computer” whose owner is the made-up person. */
function project(t, { git = true, list = `${full}\n${FAKE.first}\n${FAKE.last}\n${FAKE.cyr}\n` } = {}) {
  const base = mkdtempSync(join(tmpdir(), 'anon-')), home = join(base, FAKE.user), dir = join(base, 'copy')
  t.after(() => rmSync(base, { recursive: true, force: true }))
  for (const d of [home, join(dir, 'scripts'), join(dir, 'kit'), join(dir, 'src')]) mkdirSync(d, { recursive: true })
  for (const f of ['scripts/anon-check.mjs', 'scripts/anon-git.mjs', 'kit/anon-allow.txt']) cpSync(join(HERE, f), join(dir, f))
  const put = (f, s) => { mkdirSync(dirname(join(dir, f)), { recursive: true }); writeFileSync(join(dir, f), s) }
  put('package.json', '{}'); put('site.json', '{}'); put('src/a.ts', 'export const a = 1\n')
  writeFileSync(join(home, '.gitconfig'), `[user]\n\tname = ${full}\n\temail = ${FAKE.mail}\n`)
  if (list !== null) writeFileSync(join(home, '404-my-names.txt'), list)
  const env = { PATH: process.env.PATH, HOME: home, USERPROFILE: home, TZ: 'America/Toronto', GIT_CONFIG_NOSYSTEM: '1' }
  const run = (cmd, args, more = {}) =>
    new Promise((done) =>
      execFile(cmd, args, { cwd: dir, env: { ...env, ...more }, encoding: 'utf8' }, (e, out, err) => done({ code: e ? e.code : 0, out: out + err })),
    )
  const node = (...a) => run(process.execPath, a)
  const p = {
    base,
    home,
    dir,
    put,
    run,
    git: (...a) => run('git', a),
    check: () => node('scripts/anon-check.mjs'),
    setup: () => node('scripts/anon-git.mjs', 'setup'),
    commit: (m) => node('scripts/anon-git.mjs', 'commit', m),
  }
  return git ? p.setup().then((r) => { assert.equal(r.code, 0, r.out); return p }) : Promise.resolve(p)
}
const never = /untraceable|cannot be traced|you are anonymous|fully anonymous|No trace of you/i
function caught(r, what) {
  assert.equal(r.code, 1, r.out); assert.match(r.out, what); assert.match(r.out, /DO NOT PUBLISH/)
  assert.ok(!r.out.toLowerCase().includes(FAKE.last.toLowerCase()) && !r.out.includes(FAKE.cyr), 'the report itself must not show the name')
}
function incomplete(r, what) { assert.equal(r.code, 2, r.out); assert.match(r.out, what); assert.match(r.out, /not complete/); assert.doesNotMatch(r.out, /Nothing was found in what was checked/) }

describe('anonymity', { concurrency: 4 }, () => {
  test('a clean copy passes, says what it read and what it cannot, and promises nothing', async (t) => {
    for (const git of [true, false]) {
      const p = await project(t, { git }), r = await p.check()
      assert.equal(r.code, 0, r.out)
      assert.match(r.out, /CHECKED\n {2}- 6 text files/); assert.match(r.out, /CANNOT BE CHECKED/); assert.match(r.out, /writing style/); assert.match(r.out, /not proof that you cannot be identified/)
      assert.doesNotMatch(r.out, never)
    }
  })

  const PLANTS = {
    'a full name': [`by ${full}`, /your list/], 'a surname in capitals': [`// ${FAKE.last.toUpperCase()}`, /your list/], 'a name in Cyrillic': [`// ${FAKE.cyr}`, /your list/],
    'a name joined with a hyphen': [`https://example.org/${full.toLowerCase().replace(' ', '-')}`, /your list/],
    'the git e-mail': [FAKE.mail, /e-mail/], 'an unknown e-mail address at a company': [['drug.covek', 'nekoja-firma.net'].join('@'), /e-mail address/],
    'the home folder name': [`user: ${FAKE.user}`, /home folder name/],
    'a Mac path': [['', 'Users', 'nekoj', 'Documents'].join('/'), /home-folder path/], 'a Linux path': [['', 'home', 'nekoj', 'x'].join('/'), /home-folder path/],
    'a Windows path': [['C:', 'Users', 'Nekoj', 'x'].join('\\'), /home-folder path/], 'a Windows path inside JSON': [['C:', 'Users', 'Nekoj', 'x'].join('\\\\'), /home-folder path/],
    'the operating system, in English': [['Tried', 'on', 'macOS'].join(' '), /operating system/], 'the operating system, in Macedonian': [['Испробано е', 'на', 'Windows'].join(' '), /operating system/],
    'a package for one kind of computer': [`"name": "${['tool', 'darwin', 'arm64'].join('-')}"`, /kind of computer/], 'a program of one operating system': [`run([${JSON.stringify(['si', 'ps'].join(''))}, x])`, /only one operating system/],
    'an exact time of a capture': [`"at": "${['2026-01-02', '03:04:05.678Z'].join('T')}"`, /exact time/], 'a package manager of one system': [`needs a tool (${['br', 'ew'].join('')})`, /only some operating systems/],
    'a hosting account': [`https://${['moj-sajt', 'vercel', 'app'].join('.')}`, /hosting address/],
  }
  for (const [what, [text, says]] of Object.entries(PLANTS)) {
    test(`finds ${what}, with git and without`, async (t) => {
      for (const git of [true, false]) {
        const p = await project(t, { git })
        p.put('src/b.ts', `const x = 1\n${text}\n`)
        const r = await p.check()
        caught(r, says)
        assert.match(r.out, /src\/b\.ts:2/)
      }
    })
  }

  test('finds this computer’s real user name', { skip: /^(root|user|admin|node|runner|ubuntu|build|github|.{0,2})$/i.test(userInfo().username) }, async (t) => {
    const p = await project(t); p.put('src/b.ts', `x ${userInfo().username} x`)
    const r = await p.check(); assert.equal(r.code, 1); assert.match(r.out, /computer user name/)
  })
  test('finds a name in a file name, in a built site, and in the plain letters of a picture', async (t) => {
    const a = await project(t); a.put(`src/${FAKE.last}.ts`, ''); caught(await a.check(), /the name of src/)
    const b = await project(t); b.put('.gitignore', 'dist\n'); b.put('dist/x.js', FAKE.last); caught(await b.check(), /dist\/x\.js/)
    const c = await project(t); c.put('src/p.png', Buffer.concat([Buffer.from([137, 80, 0, 0]), Buffer.from(full), Buffer.from([0])])); caught(await c.check(), /not text/)
    const e = await project(t); e.put('src/p.pdf', Buffer.concat([Buffer.from([0]), Buffer.from(FAKE.cyr)])); caught(await e.check(), /not text/)
    const d = await project(t); d.put('src/w.docx', Buffer.concat([Buffer.from([0]), Buffer.from(full, 'utf16le')])); caught(await d.check(), /not text/)
  })
  test('finds a name that was removed later, and one that waits for the next commit', async (t) => {
    const p = await project(t), as = { GIT_AUTHOR_DATE: '2026-01-01T00:00:00+0000', GIT_COMMITTER_DATE: '2026-01-01T00:00:00+0000' }
    p.put('src/b.ts', FAKE.last); await p.git('add', '-A'); p.put('src/b.ts', 'gone')
    caught(await p.check(), /waiting version/)
    assert.equal((await p.run('git', ['commit', '-qm', 'x'], as)).code, 0)
    await p.git('add', '-A'); assert.equal((await p.run('git', ['commit', '-qm', 'y'], as)).code, 0)
    caught(await p.check(), /earlier or waiting version/)
  })
  test('the files-only check says that it left the history out, and still reads what waits for the next commit', async (t) => {
    const p = await project(t), run = () => p.run(process.execPath, ['scripts/anon-check.mjs', '--files'])
    await p.git('add', '-A'); await p.git('commit', '--no-verify', '-qm', full)
    assert.equal((await p.check()).code, 1)
    const r = await run(); assert.equal(r.code, 0, r.out); assert.match(r.out, /THE GIT HISTORY: left out/); assert.match(r.out, /which leaves out the git history/)
    p.put('src/b.ts', FAKE.last); await p.git('add', '-A'); p.put('src/b.ts', 'x'); caught(await run(), /waiting version/)
  })
  test('finds another author, a time zone, a co-author and a name in a message or a branch', async (t) => {
    const p = await project(t); await p.git('add', '-A')
    await p.git('-c', `user.name=${full}`, '-c', `user.email=${FAKE.mail}`, 'commit', '--no-verify', '-qm', `By ${full}\n\nCo-Authored-By: x`)
    await p.git('branch', FAKE.last)
    const r = await p.check()
    for (const what of [/its author is not/, /its committer is not/, /time zone is -0[45]00/, /Co-Authored-By/, /the message of commit/, /branch or tag name/]) caught(r, what)
  })

  test('nothing to check, nothing to look for or a part that cannot be read is never a pass', async (t) => {
    incomplete(await (await project(t, { list: null })).check(), /not said what to look for/)
    incomplete(await (await project(t, { list: '# nothing\n' })).check(), /list of names is empty/)
    incomplete(await (await project(t, { list: 'Јо\n' })).check(), /shorter than 3 letters/)
    incomplete(await (await project(t, { list: `${full} ${FAKE.cyr}\n` })).check(), /line 1 of your list holds several names/)
    incomplete(await (await project(t, { list: `${FAKE.first} ${FAKE.cyr}\n` })).check(), /line 1 of your list holds several names/)
    const empty = await project(t); empty.put('.gitignore', '*\n'); incomplete(await empty.check(), /0 files were read/)
    const part = await project(t); part.put('.gitignore', 'package.json\n'); incomplete(await part.check(), /not the whole project/)
    const broken = await project(t); writeFileSync(join(broken.dir, '.git/HEAD'), 'x'); incomplete(await broken.check(), /git cannot read it/)
    const inner = await project(t); inner.put('names.txt', `${FAKE.first}x\n`)
    incomplete(await inner.run(process.execPath, ['scripts/anon-check.mjs'], { ANON_NAMES: 'names.txt' }), /inside this folder/)
  })
  test('a file that cannot be read stops it', { skip: process.platform === 'win32' || userInfo().uid === 0 }, async (t) => {
    const p = await project(t); p.put('src/b.ts', 'x'); chmodSync(join(p.dir, 'src/b.ts'), 0); incomplete(await p.check(), /could not be read/)
  })
  test('a shortcut that leads into a home folder is found', { skip: process.platform === 'win32' }, async (t) => {
    const p = await project(t); symlinkSync(['', 'Users', 'nekoj', 'x'].join('/'), join(p.dir, 'src/s')); caught(await p.check(), /the shortcut/)
  })
  test('a damaged history stops it', async (t) => {
    const p = await project(t); assert.equal((await p.commit('First version')).code, 0)
    const sha = (await p.git('rev-parse', 'HEAD:src/a.ts')).out.trim(); rmSync(join(p.dir, '.git/objects', sha.slice(0, 2), sha.slice(2)), { force: true })
    incomplete(await p.check(), /history could not be read/)
  })

  test('the setup warns before the first commit, says what to do, and stops a commit that names the person', async (t) => {
    const p = await project(t, { git: false })
    assert.match((await p.run(process.execPath, ['scripts/anon-git.mjs'])).out, /1\. npm run anon:setup/)
    const r = await p.setup()
    assert.equal(r.code, 0, r.out)
    for (const what of [/NAME/, /E-MAIL ADDRESS/, /TIME ZONE/, /1\. done/, /404-my-names\.txt/, /anon:check/, /anon:commit/]) assert.match(r.out, what)
    assert.doesNotMatch(r.out, never)
    const r2 = await p.run(process.execPath, ['scripts/anon-check.mjs'], { GIT_AUTHOR_NAME: full }); caught(r2, /your next commit/)
    await p.git('add', '-A')
    const utc = { TZ: 'UTC' }
    assert.match((await p.git('commit', '-m', 'x')).out, /COMMIT STOPPED.*time zone/)
    assert.match((await p.run('git', ['-c', `user.name=${full}`, 'commit', '-m', 'x'], utc)).out, /COMMIT STOPPED.*name or e-mail/)
    assert.match((await p.run('git', ['commit', '--author', `${full} <${FAKE.mail}>`, '-m', 'x'], utc)).out, /COMMIT STOPPED.*name or e-mail/)
    assert.match((await p.run('git', ['commit', '-m', 'x\n\nCo-Authored-By: y'], utc)).out, /COMMIT STOPPED.*message/)
    assert.notEqual((await p.git('rev-parse', '--verify', '-q', 'HEAD')).code, 0, 'no commit was made')
  })
  test('the commit command saves neutrally, in UTC and without the hour, and only after a clean check', async (t) => {
    const p = await project(t); p.put('src/b.ts', FAKE.last)
    const no = await p.commit('First version'); assert.notEqual(no.code, 0); assert.match(no.out, /NOTHING WAS SAVED/)
    assert.notEqual((await p.git('rev-parse', '--verify', '-q', 'HEAD')).code, 0)
    p.put('src/b.ts', 'x'); assert.equal((await p.commit('First version')).code, 0)
    assert.match(
      (await p.git('log', '-1', '--format=%an|%ae|%cn|%ce|%aI|%cI')).out,
      /^404 contributors\|contributors@noreply\.invalid\|404 contributors\|contributors@noreply\.invalid\|\d{4}-\d\d-\d\dT00:00:00(\+00:00|Z)\|\d{4}-\d\d-\d\dT00:00:00(\+00:00|Z)$/m,
    )
    assert.equal((await p.check()).code, 0)
  })
  test('the setup does not overwrite someone’s hook or touch hooks shared by the whole computer', async (t) => {
    const p = await project(t, { git: false }), shared = join(p.home, 'hooks'); mkdirSync(shared)
    await p.git('config', '--global', 'core.hooksPath', shared)
    assert.equal((await p.setup()).code, 0); assert.equal(existsSync(join(shared, 'commit-msg')), false)
    await p.git('add', '-A'); assert.match((await p.git('commit', '-m', 'x')).out, /COMMIT STOPPED/)
    writeFileSync(join(p.dir, '.git/hooks/commit-msg'), '#!/bin/sh\n'); const r = await p.setup()
    assert.notEqual(r.code, 0); assert.match(r.out, /NOT PROTECTED/)
  })
})
