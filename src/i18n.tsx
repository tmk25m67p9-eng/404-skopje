import { createContext, useContext, useState } from 'react'

export type Lang = 'mk' | 'en'
export type T = { mk: string; en: string }

export const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'mk', setLang: () => {} })

/** The language to start in: the address (?lang=en), then the reader's last choice, then Macedonian. */
export function firstLang(): Lang {
  const asked = new URLSearchParams(window.location.search).get('lang')
  if (asked === 'en' || asked === 'mk') return asked
  try { return localStorage.getItem('sa-lang') === 'en' ? 'en' : 'mk' } catch { return 'mk' }
}

/** The language on screen, and a way to change it that is remembered on this device. */
export function useChosenLang(): [Lang, (l: Lang) => void] {
  const [lang, set] = useState(firstLang)
  return [lang, (l) => {
    set(l)
    try { localStorage.setItem('sa-lang', l) } catch { /* private mode */ }
    // an address that asks for a language must not undo the choice on reload
    const address = new URL(window.location.href)
    if (address.searchParams.has('lang')) { address.searchParams.set('lang', l); history.replaceState(history.state, '', address) }
  }]
}

export function useT() {
  const { lang } = useContext(LangContext)
  return (s: T) => s[lang]
}

export function useLang() {
  return useContext(LangContext)
}

/** A hand-written amount (“1,293,281; 349,999.80 each”) in the Macedonian form on Macedonian pages. */
export const amount = (s: string, lang: Lang) => lang !== 'mk' ? s : s.replace(/(\d)([,.])(?=\d)/g, (_, digit, c) => digit + (c === ',' ? '.' : ',')).replace(/ to /g, ' до ').replace(/([\d.,]+) each/g, 'по $1')
export function mkd(n: number, lang: Lang) {
  return n.toLocaleString(numLocale(lang))
}

export function millions(n: number, lang: Lang) {
  const m = n / 1_000_000
  const s = m.toLocaleString(numLocale(lang), { maximumFractionDigits: 1 })
  return lang === 'mk' ? `${s} мил. ден.` : `${s}M den.`
}

const MK_MONTHS = ['јануари', 'февруари', 'март', 'април', 'мај', 'јуни', 'јули', 'август', 'септември', 'октомври', 'ноември', 'декември']

/**
 * A calendar day (2026-12-21) in words. It is the same day for every reader, so it is read and written in UTC and the reader's own time zone
 * plays no part. Browsers often lack Macedonian locale data, so Macedonian dates are spelt out by hand.
 */
export function longDate(iso: string, lang: Lang) {
  const d = new Date(iso)
  if (lang === 'mk') return `${d.getUTCDate()} ${MK_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

/** Macedonian writes 1.234,5 like German; browsers often lack mk-MK data, so borrow de-DE for numbers. */
export function numLocale(lang: Lang) {
  return lang === 'mk' ? 'de-DE' : 'en-GB'
}

/** Macedonian counts ending in 1 take the singular (1, 21, 31 …), except those ending in 11. */
export const one = (n: number) => n % 10 === 1 && n % 100 !== 11
