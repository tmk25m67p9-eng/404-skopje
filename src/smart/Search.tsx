import { findingsHref } from '../related'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useLang, useT, type T } from '../i18n'
import { register } from '../record'
import { severityOf } from '../priority'
import { MODE, TOWN, hasPlace } from '../town'
import { appHref } from '../apps/links'
import { isTool } from '../tools'
import { TOPICS, topicById } from '../taxonomy'
import { agencies } from '../agencies'
import { NlIcon } from '../ui/nl'
import { CHOOSE, REQUEST, sections, toArea } from './nav'
import { KIND } from '../kinds'
import { asLatin } from '../text/latin'

type Hit = { href: string; label: T; group: T; extra?: T; area?: boolean }
const GROUPS: T[] = [{ mk: 'Страници и алатки', en: 'Pages and tools' }, { mk: 'Наоди', en: 'Findings' }, { mk: 'Документи', en: 'Documents' }]

/** Everything that can be found, built from the same data the pages use. */
function index(): Hit[] {
  // the pages inside a section come before the section, so that a shared address keeps the page's own name
  const pages = [
    ...sections().flatMap((s) => [...s.links.map((l) => ({ href: l.href, label: l.label, group: GROUPS[0], extra: l.text })), { href: s.href, label: s.label, group: GROUPS[0], area: s.area }]),
    ...(hasPlace() ? [{ ...REQUEST, group: GROUPS[0] }] : []),
    { href: '#/privatnost', label: { mk: 'Приватност и услови', en: 'Privacy and terms' }, group: GROUPS[0] },
    { href: '#/pristapnost', label: { mk: 'Пристапност', en: 'Accessibility' }, group: GROUPS[0] },
  ]
  // topics, institutions and findings exist only inside a place
  const places = !hasPlace() ? [] : [
    ...TOPICS.map((x) => ({ href: findingsHref({ t: x.id }), label: x.label, group: GROUPS[0], extra: x.question })),
    ...agencies().map((a) => ({ href: findingsHref({ i: a.id }), label: a.name, group: GROUPS[0], extra: a.role })),
  ]
  const findings = register().map((r) => ({
    href: `#/naodi?id=${r.n}`, group: GROUPS[1],
    label: severityOf(r.n)?.headline ?? TOWN.headlines?.[r.n] ?? r.item.what,
    extra: { mk: `${r.item.what.mk} ${topicById(r.topic).label.mk} ${r.n}`, en: `${r.item.what.en} ${topicById(r.topic).label.en} ${r.n}` },
  }))
  const docs = (TOWN.documents ?? []).filter((d) => d.publish).map((d) => ({ href: `#/dokumenti/izdanija?d=${d.slug}`, label: d.title ?? d.kind, group: GROUPS[2], extra: d.kind }))
  const seen = new Set<string>()
  return [...pages, ...places, ...findings, ...docs].filter((h) => !seen.has(h.href) && seen.add(h.href))
}

const norm = (s: string) => s.toLowerCase().replace(/[„“"'’]/g, '')

export function Search({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useT()
  const { lang } = useLang()
  const ref = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [q, setQ] = useState('')
  const all = useMemo(index, [])
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) { d.showModal(); input.current?.focus() }
    if (!open && d.open) d.close()
  }, [open])
  const words = norm(q).split(/\s+/).filter(Boolean)
  const hits = words.length
    ? all.filter((h) => {
        const text = norm(`${h.label[lang]} ${h.extra?.[lang] ?? ''}`),
          latin = asLatin(text)
        return words.every((w) => text.includes(w) || latin.includes(asLatin(w)))
      })
    : []
  const often = hasPlace()
    ? [
        '#/prashaj',
        ...(TOWN.documents?.length ? ['#/dokumenti'] : []),
        findingsHref({ t: 'money' }),
        findingsHref({ i: 'council' }),
        appHref('budzet'),
      ]
    : [CHOOSE, '#/za-proektot', '#/za-proektot/metod', '#/za-proektot/vo-vashiot-grad']
  const popular: Hit[] = all.filter((h) => often.includes(h.href))
  // a plain function, not a component, so that typing does not rebuild the list and drop keyboard focus
  const list = (items: Hit[]) => (
    <ul className="sm-search__list">
      {items.map((h) => (
        <li key={h.href}>
          <a href={h.href} onClick={onClose} {...toArea(h)}>
            <span>
              {t(h.label)}
              {isTool(h.href) && (
                <>
                  {' '}
                  <small>· {t(KIND.tools.chip)}</small>
                </>
              )}
            </span>
            <span aria-hidden="true">→</span>
          </a>
        </li>
      ))}
    </ul>
  )
  return (
    <dialog ref={ref} className="sm-search" aria-labelledby="sm-search-h" onClose={onClose}>
      <div className="sm-search__in">
        <div className="sm-search__top">
          <h2 id="sm-search-h">{t({ mk: 'Пребарајте', en: 'Search' })}</h2>
          <button type="button" className="sm-btn sm-btn--blue sm-btn--icon" onClick={onClose} aria-label={t({ mk: 'Затворете', en: 'Close' })}><NlIcon name="x" size="md" /></button>
        </div>
        <form role="search" onSubmit={(e) => { e.preventDefault(); ref.current?.querySelector<HTMLAnchorElement>('.sm-search__list a')?.focus() }}>
          <label className="k-sr" htmlFor="sm-q">{t({ mk: 'Што барате?', en: 'What are you looking for?' })}</label>
          <input id="sm-q" ref={input} className="sm-search__input" type="search" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape') { e.preventDefault(); onClose() } }} placeholder={t(hasPlace() ? { mk: 'На пример: буџет, гласник, формулар', en: 'For example: budget, gazette, form' } : { mk: 'На пример: метод, приватност', en: 'For example: method, privacy' })} />
        </form>
        <p className="sm-search__count" aria-live="polite">{words.length ? t({ mk: `${hits.length} ${hits.length % 10 === 1 && hits.length % 100 !== 11 ? 'резултат' : 'резултати'}`, en: `${hits.length} results` }) : ''}</p>
        {MODE === 'unchecked' && <p>{t(TOWN.law ? { mk: `Наодите за ${TOWN.fullName.mk} уште не се објавени, па нема што да се пребара.`, en: `The findings for the ${TOWN.fullName.en} are not published yet, so there is nothing to search.` } : { mk: `За ${TOWN.fullName.mk} уште нема објавени наоди ни документи за пребарување.`, en: `No findings are published yet for the ${TOWN.fullName.en}, so there is nothing to search.` })}</p>}
        {!words.length && (<><h3>{t({ mk: 'Често барано', en: 'Often looked for' })}</h3>{list(popular)}</>)}
        {words.length > 0 && hits.length === 0 && <p>{t({ mk: 'Нема резултати. Пробајте со пократок збор.', en: 'Nothing found. Try a shorter word.' })}</p>}
        {GROUPS.map((g) => {
          const mine = hits.filter((h) => h.group === g)
          return mine.length ? <section key={g.en}><h3>{t(g)} · {mine.length}</h3>{list(mine.slice(0, 10))}</section> : null
        })}
      </div>
    </dialog>
  )
}
