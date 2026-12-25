// After a build: refuses built scripts that an iPhone without iOS 16.4 cannot read. One such line anywhere leaves the whole page empty,
// and the build tool does not rewrite these. `target` in vite.config.ts takes care of the rest of the language.
import { readFileSync, readdirSync } from 'node:fs'

const dir = `${process.env.OUT_DIR || 'dist'}/assets`
const TOO_NEW = {
  'a lookbehind in a search pattern (use matchesNotAfter in src/text/find.ts)': /\(\?<[=!]/,
  'an array method from 2023': /\.(?:toSorted|toReversed|toSpliced)\(/,
  'Object.groupBy or Promise.withResolvers': /\bObject\.groupBy\(|\bPromise\.withResolvers\(/,
}
const found = readdirSync(dir).filter((f) => f.endsWith('.js')).flatMap((f) => {
  const code = readFileSync(`${dir}/${f}`, 'utf8')
  return Object.entries(TOO_NEW).filter(([, pattern]) => pattern.test(code)).map(([what]) => `${f}: ${what}`)
})
if (found.length) { console.error(`Older phones would show an empty page:\n${found.join('\n')}`); process.exit(1) }
console.log('check-dist ok: older phones can read the scripts')
