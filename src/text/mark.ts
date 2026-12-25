import { cloneElement, createElement, Fragment, isValidElement, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { cutLinks } from './links'
import { findNames } from './names'
import { findQuotes } from './quotes'
import { cut } from './urls'

/**
 * Every web address inside a text looks different from the words around it (decided 23 December 2026). The texts are shown in
 * hundreds of places, so it is done once, where each element is made: vite.config.ts points JSX at the two files beside this one.
 * A text written later, or a new place, gets it with no extra work. The look is `.url` in src/styles/consistent.css.
 * The names of links on a municipality's site become links in the same way (links.ts), and the names of documents, laws and pages stand out (names.ts).
 * Words in quotation marks get a light tint, marks included (quotes.ts, `.said`), so that they are told apart from our own words.
 */
const PLAIN = new Set(['a', 'button', 'code', 'pre', 'kbd', 'option', 'textarea', 'title', 'style', 'script', 'text', 'tspan'])

/** Already set apart as a whole, so nothing inside is picked out again. */
const APART = new Set<unknown>(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'strong', 'b', 'summary', 'legend', 'label', 'th', 'dt'])

type Piece = { from: number; to: number; look: 'link' | 'name' | 'url' | 'said'; url?: string; inside?: Piece[] }
const known = new Map<string, Piece[]>()

/** What in a text gets a look of its own: links called by name first, then names of documents, laws and pages, then web
 *  addresses. What lies inside a quotation goes with it: links and addresses keep working there, a name needs no second look. */
function pieces(text: string): Piece[] {
  const had = known.get(text)
  if (had) return had
  const out: Piece[] = []
  const add = (p: Piece) => { if (p.to > p.from && !out.some((o) => p.from < o.to && p.to > o.from)) out.push(p) }
  let at = 0
  for (const c of cutLinks(text)) { const n = typeof c === 'string' ? c : c.name; if (typeof c !== 'string') add({ from: at, to: at + n.length, look: 'link', url: c.url }); at += n.length }
  // a text that is little more than the name itself (a label, a cell of a table) has nothing to stand out from
  const names = text.length > 24 ? findNames(text) : []
  if (text.replace(/[^\p{L}\d]/gu, '').length - names.reduce((n, [a, b]) => n + b - a, 0) >= 12) for (const [from, to] of names) add({ from, to, look: 'name' })
  at = 0
  cut(text).forEach((u, i) => { if (i % 2) add({ from: at, to: at + u.length, look: 'url' }); at += u.length })
  out.sort((a, b) => a.from - b.from)
  const all = quoted(text, out)
  known.set(text, all)
  return all
}

function quoted(text: string, found: Piece[]): Piece[] {
  let out = found
  let quotes = findQuotes(text)
  // the quotation is the whole text: nothing to stand apart from, so what is quoted inside it counts
  const [whole] = quotes
  if (whole && !/[\p{L}\d]/u.test(text.slice(0, whole[0]) + text.slice(whole[1]))) quotes = findQuotes(text.slice(whole[0] + 1, whole[1] - 1)).map(([a, b]) => [a + whole[0] + 1, b + whole[0] + 1])
  for (const [from, to] of quotes) {
    const inside = out.filter((p) => p.from >= from && p.to <= to)
    if (inside.some((p) => p.look === 'url' && p.from === from + 1 && p.to === to - 1)) continue // an address alone has its own look
    out = [...out.filter((p) => p.to <= from || p.from >= to), { from, to, look: 'said', inside: inside.filter((p) => p.look !== 'name') }]
  }
  return out.sort((a, b) => a.from - b.from)
}

/** `„{name}“` in the code arrives in pieces; joined again when a quotation runs across them. */
function joined(children: ReactNode[]): ReactNode[] {
  const isText = (c: ReactNode): c is string | number => typeof c === 'string' || typeof c === 'number'
  if (!children.some((c) => typeof c === 'string' && /[„“]/.test(c) && findQuotes(c).every(([, to]) => c.lastIndexOf('„') >= to || c.lastIndexOf('“') >= to))) return children
  const out: ReactNode[] = []
  for (const c of children) {
    const last = out[out.length - 1]
    if (isText(c) && isText(last)) out[out.length - 1] = `${last}${c}`
    else out.push(c)
  }
  return out
}

/** The text between two places, with each piece found there in its own look. */
function dress(text: string, found: Piece[], from: number, to: number): ReactNode[] {
  const parts: ReactNode[] = []
  let at = from
  for (const p of found) {
    const said = text.slice(p.from, p.to)
    parts.push(text.slice(at, p.from), p.look === 'link'
      ? createElement(Named, { key: p.from, url: p.url!, name: said })
      : p.look === 'said'
        ? createElement('span', { key: p.from, className: 'said' }, ...dress(text, p.inside ?? [], p.from, p.to))
        : createElement('span', { key: p.from, className: p.look === 'url' ? 'url' : 'ref', translate: p.look === 'url' ? 'no' : undefined }, said))
    at = p.to
  }
  parts.push(text.slice(at, to))
  return parts
}

function mark(child: ReactNode, names: boolean, key?: string): ReactNode {
  if (typeof child === 'string') {
    const found = pieces(child).filter((p) => names || p.look !== 'name')
    if (!found.length) return child
    const parts = dress(child, found, 0, child.length)
    return createElement(Fragment, key ? { key } : null, ...parts)
  }
  if (!Array.isArray(child)) return child
  const whole = joined(child)
  const next = whole.map((c, i) => mark(c, names, `url-${i}`))
  return whole !== child || next.some((c, i) => c !== child[i]) ? next : child
}

/** The name of a link, opening it in a new tab. Inside another link, a button or a title it stays a word: one press cannot do two things. */
function Named({ url, name }: { url: string; name: string }) {
  const here = useRef<HTMLSpanElement>(null)
  const [free, setFree] = useState(false)
  useLayoutEffect(() => { setFree(!here.current?.closest('a, button, summary, label, h1, h2, h3, h4')) }, [])
  return createElement('span', { ref: here }, free ? createElement('a', { className: 'intext', href: url, target: '_blank', rel: 'noreferrer' }, name) : name)
}

/** How many letters of plain words a child holds. A link's own words do not count. */
function words(child: ReactNode): number {
  if (typeof child === 'string') return child.replace(/[^\p{L}\d]/gu, '').length
  if (Array.isArray(child)) return child.reduce((n: number, c) => n + words(c), 0)
  return isValidElement<{ children?: ReactNode }>(child) && child.type !== 'a' && child.type !== 'button' ? words(child.props.children) : 0
}

const SENTENCE = new Set<unknown>(['p', 'li', 'dd', 'td', 'small', 'figcaption', 'span', Fragment])
/**
 * A block has one main thing to press; a link inside a sentence is not it (decided 23 December 2026). So a link that stands among
 * words gets the quiet look `.intext` (src/styles/consistent.css). A link alone in its line, one with a look of its own, and the one that
 * opens a row of a list (the row's own name) are left as they are.
 */
function quiet(type: unknown, children: ReactNode): ReactNode {
  if (!SENTENCE.has(type) || !Array.isArray(children)) return children
  const plain = (c: ReactNode) => isValidElement<{ className?: string }>(c) && c.type === 'a' && !c.props.className
  if (!children.some(plain) || words(children) < 12) return children
  const first = type === 'li' ? children.findIndex((c) => c && c !== ' ') : -1
  return children.map((c, i) => (plain(c) && i !== first ? cloneElement(c as React.ReactElement<{ className?: string }>, { className: 'intext' }) : c))
}

/** The properties of an element about to be made, with the addresses in its own text marked and the links among its words made quiet. */
export function marked<P>(type: unknown, props: P): P {
  if ((typeof type !== 'string' || PLAIN.has(type)) && type !== Fragment) return props
  const { children, className } = props as { children?: ReactNode; className?: string }
  if (className === 'url' || className === 'ref' || className === 'said' || (typeof children !== 'string' && !Array.isArray(children))) return props
  const next = mark(quiet(type, children), !APART.has(type))
  return next === children ? props : { ...props, children: next }
}
