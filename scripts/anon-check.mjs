// Looks for traces of YOU in this folder before you publish it:  npm run anon:check
//
// It learns who you are from your computer (user name, computer name, home folder, git name and e-mail) and from a private list
// that you write yourself and keep OUTSIDE this folder (404-my-names.txt in your home folder). Then it searches the files, the built site and
// the git history. It prints what it checked, what it could not check, and where something was found, with the name itself covered.
//
// It ends with 0 only if everything it lists as checked was really read and nothing was found. 1: something was found.
// 2: it could not finish, or there was nothing to check or to look for. Anything but 0 means: do not publish.
//
// npm run anon:check -- --files   leaves the history out, for a private project whose history will never be published. It says so.
// 0 does not mean that nobody can find out who you are. docs/ANONYMITY.md says why.
import { execFileSync, spawn } from 'node:child_process'
import { existsSync, lstatSync, readdirSync, readFileSync, readlinkSync, realpathSync } from 'node:fs'
import { homedir, hostname, userInfo } from 'node:os'
import { isAbsolute, join, relative, resolve } from 'node:path'
import { NEUTRAL } from './anon-git.mjs'

const ROOT = realpathSync(process.cwd())
const FILES_ONLY = process.argv.includes('--files')
const traces = [], unfinished = [], notes = [], checked = []
const seen = new Set()

/* ------------------------------------------------------------------ who you are */
const ids = new Map() // what to look for (lower case) -> what it is
const tooShort = []
const GENERIC = /^(root|user|admin|node|runner|ubuntu|build|github|localhost|home|mac|macbook|macbook-air|macbook-pro)$/
const clean = (v) => (v ?? '').normalize('NFC').trim().toLowerCase()
function add(value, what) {
  const v = clean(value)
  if (!v || GENERIC.test(v) || v === NEUTRAL.name || v === NEUTRAL.email || v === NEUTRAL.email.split('@')[0]) return
  if ([...v].length < 3) { tooShort.push(what); return }
  if (!ids.has(v)) ids.set(v, what)
  // “Ana Petrova” is also ana-petrova, ana.petrova, ana_petrova, anapetrova and ana%20petrova
  if (/\s/.test(v)) for (const s of ['-', '.', '_', '', '%20', '+']) { const w = v.replace(/\s+/g, s); if (!ids.has(w)) ids.set(w, what) }
}
const run = (cmd, ...a) => { try { return execFileSync(cmd, a, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] }) } catch { return null } }
const git = (...a) => run('git', ...a)

add(userInfo().username, 'your computer user name')
add(hostname().split('.')[0], 'your computer name')
add(homedir().split(/[\\/]/).pop(), 'your home folder name')
if (process.platform === 'darwin') add(run('id', '-F'), 'your full name on this computer')
if (process.platform === 'linux') add(run('getent', 'passwd', userInfo().username)?.split(':')[4]?.split(',')[0], 'your full name on this computer')
for (const scope of ['--global', '--system', '--local']) {
  const name = git('config', scope, 'user.name'), mail = git('config', scope, 'user.email')
  add(name, `your git name (${scope.slice(2)})`); add(mail, `your git e-mail (${scope.slice(2)})`)
  if (mail?.includes('@')) add(mail.split('@')[0], `the first part of your git e-mail (${scope.slice(2)})`)
}

// your own list. It stays outside this folder, so that it can never be published with it.
const LIST = resolve(process.env.ANON_NAMES || join(homedir(), '404-my-names.txt'))
const accepted = new Set() // files you have looked at: a name from your list may stand there because it is someone else's
const inside = (dir, f) => { const r = relative(dir, f); return r === '' || (!r.startsWith('..') && !isAbsolute(r)) }
if (!existsSync(LIST)) {
  unfinished.push(`you have not said what to look for. Make the text file 404-my-names.txt in your home folder (not in this one). One per line: your first name, surname, nicknames, account names, e-mail addresses, telephone, employer, home town if it gives you away; each in Latin and in Cyrillic letters. Without it only the names your computer knows are looked for`)
} else if (inside(ROOT, realpathSync(LIST))) unfinished.push('your list of names is inside this folder and would be published with it. Move it to your home folder')
else {
  let n = 0
  const twoWords = []
  for (const line of readFileSync(LIST, 'utf8').replace(/^\ufeff/, '').split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))) {
    if (line.startsWith('ok:')) { accepted.add(line.slice(3).trim()); continue }
    n += 1
    // a line is looked for as a whole, so “Ana Petrova Ана Петрова” would never find “Petrova”
    if (line.split(/\s+/).length > 2 || (/\p{Script=Latin}/u.test(line) && /\p{Script=Cyrillic}/u.test(line))) unfinished.push(`line ${n} of your list holds several names and is looked for only as a whole. Put each name on a line of its own`)
    else if (/\s/.test(line)) twoWords.push(n)
    if ([...clean(line)].length < 3) unfinished.push(`line ${n} of your list is shorter than 3 letters and cannot be looked for`)
    else { ids.delete(clean(line)); add(line, `line ${n} of your list`) }
  }
  if (twoWords.length) notes.push(`Line ${twoWords.join(', ')} of your list has two words, which are looked for only together. Give each word that points to you a line of its own too.`)
  if (!n) unfinished.push('your list of names is empty')
}
if (!ids.size) unfinished.push('there is no name to look for')

/* ------------------------------------------------------------------ what counts as a trace */
const allow = existsSync('kit/anon-allow.txt') ? readFileSync('kit/anon-allow.txt', 'utf8').split('\n').map((l) => l.trim().toLowerCase()).filter((l) => l && !l.startsWith('#')) : []
const allowLocal = allow.filter((l) => l.startsWith('local:')).map((l) => new RegExp(l.slice(6)))
const allowDomain = allow.filter((l) => l.startsWith('domain:')).map((l) => l.slice(7))
const PERSONAL = /@(?:gmail|googlemail|yahoo|ymail|hotmail|outlook|live|icloud|me|proton(?:mail)?|pm|gmx|aol|mail|t-home)\.[a-z.]{2,20}$/
const contact = (() => { try { return JSON.stringify(JSON.parse(readFileSync('site.json', 'utf8'))).toLowerCase().match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/g) ?? [] } catch { return [] } })()
function mailIsFine(hit) {
  const [local, domain] = hit.split('@')
  if (allow.includes(hit) || allowLocal.some((r) => r.test(local))) return true
  if (PERSONAL.test(hit)) return false
  if (contact.includes(hit)) {
    notes.push(
      `The site publishes ${mask(hit)}@${domain.replace(/^.*\.(?=[^.]+\.)/, '')} as its contact. Whoever runs that mail service knows who it belongs to.`,
    )
    return true
  }
  return allowDomain.some((d) => domain === d || domain.endsWith(`.${d}`))
}
const PATTERNS = [
  [/(?:\/|\\{1,2}|-)Users(?:\/|\\{1,2}|-)(?!Shared\b)[\p{L}\p{N}._]+/gu, 'a home-folder path'],
  [/(?<![\p{L}\p{N}.:/_-])\/home\/[a-z_][a-z0-9._-]*\//g, 'a home-folder path'],
  [/(?<![A-Za-z0-9._%+-])[A-Za-z0-9._%+-]{1,64}@(?:[A-Za-z0-9-]{1,63}\.)+(?!(?:png|jpe?g|webp|svg|gif|js|mjs|ts|css)\b)[A-Za-z]{2,24}\b/g, 'an e-mail address that is not an institution’s'],
  [/claude\.ai\/(?:artifact|chat|share|public)\/[A-Za-z0-9/-]{1,60}/g, 'a link into a chat or artifact account'],
  // the claim that something was tried on one system, a package or a program that exists for one system only
  [/(?:tried|tested|испробан[оаи]?|тестиран[оаи]?)\s(?:only\s|е\s|само\s){0,2}(?:on|на)\s(?:a\s)?(?:mac|windows|linux)[a-z]*/gi, 'a hint of the operating system you use'],
  [/(?:"name": "|, )@?[a-z0-9/._-]{1,60}-(?:darwin|win32|linux)-(?:arm64|x64)/g, 'a package for the kind of computer you use'],
  [/\[\s*['"](?:swiftc|sips|osascript|pbcopy|powershell)['"]/g, 'a program that only one operating system has'],
  [/\(brew\)|\bhome-?brew\b|\bbrew\s(?:install|--prefix)\b/gi, 'a program that only some operating systems have'],
  // the hour of a capture or a commit; midnight stands for “the day only”
  [/\b20\d\d-\d\d-\d\d[T ](?!00:00(?::00)?(?:\.0+)?(?:Z|[+-]00))\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:?\d\d)/g, 'an exact time, which shows when you work'],
  // “//:project.pages.dev” is the word that Cloudflare itself uses for any project (scripts/html.mjs), not an address
  [/(?<!\/\/:[a-z0-9-]*)[a-z0-9-]{1,63}\.(?:vercel\.app|netlify\.app|pages\.dev|github\.io|gitlab\.io|web\.app|onrender\.com)\b/gi, 'a hosting address that is tied to an account'],
]
const mask = (s) => `${[...s].slice(0, 2).join('')}…`
/** Covers every name we look for, so that this report can be shown to someone. */
const cover = (s) => {
  let out = s
  for (const id of ids.keys())
    for (let i = out.toLowerCase().indexOf(id); i >= 0; i = out.toLowerCase().indexOf(id, i + 3))
      out = out.slice(0, i) + mask(out.slice(i, i + id.length)) + out.slice(i + id.length)
  return out
}
const found = (where, what, line) => { const key = `${where}|${what}`; if (seen.has(key)) return; seen.add(key); traces.push(`${cover(where)}${line ? `:${line}` : ''}  <- ${what}`) }
const lineAt = (s, i) => { let n = 1; for (let k = s.indexOf('\n'); k >= 0 && k < i; k = s.indexOf('\n', k + 1)) n += 1; return n }

function searchText(text, where, file, lines = true) {
  const s = /[\u0300-\u036f]/.test(text) ? text.normalize('NFC') : text, lower = s.toLowerCase()
  for (const [id, what] of ids) {
    if (accepted.has(file) && what.startsWith('line ')) continue
    // a short name counts only as a word of its own: “ana” is not in “banana”
    const long = [...id].length >= 6 || id.includes('@'), letter = [...id].length < 4 ? /[\p{L}\p{N}]/u : /\p{L}/u
    for (let i = lower.indexOf(id); i >= 0; i = lower.indexOf(id, i + 1)) {
      if (!long && (letter.test(lower[i - 1] ?? ' ') || letter.test(lower[i + id.length] ?? ' '))) continue
      found(where, `${what} (${mask(id)})`, lines && lineAt(lower, i)); break
    }
  }
  for (const [re, what] of PATTERNS) {
    if (what.includes('e-mail') && !s.includes('@')) continue
    for (const m of s.matchAll(re)) {
      const hit = m[0].toLowerCase()
      if (allow.includes(hit) || (what.includes('e-mail') && mailIsFine(hit))) continue
      found(where, `${what} (${mask(m[0])})`, lines && lineAt(s, m.index)); break
    }
  }
}
/** Pictures, PDFs and other files that are not text: only what stands in them as plain letters can be seen. */
function searchBinary(buf, where) {
  const flat = buf.toString('latin1')
  // the same bytes read as each of the usual kinds of text, so that a capital letter in Cyrillic is found too
  const readings = [buf.toString('utf8'), buf.toString('utf16le'), buf.subarray(1).toString('utf16le')].map((s) => s.toLowerCase())
  for (const [id, what] of ids) {
    if ([...id].length < 5) continue
    if (readings.some((s) => s.includes(id))) found(where, `${what} (${mask(id)}), inside a file that is not text`)
  }
  for (const m of flat.matchAll(/(?:\/|\\)Users(?:\/|\\)(?!Shared\b)[A-Za-z0-9._-]{2,}/g)) { found(where, `a home-folder path (${mask(m[0])}), inside a file that is not text`); break }
  for (const m of flat.matchAll(/[A-Za-z0-9._%+-]{3,64}@(?:[A-Za-z0-9-]{3,63}\.)+[a-z]{2,6}\b/g))
    if (PERSONAL.test(m[0].toLowerCase())) {
      found(where, `an e-mail address (${mask(m[0])}), inside a file that is not text`)
      break
    }
}
const count = { text: 0, binary: 0, history: 0, commits: 0 }
const kinds = new Map()
const search = (buf, where, file, lines) => (buf.includes(0) ? searchBinary(buf, where) : searchText(buf.toString('utf8'), where, file, lines))

/* ------------------------------------------------------------------ the files */
const walk = (dir, skip = /^$/) => readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((e) => {
  const f = dir ? `${dir}/${e.name}` : e.name
  return skip.test(e.name) ? [] : e.isDirectory() ? walk(f, skip) : [f]
})
const top = git('rev-parse', '--show-toplevel')?.trim()
const hasGit = !!top && realpathSync(top) === ROOT
let files = []
try {
  if (hasGit) files = git('ls-files', '-co', '--exclude-standard', '-z')?.split('\0').filter((f) => f && lstatSync(join(ROOT, f), { throwIfNoEntry: false })) ?? []
  else if (existsSync('.git')) unfinished.push('there is a .git folder here but git cannot read it')
  else files = walk('', /^(node_modules|\.git|\.venv|dist)$/)
  if (existsSync('dist')) files = [...new Set([...files, ...walk('dist')])]
} catch (e) { unfinished.push(`the list of files could not be made (${e.code ?? 'error'})`) }
if (top && !hasGit) notes.push('This folder lies inside another git project, which was not looked at. Run npm run anon:setup so that this folder gets a history of its own.')

for (const f of files) {
  searchText(f, `the name of ${f}`, f, false)
  try {
    const st = lstatSync(join(ROOT, f))
    if (st.isSymbolicLink()) { searchText(readlinkSync(join(ROOT, f)), `the shortcut ${f}`, f, false); count.text += 1; continue }
    if (!st.isFile()) { unfinished.push(`${cover(f)} is not a file and was not read`); continue }
    const buf = readFileSync(join(ROOT, f))
    if (buf.includes(0)) { count.binary += 1; const k = f.split('.').pop().toLowerCase(); kinds.set(k, (kinds.get(k) ?? 0) + 1) } else count.text += 1
    search(buf, f, f)
  } catch (e) { unfinished.push(`${cover(f)} could not be read (${e.code ?? 'error'})`) }
}
if (!count.text) unfinished.push('0 files were read: nothing was checked')
else if (!files.includes('package.json') || !files.includes('site.json')) unfinished.push('package.json or site.json is not among the files read, so this is not the whole project. Run the check from the project’s main folder')
checked.push(`${count.text} text files, word by word${hasGit ? ' (all that git holds or would take in)' : ' (everything in this folder; there is no git history here)'}${existsSync('dist') ? ', the built site in dist/ among them' : ''}, and their names`)
if (count.binary) checked.push(`${count.binary} pictures, PDFs and other files that are not text: only for what stands in them as plain letters`)

/* ------------------------------------------------------------------ the history */
/** Reads git objects one after another as they arrive: a history can be larger than the memory. */
function objects(list, each) {
  if (!list.length) return Promise.resolve()
  return new Promise((done, fail) => {
    const p = spawn('git', ['cat-file', '--batch'], { stdio: ['pipe', 'pipe', 'ignore'] })
    let rest = Buffer.alloc(0), parts = [], held = 0, need = 0, n = 0
    const take = () => {
      for (;;) {
        if (held < need) return
        if (parts.length) { rest = Buffer.concat([rest, ...parts]); parts = [] }
        const nl = rest.indexOf(10)
        if (nl < 0) { need = held + 1; return }
        const [sha, type, size] = rest.subarray(0, nl).toString().split(' ')
        if (type === 'missing' || size === undefined) { p.kill(); fail(new Error('an object is missing')); return }
        const end = nl + 1 + Number(size)
        if (rest.length < end + 1) { need = end + 1; return }
        each(sha, type, rest.subarray(nl + 1, end)); n += 1
        rest = rest.subarray(end + 1); held = rest.length; need = 0
        if (!held) return
      }
    }
    p.on('error', fail)
    p.stdout.on('data', (d) => { parts.push(d); held += d.length; try { take() } catch (e) { p.kill(); fail(e) } })
    p.on('close', () => (n === list.length ? done() : fail(new Error(`${n} of ${list.length} read`))))
    p.stdin.on('error', () => {})
    p.stdin.end(`${list.join('\n')}\n`)
  })
}
if (hasGit) {
  const people = new Set(), zones = new Set()
  try {
    // what the branches hold, every earlier version of every file, and what is waiting for the next commit
    // (rev-list alone would add what waits in this project's other work folders, so the files-only check asks this folder's list)
    const listed = FILES_ONLY
      ? (git('ls-files', '-s', '-z')
          ?.split('\0')
          .filter(Boolean)
          .map((l) => `${l.split(/[ \t]/)[1]} ${l.slice(l.indexOf('\t') + 1)}`)
          .join('\n') ?? null)
      : git('rev-list', '--objects', '--all', '--indexed-objects')
    if (listed === null) throw new Error('git rev-list failed')
    const names = new Map(listed.split('\n').filter(Boolean).map((l) => [l.split(' ', 1)[0], l.slice(l.split(' ', 1)[0].length + 1)]))
    await objects([...names.keys()], (sha, type, buf) => {
      const path = names.get(sha)
      if (type === 'blob') { count.history += 1; search(buf, `an earlier or waiting version of ${path}`, path, false); return }
      if (type === 'tree') { if (path) searchText(path, `a folder name in the history (${path})`, path, false); return }
      const text = buf.toString('utf8'), cut = text.indexOf('\n\n'), head = text.slice(0, cut), message = text.slice(cut + 2), where = `${type} ${sha.slice(0, 7)}`
      if (type === 'commit') count.commits += 1
      for (const m of head.matchAll(/^(author|committer|tagger) (.*) <(.*)> \d+ ([+-]\d{4})$/gm)) {
        people.add(`${m[2]}|${m[3]}`); zones.add(m[4])
        if (m[2] !== NEUTRAL.name || m[3] !== NEUTRAL.email) found(where, `its ${m[1]} is not “${NEUTRAL.name}” (${mask(m[2])})`)
        if (m[4] !== '+0000') found(where, `its ${m[1]} time zone is ${m[4]}, not UTC: it says roughly where you are`)
      }
      if (/^gpgsig/m.test(head) || /-----BEGIN (PGP|SSH) SIGNATURE-----/.test(message)) found(where, 'it is signed with a personal key')
      if (/^\s*[a-z-]+-by:/im.test(message)) found(where, 'a line such as Co-Authored-By names who or what helped')
      searchText(message, `the message of ${where}`, '', false)
    })
    const refs = FILES_ONLY ? '' : git('for-each-ref', '--format=%(refname)')
    if (refs === null) throw new Error('git for-each-ref failed')
    for (const r of refs.split('\n').filter(Boolean)) searchText(r, `the branch or tag name ${r}`, '', false)
    checked.push(
      FILES_ONLY
        ? 'what is waiting for the next commit'
        : count.commits
          ? `the git history: ${count.commits} commits by ${people.size} name(s), time zones ${[...zones].join(', ')}, their messages, and ${count.history} versions of files`
          : 'the git history: no commit yet, so only what is waiting to be committed',
    )
    if (git('rev-parse', '--is-shallow-repository')?.trim() === 'true') unfinished.push('git holds only the last part of the history here')
  } catch (e) { unfinished.push(`the git history could not be read to the end (${e.message})`) }
  // the next commit
  const own = `${NEUTRAL.name} <${NEUTRAL.email}> `
  if (!['GIT_AUTHOR_IDENT', 'GIT_COMMITTER_IDENT'].every((who) => git('var', who)?.startsWith(own)))
    found('your next commit', 'it would carry a name or e-mail that is not the neutral one: run npm run anon:setup')
  if (git('config', '--type=bool', 'commit.gpgsign')?.trim() === 'true') found('your next commit', 'it would be signed with your personal key: run npm run anon:setup')
  checked.push('the name and e-mail your next commit here would carry')
  const remotes = git('remote', '-v')?.trim()
  if (remotes) { searchText(remotes, 'the online address set in git', '', false); notes.push('This folder is connected to an online address. The account name in it is public.') }
}
checked.push(
  `looked for: ${
    ids.size
      ? [...new Set(ids.values())]
          .map((w) => w.replace(/^line \d+ of your list$/, 'your list'))
          .filter((w, i, a) => a.indexOf(w) === i)
          .join('; ')
      : 'nothing'
  }; home-folder paths; e-mail addresses that are not an institution’s; links to chat and hosting accounts; exact times; hints of your computer`,
)

/* ------------------------------------------------------------------ the report */
const cannot = [
  ...(FILES_ONLY && hasGit ? ['THE GIT HISTORY: left out because you asked for the files only. Never publish or push this folder; publish a copy without its history'] : []),
  ...(count.binary ? [`what pictures show (a mouse pointer or a menu tells what computer you use), and data packed inside pictures and PDFs (${[...kinds].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, n]) => `${n} ${k}`).join(', ')}). Look at them, and run npm run anon:strip`] : []),
  ...(hasGit ? ['files that git ignores: they are not in the history, but they would be in a ZIP of this folder', 'deleted commits that are still on this computer: they too would be in a ZIP of this folder with its .git'] : ['node_modules and .venv, which must not be published', 'the time zone and name of a commit you make later: run npm run anon:setup first']),
  ...(tooShort.length ? [`${[...new Set(tooShort)].join(' and ')}: too short to look for`] : []),
  ...(accepted.size ? [`names from your list in ${accepted.size} file(s) that you marked with “ok:”`] : []),
  'a name of fewer than 5 letters inside pictures, PDFs and other files that are not text',
  'a name written in a way that is not on your list, or as part of a longer word when it has fewer than 6 letters',
  'your writing style, the hours at which you publish, and who knows that you work on this',
  'what a code host, web host, domain seller, mail provider or internet provider knows about you',
  'copies already online, and links from your own sites or accounts',
]
const print = (title, list) => { if (list.length) console.log(`\n${title}\n${list.map((x) => `  - ${x}`).join('\n')}`) }
print('CHECKED', checked)
print('CANNOT BE CHECKED BY THIS PROGRAM', cannot)
print('GOOD TO KNOW', [...new Set(notes)])
const own = (x) => (/(your|line \d+ of your)|not “|time zone/.test(x.split('  <- ')[1]) ? 0 : 1)
traces.sort((a, b) => own(a) - own(b)) // what names you comes first, then what may name anyone
print(`FOUND: ${traces.length}`, [...traces.slice(0, 80), ...(traces.length > 80 ? [`and ${traces.length - 80} more`] : [])])
print('NOT FINISHED', [...unfinished.slice(0, 20), ...(unfinished.length > 20 ? [`and ${unfinished.length - 20} more`] : [])])
if (traces.length) { console.error('\nDO NOT PUBLISH: possible traces of you were found (see above).'); process.exitCode = 1 }
else if (unfinished.length) { console.error('\nDO NOT PUBLISH: this check is not complete, so it says nothing about whether you can be found.'); process.exitCode = 2 }
else console.log(`\nNothing was found in what was checked${FILES_ONLY ? ', which leaves out the git history' : ''}. This is not proof that you cannot be identified: read the list of what cannot be checked.`)
