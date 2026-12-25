// What the home page of a list of places shows as examples. The list is data, beside the place listed first in site.json:
// src/towns/<first>/examples.json (without it, the home page has none).
//
//   tries     what a visitor can try, each with the findings it stands on. The first that still stands is shown; when it is fixed, the next takes
//             its place at the next build, and when none is left the example leaves the page. The first card (`budget`) must always have
//             backups that make the same point as strongly: a sum that matters to most people is in a published budget, and a search of that file
//             for its name finds nothing. Each needs its own src/towns/<slug>/budget-line.ts. The build says how many are left.
//   patterns  the problems that repeat, put together by reading the findings. "noMinutes" are places where none were found at all; "minutes" also
//             counts gaps. A new finding of the same sort is added by hand, so each number is a floor ("at least").//   labels    names on the outline map that would sit on top of each other, and how far each is moved.
import { existsSync, readFileSync } from 'node:fs'

export function homeExamples() {
  const { first } = JSON.parse(readFileSync('site.json', 'utf8')), file = `src/towns/${first}/examples.json`
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { tries: {}, patterns: {}, labels: {} }
}

/**
 * Those of `keys` that may still be shown, in order. `state` gives a finding's latest re-check, or undefined when there is no such finding.
 * A fixed one never may. The first card names one file and one sum, so there a finding that has only partly changed steps aside too.
 */
export const standing = (id, keys, state) => keys.filter((k) => { const s = state(k); return s && s !== 'fixed' && !(id === 'budget' && s === 'changed') })
