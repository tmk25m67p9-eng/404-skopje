// Keeps your name, e-mail address and time zone out of the git history of this folder.
//   npm run anon:setup                    once, before the first commit
//   npm run anon:commit -- "What changed"   instead of git commit
//   npm run anon:commit -- --files "What changed"   the same in a private project whose own history will never be published
import { execFileSync, spawnSync } from 'node:child_process'
import { chmodSync, existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const NEUTRAL = { name: '404 contributors', email: 'contributors@noreply.invalid' }

/** Said before anybody's first commit. Step 1 reads as done where it is. */
export const warning = () => `
------------------------------------------------------------------------
STOP before your first commit. Every git commit records, for everyone to see and for good:
  your NAME and your E-MAIL ADDRESS, as they are set on this computer
  the TIME and your TIME ZONE, which say roughly where you are and when you work
A published commit cannot be reliably taken back: others may already have a copy.

To keep them out, in this folder:
  1. ${isSetUp() ? 'done: a neutral name, for this folder only' : 'npm run anon:setup                     a neutral name, for this folder only'}
  2. write 404-my-names.txt in your home folder (not here): your names, nicknames, accounts
     and e-mail addresses, one per line, in Latin and in Cyrillic letters
  3. npm run anon:check                     must end with “Nothing was found in what was checked”
  4. npm run anon:commit -- "First version"   checks again, then saves with a neutral name, in UTC, without the hour
Do not use “git commit”, a code editor’s commit button or a code site’s own editor.
This does not make you impossible to find. Read docs/ANONYMITY.md before you publish.
------------------------------------------------------------------------`

const MARK = '# 404: keeps your name and time zone out of commits'
const HOOK = `#!/bin/sh
${MARK} (made by npm run anon:setup)
stop() { echo "COMMIT STOPPED: $1" >&2; echo 'Use:  npm run anon:commit -- "What changed"' >&2; exit 1; }
for who in AUTHOR COMMITTER; do
  ident=$(git var GIT_\${who}_IDENT) || stop "git could not say whose name it would record."
  case "$ident" in
    "${NEUTRAL.name} <${NEUTRAL.email}> "*) ;;
    *) stop "it would record a name or e-mail address that is not the neutral one." ;;
  esac
  case "$ident" in
    *" +0000") ;;
    *) stop "it would record your time zone." ;;
  esac
done
if grep -qiE '^[[:space:]]*[a-z-]+-by:' "$1"; then stop "its message names who or what helped (a line such as Co-Authored-By)."; fi
exit 0
`
const git = (...a) => execFileSync('git', a, { encoding: 'utf8' }).trim()
const isSetUp = () => { try { return git('config', '--local', 'user.email') === NEUTRAL.email && existsSync(resolve(git('rev-parse', '--git-common-dir'), 'hooks', 'commit-msg')) } catch { return false } }
const fail = (m) => { console.error(`\n${m}`); process.exit(1) }

function setup() {
  try { git('--version') } catch { fail('NOT PROTECTED: git was not found. Install it, then run npm run anon:setup again.') }
  if (!existsSync('.git')) { git('init', '-q'); git('symbolic-ref', 'HEAD', 'refs/heads/main') }
  for (const [k, v] of [['user.name', NEUTRAL.name], ['user.email', NEUTRAL.email], ['commit.gpgsign', 'false'], ['tag.gpgsign', 'false']]) git('config', '--local', k, v)
  // hooks set for the whole computer would be used instead of this folder's own
  const dir = resolve(git('rev-parse', '--git-common-dir'), 'hooks'), used = resolve(git('rev-parse', '--git-path', 'hooks'))
  if (used !== dir) git('config', '--local', 'core.hooksPath', dir)
  const hook = join(dir, 'commit-msg')
  if (existsSync(hook) && !readFileSync(hook, 'utf8').includes(MARK)) fail(`NOT PROTECTED: ${hook} already exists and is not ours. Move it away, then run npm run anon:setup again.`)
  mkdirSync(dir, { recursive: true })
  writeFileSync(hook, HOOK); chmodSync(hook, 0o755)
  if (git('config', 'user.name') !== NEUTRAL.name || git('config', 'user.email') !== NEUTRAL.email) fail('NOT PROTECTED: the neutral name could not be set.')
  console.log(`Commits in this folder are now made as “${NEUTRAL.name}”, and one that would carry your name, e-mail or time zone is stopped.`)
}

function commit(args) {
  const extra = args.includes('--files') ? ['--files'] : [], message = args.filter((a) => a !== '--files').join(' ').trim()
  if (!message) fail('Say what changed:  npm run anon:commit -- "What changed"')
  if (!existsSync('.git')) fail('Run npm run anon:setup first.')
  git('add', '-A') // what is saved must be exactly what the check reads
  if (spawnSync(process.execPath, [fileURLToPath(new URL('./anon-check.mjs', import.meta.url)), ...extra], { stdio: 'inherit' }).status !== 0) fail('NOTHING WAS SAVED: see the reasons above.')
  const day = `${new Date().toISOString().slice(0, 10)}T00:00:00+0000` // the day only: the hour would show when you work
  const env = {
    ...process.env,
    TZ: 'UTC',
    GIT_AUTHOR_NAME: NEUTRAL.name,
    GIT_AUTHOR_EMAIL: NEUTRAL.email,
    GIT_AUTHOR_DATE: day,
    GIT_COMMITTER_NAME: NEUTRAL.name,
    GIT_COMMITTER_EMAIL: NEUTRAL.email,
    GIT_COMMITTER_DATE: day,
  }
  if (spawnSync('git', ['commit', '--no-gpg-sign', '-m', message], { stdio: 'inherit', env }).status !== 0) fail('NOTHING WAS SAVED.')
  console.log(`\nSaved as: ${git('log', '-1', '--format=%an <%ae>, %ad', '--date=iso')}`)
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === 'setup') { setup(); if (process.argv[3] !== '--quiet') console.log(warning()) }
  else if (process.argv[2] === 'commit') commit(process.argv.slice(3))
  else console.log(warning())
}
