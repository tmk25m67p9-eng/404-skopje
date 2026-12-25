import { matchesNotAfter } from './find'

/**
 * Finds the web addresses, and parts of addresses, written inside a sentence: “https://…”, “cair.gov.mk”, “/mk/naslovna/”.
 * Left alone: e-mail addresses, file names, “и/или”, “km/h”, dates, a full stop or a comma after an address.
 */
const TLD = 'mk|com|org|net|gov|edu|info|eu|io|app|dev|local|al|rs|tr|de|uk|me|tv'
const PART = '[^\\s„“”"\'‘’«»<>(),;…]'
const FIND = new RegExp([
  `https{0,2}://${PART}*`,
  `(?<host>(?:[a-z0-9-]+\\.)+(?:${TLD})(?![\\p{L}\\d-]|\\.[a-z])(?:[/?#]${PART}*)?)`,
  `(?<path>/(?=[\\w%.~-]*[A-Za-z])[\\w%.~-]+${PART}*)`,
].join('|'), 'gu')
/** Characters that rule an address out when one stands right before it. */
const NOT_BEFORE = { host: /[\p{L}\d@._/-]/u, path: /[^\s„“”"'‘’«(]/ }

/** The text cut into plain pieces and addresses, in order; every second piece is an address. One piece when there is none. */
export function cut(text: string): string[] {
  if (!text.includes('.') && !text.includes('/')) return [text]
  const out: string[] = []
  let at = 0
  for (const m of matchesNotAfter(text, FIND, ({ groups }) => (groups?.host ? NOT_BEFORE.host : groups?.path ? NOT_BEFORE.path : null))) {
    const url = m[0].replace(/[.:!?]+$/, (end) => (m[0].endsWith('://') ? end : ''))
    out.push(text.slice(at, m.index), url)
    at = m.index + url.length
  }
  out.push(text.slice(at))
  return out
}
