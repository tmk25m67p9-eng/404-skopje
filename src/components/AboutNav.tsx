import { useEffect, useRef, useState } from 'react'
import { NlIcon } from '../ui/nl'
import { useT, type T } from '../i18n'

/** The pages of "About the project": its own sub-navigation, shown only inside that section. `sideOnly`: left out of the section's links in the main menu, which lists those two on their own. */
export const ABOUT_LINKS: { route: string; icon: string; label: T; children?: { route: string; label: T }[]; sideOnly?: boolean }[] = [
  { route: 'za-proektot', icon: 'info-circle', label: { mk: 'Што е ова', en: 'What this is' } },
  { route: 'za-proektot/metod', icon: 'shield-check', label: { mk: 'Како е проверено', en: 'How it was checked' } },
  { route: 'za-proektot/promeni', icon: 'calendar-check', label: { mk: 'Што се промени', en: 'What changed' } },
  { route: 'za-proektot/podatoci', icon: 'file-text', label: { mk: 'Податоци', en: 'Data' } },
  { route: 'za-proektot/vo-vashiot-grad', icon: 'check-circle', label: { mk: 'Направете го во вашиот град', en: 'Do it in your town' }, children: [
    { route: 'za-proektot/vo-vashiot-grad/prirachnik', label: { mk: 'Прирачник', en: 'Playbook' } },
    { route: 'za-proektot/vo-vashiot-grad/komplet', label: { mk: 'Комплетот', en: 'The kit' } },
    { route: 'za-proektot/vo-vashiot-grad/obrasci', label: { mk: 'Обрасци', en: 'Templates' } },
  ] },
  { route: 'za-proektot/otvoren-kod', icon: 'code', label: { mk: 'Отворен код', en: 'Open source' } },
  { route: 'privatnost', icon: 'lock', sideOnly: true, label: { mk: 'Приватност и услови', en: 'Privacy and terms' } },
  { route: 'pristapnost', icon: 'person', sideOnly: true, label: { mk: 'Пристапност', en: 'Accessibility' } },
]
export const isAboutRoute = (route: string) => route.startsWith('za-proektot/') || ABOUT_LINKS.some((l) => l.route === route)
/** A page below one of the main items (the kit, the playbook, the templates) marks its parent. */
const isUnder = (route: string, parent: string) => route === parent || (parent !== 'za-proektot' && route.startsWith(`${parent}/`))

const WIDE = '(min-width: 960px)'
/** A side menu on a wide screen; on a phone one button that stays under the header and opens the same list over the page. */
export function AboutNav({ route }: { route: string }) {
  const t = useT()
  const [wide, setWide] = useState(() => window.matchMedia(WIDE).matches)
  const [open, setOpen] = useState(false)
  useEffect(() => { const m = window.matchMedia(WIDE); const on = () => setWide(m.matches); m.addEventListener('change', on); return () => m.removeEventListener('change', on) }, [])
  // biome-ignore lint/correctness/useExhaustiveDependencies: the dependency is there to run this again on every change of page
  useEffect(() => { setOpen(false) }, [route])
  const ref = useRef<HTMLElement>(null)
  // the open list lies over the page: Escape, or a press anywhere else, closes it
  useEffect(() => {
    if (wide || !open) return
    const press = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); ref.current?.querySelector('button')?.focus() } }
    document.addEventListener('pointerdown', press)
    document.addEventListener('keydown', key)
    return () => { document.removeEventListener('pointerdown', press); document.removeEventListener('keydown', key) }
  }, [wide, open])
  // the header above is taller when a long name takes two lines, so its height is measured; the style sheet has the usual one
  useEffect(() => {
    const top = document.querySelector('.sm-top'), wrap = ref.current?.parentElement
    if (!top || !wrap) return
    const watch = new ResizeObserver(() => wrap.style.setProperty('--about-top', `${top.getBoundingClientRect().height}px`))
    watch.observe(top)
    return () => watch.disconnect()
  }, [])
  const close = () => setOpen(false) // also for a link to the page already open, which changes no address
  const parent = ABOUT_LINKS.find((l) => isUnder(route, l.route))
  // the page on screen, which may be one listed under a main item
  const current = parent?.children?.find((c) => c.route === route) ?? parent
  return (
    <nav ref={ref} className="aboutnav" aria-label={t({ mk: 'За проектот: страници', en: 'About the project: pages' })}>
      {wide ? <p className="aboutnav__h" aria-hidden="true">{t({ mk: 'За проектот', en: 'About the project' })}</p> : (
        <button type="button" className="aboutnav__btn" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span><strong>{t({ mk: 'За проектот', en: 'About the project' })}</strong>{current ? `: ${t(current.label)}` : ''}</span>
          <NlIcon name="chevron-down" size="md" />
        </button>
      )}
      <ul className="aboutnav__list" hidden={!wide && !open}>
        {ABOUT_LINKS.map((l) => (
          <li key={l.route}>
            <a href={`#/${l.route}`} onClick={close} aria-current={l.route === route ? 'page' : isUnder(route, l.route) ? 'true' : undefined}><NlIcon name={l.icon} size="md" /><span>{t(l.label)}</span></a>
            {/* the pages under an item are listed while the reader is on it or on one of them, so it is clear where they are */}
            {l.children && isUnder(route, l.route) && (
              <ul className="aboutnav__sub">
                {l.children.map((c) => <li key={c.route}><a href={`#/${c.route}`} onClick={close} aria-current={c.route === route ? 'page' : undefined}><span>{t(c.label)}</span></a></li>)}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
