/**
 * Every match of `pattern` whose preceding character does not fit `notAfter`. It does the work of a lookbehind, which Safari has only since
 * version 16.4: older iPhones refuse the whole script when they meet one (`npm run build` stops if one is left in the built files).
 */
export function matchesNotAfter(text: string, pattern: RegExp, notAfter: (match: RegExpExecArray) => RegExp | null): RegExpExecArray[] {
  const out: RegExpExecArray[] = []
  pattern.lastIndex = 0
  for (let m = pattern.exec(text); m; m = pattern.exec(text)) {
    if (m.index > 0 && notAfter(m)?.test(text[m.index - 1])) pattern.lastIndex = m.index + 1
    else {
      out.push(m)
      if (!m[0]) pattern.lastIndex++
    }
  }
  return out
}
