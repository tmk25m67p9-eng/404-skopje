import { CODE_STATE } from '../code'
import { CorrectionsLine } from './Corrections'
import { lastChecked } from './Recheck'
import { useEffect, useState, type ReactNode } from 'react'
import { NlIcon } from '../ui/nl'
import { LangSwitch, Menu } from '../smart/Menu'
import { Search } from '../smart/Search'
import { Logo } from '../smart/Logo'
import { REQUEST, currentIn, sections, toArea, type Link } from '../smart/nav'
import { PlaceBar } from '../smart/Places'
import { longDate, useLang, useT } from '../i18n'
import { AREA, MODE, MULTI, PLACES, TOWN, hasPlace, plainPage } from '../town'
import { sorted } from '../smart/placeList'
import { splitHash } from '../place'
import { BRAND } from '../brand'
import { useKioskReset } from '../kiosk'

function useRoute() {
  const read = () => splitHash(window.location.hash).page
  const [r, setR] = useState(read)
  // biome-ignore lint/correctness/useExhaustiveDependencies: read() only reads the address, so subscribing once is enough
  useEffect(() => { const on = () => setR(read()); window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on) }, [])
  return r
}

const STALE_DAYS = 180
const DAY = 86_400_000

export function Shell({ children, kiosk }: { children: ReactNode; kiosk: boolean }) {
  const { lang } = useLang()
  const t = useT()
  const route = useRoute()
  useKioskReset(kiosk)
  // a place that has not been checked has no date, so nothing to go stale
  const age = lastChecked() ? Math.floor((Date.now() - new Date(lastChecked()).getTime()) / DAY) : 0
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  // biome-ignore lint/correctness/useExhaustiveDependencies: the dependency is there to run this again on every change of page
  useEffect(() => { setMenu(false); setSearch(false) }, [route])
  const nav = sections()
  const request = hasPlace() ? <a className="sm-btn sm-btn--blue sm-request" href={REQUEST.href} aria-current={route === 'prashaj' ? 'page' : undefined}>{t(REQUEST.label)}</a> : null
  // the footer: the check, the project, the legal pages
  // where no place is open, the plain pages of all places: the links by which search engines find them
  const plain: Link[] = MODE === 'area' ? sorted(PLACES, lang).flatMap((p) => { const href = p.load && plainPage(p.slug, lang); return href ? [{ href, label: p.name }] : [] }) : []
  const check: Link[] = plain.length ? plain : [...nav.filter((n) => n.id !== 'za'), ...(hasPlace() ? [REQUEST] : [])]
  const project: Link[] = [
    { href: '#/za-proektot', label: { mk: 'Што е ова', en: 'What this is' } },
    { href: '#/za-proektot/metod', label: { mk: 'Како е проверено', en: 'How it was checked' } },
    ...(hasPlace() && TOWN.changes ? [{ href: '#/za-proektot/promeni', label: { mk: 'Што се промени', en: 'What changed' } }] : []),
    ...(hasPlace() && TOWN.findings ? [{ href: '#/za-proektot/podatoci', label: { mk: 'Податоци', en: 'Data' } }] : []),
    { href: '#/za-proektot/vo-vashiot-grad', label: { mk: 'Направете го во вашиот град', en: 'Do it in your town' } },
    { href: '#/za-proektot/otvoren-kod', label: { mk: 'Отворен код', en: 'Open source' } },
  ]
  const legal: Link[] = [
    { href: '#/privatnost', label: { mk: 'Приватност и услови', en: 'Privacy and terms' } },
    { href: '#/pristapnost', label: { mk: 'Пристапност', en: 'Accessibility' } },
  ]
  // with several places the name beside the mark is the area's, and leads to the list of places
  const siteName = MULTI ? AREA.name : TOWN.name
  const toTop = MULTI ? { 'data-area': true } : {}
  return (
    <>
      <a className="utrecht-skip-link k-skip" href="#main" onClick={(e) => { e.preventDefault(); const m = document.getElementById('main'); if (m) { m.setAttribute('tabindex', '-1'); m.focus(); m.scrollIntoView() } }}>{t({ mk: 'Прескокнете до содржината', en: 'Skip to content' })}</a>
      {age > STALE_DAYS && (
        <div className="k-strip k-strip--warn" role="region" aria-label={t({ mk: 'Предупредување', en: 'Warning' })}>
          <div className="k-container k-strip__in">
            <NlIcon name="exclamation-triangle" size="md" />
            <span><strong>{t({ mk: 'Не се одржува.', en: 'Not maintained.' })}</strong>{' '}{t({ mk: `Последна проверка: ${longDate(lastChecked(), lang)}. Пред да се потпрете на некој факт, проверете го.`, en: `Last checked: ${longDate(lastChecked(), lang)}. Check each fact before relying on it.` })}</span>
          </div>
        </div>
      )}
      <div className="sm-top">
      <header className="sm-header">
        <div className="k-container sm-header__in">
          <a className="sm-logo" href={kiosk ? undefined : '#/'} {...toTop}><Logo />{t(siteName)}</a>
          {!kiosk && (
            <nav className="sm-nav" aria-label={t({ mk: 'Главно мени', en: 'Main menu' })}>
              <ul>{nav.map((n) => <li key={n.id}><a href={n.href} aria-current={currentIn(n, route)} {...toArea(n)}>{t(n.label)}</a></li>)}</ul>
            </nav>
          )}
          {!kiosk && request}
          <div className="sm-header__tools">
            {!kiosk && <button type="button" className="sm-btn sm-btn--line sm-btn--search" onClick={() => setSearch(true)} aria-haspopup="dialog" aria-label={t({ mk: 'Пребарајте', en: 'Search' })} title={t({ mk: 'Пребарајте', en: 'Search' })}><NlIcon name="search" size="md" /></button>}
            <LangSwitch />
            {/* the menu holds a municipality’s sections: with none open there is nothing to put in it, and the language switch takes its place */}
            {!kiosk && hasPlace() && <button type="button" className="sm-btn sm-btn--blue sm-btn--icon sm-btn--menu" onClick={() => setMenu(true)} aria-haspopup="dialog" aria-label={t({ mk: 'Мени', en: 'Menu' })}><NlIcon name="menu" size="md" /></button>}
          </div>
        </div>
      </header>
      {!kiosk && <PlaceBar route={route} />}
      </div>
      <main id="main" className="site-main">{children}</main>
      <footer className="sm-footer">
        <div className="k-container sm-footer__in">
          <div className="sm-footer__about">
            <p className="sm-logo"><Logo />{t(siteName)}</p>
            <h2>{t({ mk: 'Независно и неофицијално', en: 'Independent and unofficial' })}</h2>
            <p>{t(MULTI ? { mk: `Независна и неофицијална проверка на тоа колку ${AREA.scope.mk} му служат на обичниот граѓанин. Направена така што секој град може да ја копира.`, en: `An independent, unofficial check of how ${AREA.scope.en} treat an ordinary citizen. Made to be copied by any other city or town.` } : BRAND.tagline)}</p>
            <CorrectionsLine />
            <p>{t({ mk: 'Секој факт има извор и датум. Прототипите се примери за копирање, а не препораки.', en: 'Every fact has a source and a date. The prototype tools are examples to copy, not recommendations.' })}</p>
          </div>
          {!kiosk && (
            <>
              {([['f1', plain.length ? { mk: 'Сите наоди на една страница', en: 'All findings on one page' } : { mk: 'Проверката', en: 'The check' }, check], ['f2', { mk: 'За проектот', en: 'About the project' }, project], ['f3', { mk: 'Правно', en: 'Legal' }, legal]] as const).map(([id, head, links]) => (
                <nav key={id} aria-labelledby={id}><h2 id={id}>{t(head)}</h2><ul>{links.map((l) => <li key={l.href}><a href={l.href} {...toArea(l)}>{t(l.label)}</a></li>)}</ul></nav>
              ))}
            </>
          )}
        </div>
        <p className="k-container sm-footer__legal">© 2026{TOWN.checked ? t({ mk: `, состојба на ${longDate(lastChecked(), lang)}`, en: `, a snapshot of ${longDate(lastChecked(), lang)}` }) : ''}. {t(CODE_STATE)}</p>
      </footer>
      {!kiosk && <>{hasPlace() && <Menu open={menu} route={route} onClose={() => setMenu(false)} />}<Search open={search} onClose={() => setSearch(false)} /></>}
    </>
  )
}
