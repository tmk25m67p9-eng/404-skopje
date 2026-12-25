import { CODE_STATE } from '../code'
import { isKiosk, useKioskReset } from '../kiosk'
import { useEffect, useState, type ReactElement, type ReactNode } from 'react'
import { LangContext, longDate, useChosenLang, type T } from '../i18n'
import { TOWN } from '../town'
import { linkHref } from '../place'
import { NlIcon } from '../ui/nl'
import { Logo } from '../smart/Logo'
import { Art } from '../smart/Art'

/** One screen of an app. The address is #<id>, so every screen can be linked to and the back button works. */
export type View = { id: string; hidden?: boolean; label: T; icon: string; title: T; lead?: T; Page: () => ReactElement }
export type AppDef = { id: string; icon: string; name: T; views: View[]; source: { label: T; href: string } }

/** The address of a page of the 404 site, from inside an app (apps/<id>/). */
export const site = (hash: string) => `../../${linkHref(hash)}`

/** A value kept on this device only (votes, a trial application, chosen topics). Nothing leaves the browser. */
export function useStored<V>(key: string, initial: V): [V, (v: V) => void] {
  const full = `sa-app-${TOWN.slug}-${key}`
  const [value, set] = useState<V>(() => { try { const s = localStorage.getItem(full); return s ? (JSON.parse(s) as V) : initial } catch { return initial } })
  return [value, (v: V) => { set(v); try { localStorage.setItem(full, JSON.stringify(v)) } catch { /* private mode */ } }]
}

export function Frame({ app }: { app: AppDef }) {
  const [kiosk] = useState(isKiosk)
  useKioskReset(kiosk)
  const [lang, setLang] = useChosenLang()
  const find = () => app.views.find((v) => v.id === window.location.hash.slice(1).split('/')[0])
  const [at, setAt] = useState(() => ({ view: find() ?? app.views[0], hash: window.location.hash }))
  const view = at.view
  const t = (s: T) => s[lang]
  // biome-ignore lint/correctness/useExhaustiveDependencies: find() depends only on app, and the dependencies say so on purpose
  useEffect(() => {
    const on = () => {
      const next = find()
      if (!next) return
      setAt({ view: next, hash: window.location.hash })
      window.scrollTo(0, 0)
      requestAnimationFrame(() => document.getElementById('view-h')?.focus({ preventScroll: true }))
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [app])
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = `${view.title[lang]} · ${app.name[lang]} (${lang === 'mk' ? 'алатка прототип' : 'prototype tool'})`
  }, [lang, view, app])
  // on a phone the tabs scroll sideways: keep the current one in view
  // biome-ignore lint/correctness/useExhaustiveDependencies: find() depends only on app, and the dependencies say so on purpose
  useEffect(() => {
    const bar = document.querySelector<HTMLElement>('.app__tabs ul'), cur = bar?.querySelector<HTMLElement>('[aria-current="page"]')
    if (bar && cur) bar.scrollLeft += cur.getBoundingClientRect().left - bar.getBoundingClientRect().left - 12
  }, [view])
  const { Page } = view
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className={`app app--${app.id}`}>
        <a className="utrecht-skip-link k-skip" href="#view-h" onClick={(e) => { e.preventDefault(); document.getElementById('view-h')?.focus() }}>{t({ mk: 'Прескокнете до содржината', en: 'Skip to content' })}</a>
        <div className="app__band" role="region" aria-label={t({ mk: 'Известување', en: 'Notice' })}>
          <div className="app__wrap"><p><strong>{t({ mk: 'Алатка прототип.', en: 'Prototype tool.' })}</strong> {t({ mk: `Ова не е официјална услуга. Алатката е направена од јавни материјали, со состојба на ${longDate(TOWN.checked, 'mk')}. Ништо не се испраќа.`, en: `Not an official service. Made from public material, as of ${longDate(TOWN.checked, 'en')}. Nothing is sent.` })} <a href={site('#/kako-moze')}>{t({ mk: 'Сите алатки →', en: 'All the tools →' })}</a></p></div>
        </div>
        <header className="app__head">
          <div className="app__wrap app__headrow">
            <a className="sm-logo app__home" href={site('#/')} aria-label={t({ mk: `404 ${TOWN.name.mk}: назад на сајтот`, en: `404 ${TOWN.name.en}: back to the site` })}><Logo /></a>
            <a className="app__brand" href={`#${app.views[0].id}`}>
              <span><strong>{t(app.name)}</strong><small>{t(TOWN.name)} · {t({ mk: 'алатка прототип', en: 'prototype tool' })}</small></span>
            </a>
            <div className="k-lang" role="group" aria-label={t({ mk: 'Јазик', en: 'Language' })}>
              {(['mk', 'en'] as const).map((l) => <button key={l} type="button" className="k-lang__btn" aria-pressed={lang === l} onClick={() => setLang(l)}>{l === 'mk' ? 'МК' : 'EN'}</button>)}
            </div>
          </div>
        </header>
        <nav className="app__tabs" aria-label={t({ mk: 'Екрани', en: 'Screens' })}>
          <ul className="app__wrap">
            {
              app.views
                .filter((v) => !v.hidden)
                .map((v) => (
                  <li key={v.id}>
                    <a href={`#${v.id}`} aria-current={v.id === view.id ? 'page' : undefined}>
                      <NlIcon name={v.icon} size="md" /> {t(v.label)}
                    </a>
                  </li>
                ))
            }
          </ul>
        </nav>
        <main className="app__main">
          <div className="app__title">
            <div className="app__wrap">
              <div className="app__titlebox">
                <div>
                  <h1 id="view-h" tabIndex={-1}>{t(view.title)}</h1>
                  {view.lead && <p>{t(view.lead)}</p>}
                </div>
                <Art id={app.id} />
              </div>
            </div>
          </div>
          <div className="app__wrap app__body" key={at.hash || view.id}><Page /></div>
        </main>
        <footer className="app__foot">
          <div className="app__wrap">
            <p>{t({ mk: 'Извор:', en: 'Source:' })} <a href={app.source.href} target="_blank" rel="noreferrer">{t(app.source.label)}</a></p>
            <p><a href={site('#/')}>{t({ mk: `← 404 ${TOWN.name.mk}`, en: `← 404 ${TOWN.name.en}` })}</a> · <a href={site('#/kako-moze')}>{t({ mk: 'Другите алатки', en: 'The other tools' })}</a></p>
            <p>{t({ mk: `Независно и неофицијално. Не е поврзано со ${TOWN.fullName.mk}.`, en: `Independent and unofficial. Not connected to the ${TOWN.fullName.en}.` })} {t(CODE_STATE)}</p>
          </div>
        </footer>
      </div>
    </LangContext.Provider>
  )
}

/* ---------- small pieces the apps share ---------- */
export function Figures({ items }: { items: { n: ReactNode; label: string }[] }) {
  return <ul className="figures">{items.map((f, i) => <li key={i}><strong>{f.n}</strong><span>{f.label}</span></li>)}</ul>
}

export function Chips<V extends string>({ label, options, value, onChange }: { label: string; options: { v: V; l: string }[]; value: V; onChange: (v: V) => void }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {options.map((o) => <button key={o.v} type="button" aria-pressed={value === o.v} onClick={() => onChange(o.v)}>{o.l}</button>)}
    </div>
  )
}

export function Bar({ name, value, share, tone }: { name: ReactNode; value: ReactNode; share: number; tone?: 'alt' }) {
  return (
    <div className={`abar${tone ? ' abar--alt' : ''}`}>
      <span className="abar__name">{name}</span>
      <span className="abar__value">{value}</span>
      <span className="abar__track" aria-hidden="true"><span style={{ width: `${Math.max(0.6, Math.min(100, share * 100))}%` }} /></span>
    </div>
  )
}

export function Search({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="field">{label}
      <input className="utrecht-textbox utrecht-textbox--html-input" type="search" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  )
}

