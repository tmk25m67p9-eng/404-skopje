import { useEffect, useRef, useState } from 'react'
import { useLang, useT } from '../i18n'
import { AREA, MULTI, TOWN, hasPlace } from '../town'
import { NlIcon } from '../ui/nl'
import { REQUEST, sections, toArea } from './nav'
import { Logo } from './Logo'

/** МК / EN. In the header on wide screens; on narrow ones in the menu bar. */
export function LangSwitch() {
  const t = useT()
  const { lang, setLang } = useLang()
  return (
    <div className="k-lang" role="group" aria-label={t({ mk: 'Јазик', en: 'Language' })}>
      {(['mk', 'en'] as const).map((l) => (
        <button key={l} type="button" className="k-lang__btn" aria-pressed={lang === l} onClick={() => setLang(l)}>{l === 'mk' ? 'МК' : 'EN'}</button>
      ))}
    </div>
  )
}

/** The full-screen menu: the sections in large type; choosing one shows its pages beside it (in its place on a phone). */
export function Menu({ open, route, onClose }: { open: boolean; route: string; onClose: () => void }) {
  const t = useT()
  const ref = useRef<HTMLDialogElement>(null)
  const all = sections()
  const [at, setAt] = useState<string | null>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) { setAt(null); d.showModal() }
    if (!open && d.open) d.close()
  }, [open])
  const current = all.find((s) => s.id === at)
  const outside = (href: string) => /^https?:/.test(href)
  return (
    <dialog ref={ref} className="sm-menu" aria-label={t({ mk: 'Мени', en: 'Menu' })} onClose={onClose}>
      <div className="sm-menu__bar">
        <a href="#/" onClick={onClose} className="sm-logo sm-logo--light" {...(MULTI ? { 'data-area': true } : {})}><Logo />{t(MULTI ? AREA.name : TOWN.name)}</a>
        <div className="sm-menu__tools">
          <LangSwitch />
          <button type="button" className="sm-btn sm-btn--blue sm-btn--icon" onClick={onClose} aria-label={t({ mk: 'Затворете го менито', en: 'Close the menu' })}><NlIcon name="x" size="md" /></button>
        </div>
      </div>
      <div className={`sm-menu__body${current ? ' sm-menu__body--deep' : ''}`}>
        <nav className="sm-menu__main" aria-label={t({ mk: 'Главно мени', en: 'Main menu' })}>
          <ul>
            {all.map((s) => (
              <li key={s.id}>
                <button type="button" aria-expanded={at === s.id} aria-controls="sm-sub" className={s.routes.includes(route) ? 'is-here' : ''} onClick={() => setAt(at === s.id ? null : s.id)}>
                  {t(s.label)} <NlIcon name="arrow-right" size="md" />
                </button>
              </li>
            ))}
          </ul>
          {hasPlace() && <a className="sm-btn sm-btn--blue sm-menu__request" href={REQUEST.href} onClick={onClose} aria-current={route === 'prashaj' ? 'page' : undefined}>{t(REQUEST.label)}</a>}
          <ul className="sm-menu__small">
            <li><a href="#/" onClick={onClose}>{t({ mk: 'Почетна', en: 'Home' })}</a></li>
            <li><a href="#/pristapnost" onClick={onClose}>{t({ mk: 'Пристапност', en: 'Accessibility' })}</a></li>
            <li><a href="#/privatnost" onClick={onClose}>{t({ mk: 'Приватност и услови', en: 'Privacy and terms' })}</a></li>
          </ul>
        </nav>
        <div id="sm-sub" className="sm-menu__sub">
          {current && (
            <>
              <button type="button" className="sm-menu__back" onClick={() => setAt(null)}><NlIcon name="arrow-left" size="md" /> {t({ mk: 'Назад', en: 'Back' })}</button>
              <p className="sm-menu__all"><a href={current.href} onClick={onClose} {...toArea(current)}>{t(current.label)} <span aria-hidden="true">→</span></a></p>
              <ul>
                {current.links.map((l) => (
                  <li key={l.href}><a href={l.href} onClick={onClose} {...(outside(l.href) ? { target: '_blank', rel: 'noreferrer' } : {})}>{t(l.label)}{outside(l.href) ? ' ↗' : ''}</a></li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </dialog>
  )
}
