import type { NamedLink } from '../town/types'

/**
 * When a text names a link on a municipality's own site („линкот „Граѓанска иницијатива““), the name itself opens that link (decided 23 December 2026). The texts stay plain; each place lists its named links in src/towns/<slug>/links.ts, and
 * openPlace() hands that list over here. `npm test` fails when a text names a link the list does not hold.
 */
type Find = { say: string; from: number; to: number; url: string }
let list: Find[] = []

/** Where the name lies in a phrase: inside its last pair of quotation marks. */
export function nameIn(say: string): [number, number] {
  const to = Math.max(say.lastIndexOf('“'), say.lastIndexOf('”'))
  const from = Math.max(say.lastIndexOf('„', to - 1), say.lastIndexOf('“', to - 1)) + 1
  return [from, to]
}

export function setLinks(links: NamedLink[] = []) {
  list = links.flatMap((l) => ('url' in l ? l.say.map((say) => { const [from, to] = nameIn(say); return { say: say.toLowerCase(), from, to, url: l.url } }) : []))
    .sort((a, b) => b.say.length - a.say.length) // the longer phrase first, as it is the more exact one
}

/** The text cut at the names of links, in order: plain pieces as text, names with their address. One piece when there is none. */
export function cutLinks(text: string): (string | { name: string; url: string })[] {
  if (!list.length || !/[“”]/.test(text)) return [text]
  const low = text.toLowerCase()
  const hits: { from: number; to: number; url: string }[] = []
  for (const f of list) {
    for (let i = low.indexOf(f.say); i >= 0; i = low.indexOf(f.say, i + 1)) {
      const from = i + f.from, to = i + f.to
      if (!hits.some((h) => from < h.to && to > h.from)) hits.push({ from, to, url: f.url })
    }
  }
  const out: (string | { name: string; url: string })[] = []
  let at = 0
  for (const h of hits.sort((a, b) => a.from - b.from)) {
    out.push(text.slice(at, h.from), { name: text.slice(h.from, h.to), url: h.url })
    at = h.to
  }
  out.push(text.slice(at))
  return out
}
