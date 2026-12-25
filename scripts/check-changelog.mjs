// The change log (docs/changelog/entries.py, built into docs/changelog.html) must move with the work.
// Fails (with --strict) when the working tree touches the site, its data, its tools or its docs
// but not the change log entries, or when changelog.html is older than entries.py (not rebuilt).
// Used by `npm run check:changelog`, as a warning in `prebuild`.
import { execSync } from 'node:child_process'
import { statSync, existsSync } from 'node:fs'
// a copy for another town has no change log to keep
if (!existsSync('docs/changelog/entries.py')) process.exit(0)
const strict = process.argv.includes('--strict')
const sh = (c) => execSync(c, { encoding: 'utf8' }).split('\n').map((s) => s.trim()).filter(Boolean)
const names = [...new Set([...sh('git diff --name-only HEAD'), ...sh('git ls-files --others --exclude-standard')])]
const WATCH = /^(src\/|apps\/|scripts\/|kit\/|public\/towns\/[^/]+\/data\/|docs\/[A-Z-]+\.md|README\.md|package\.json|site\.json|vite\.config\.ts)/
const IGNORE = /^(docs\/(changelog|wiki)|public\/towns\/[^/]+\/(documents|transcripts|evidence|photos)\/|kit\/(models|audits)\/)/
const changed = names.filter((n) => WATCH.test(n) && !IGNORE.test(n))
const logged = names.includes('docs/changelog/entries.py')
let bad = false
if (changed.length && !logged) {
  console.error(`Change log not updated: ${changed.length} changed file(s) such as ${changed.slice(0, 3).join(', ')}, but docs/changelog/entries.py is untouched.`)
  console.error('Add an entry and run `python3 docs/changelog/build.py`.')
  bad = true
}
if (existsSync('docs/changelog.html') && statSync('docs/changelog/entries.py').mtimeMs > statSync('docs/changelog.html').mtimeMs + 1000) {
  console.error('docs/changelog.html is older than entries.py: run `python3 docs/changelog/build.py`.')
  bad = true
}
if (!bad) console.log('check:changelog ok')
if (bad && !strict) console.error('(A warning only: the build goes on.)')
if (bad && strict) process.exit(1)
