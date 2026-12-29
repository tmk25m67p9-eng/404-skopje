import { useEffect, useRef, useState } from 'react'
import { PageHead } from '../components/ui'
import { appOf, hasApp, screen, type OwnApp } from '../apps/links'
import type { AppDef } from '../apps/parts'
import { longDate, useT, type T } from '../i18n'
import { splitHash } from '../place'
import { Art } from '../smart/Art'
import { toolTitle } from '../tools'
import { TOWN } from '../town'
import { NlButton, NlIcon } from '../ui/nl'

/** Each tool's code, and with it the map, is downloaded only when that tool is opened. */
const LOAD: Record<OwnApp, () => Promise<AppDef>> = {
  popravi: () => import('../apps/popravi').then((m) => m.popravi),
  budzet: () => import('../apps/budget').then((m) => m.budget),
  hartija: () => import('../apps/paper').then((m) => m.paper),
  sovet: () => import('../apps/council').then((m) => m.council),
  vesti: () => import('../apps/news').then((m) => m.news),
  izvestaj: () => import('../apps/report').then((m) => m.report),
}
const loaded: Partial<Record<OwnApp, AppDef>> = {}

const TRAIL = { href: '#/kako-moze', label: { mk: 'Како може подобро', en: 'How it could be' } }

/** The screens of a tool: a row of white buttons under its title, one level below the site's menu. */
function Screens({ id, app, at }: { id: OwnApp; app: AppDef; at: string }) {
  const t = useT()
  const list = useRef<HTMLUListElement>(null)
  // on a phone the row scrolls sideways: keep the open screen in view
  // biome-ignore lint/correctness/useExhaustiveDependencies: the dependency is there to run this again on every change of screen
  useEffect(() => {
    const row = list.current, open = row?.querySelector('[aria-current]')
    if (row && open) row.scrollLeft += open.getBoundingClientRect().left - row.getBoundingClientRect().left - 12
  }, [at])
  return (
    <nav className="toolnav" data-keep-scroll aria-label={t({ mk: `Екрани на алатката „${toolTitle(id).mk}“`, en: `Screens of the tool “${toolTitle(id).en}”` })}>
      <ul ref={list}>
        {app.views.filter((v) => !v.within).map((v) => (
          <li key={v.id}><a href={screen(id, v.id)} aria-current={v.id === at ? 'page' : app.views.some((x) => x.id === at && x.within === v.id) ? 'true' : undefined}>{v.icon && <NlIcon name={v.icon} size="md" />} {t(v.label)}</a></li>
        ))}
      </ul>
    </nav>
  )
}

/** A prototype tool inside the open place: #/kako-moze/<tool>/<screen>. The first screen needs no name in the address. */
export function ToolPage() {
  const t = useT()
  const [, redraw] = useState(0)
  const [failed, setFailed] = useState(false)
  // the address is read while drawing, never kept: a report (?id=) changes it without changing the page
  useEffect(() => { const on = () => redraw((n) => n + 1); window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on) }, [])
  const { page, rest } = splitHash(window.location.hash)
  const id = appOf(page), here = !!id && hasApp(id), app = id && loaded[id]
  useEffect(() => {
    if (!id || !here || loaded[id]) return
    let live = true
    setFailed(false)
    LOAD[id]().then((a) => { loaded[id] = a; if (live) redraw((n) => n + 1) }, () => live && setFailed(true))
    return () => { live = false }
  }, [id, here])
  const view = app?.views.find((v) => v.id === page.split('/')[2]) ?? app?.views[0]
  // a link inside a screen is gone once it is followed: the keyboard and the screen reader go on from the new screen, not from the top of the page
  const section = useRef<HTMLElement>(null), last = useRef(rest)
  useEffect(() => {
    if (last.current === rest) return
    last.current = rest
    if (!document.activeElement || document.activeElement === document.body) section.current?.focus({ preventScroll: true })
  }, [rest])

  if (!id || !here) {
    return (
      <div className="k-container page">
        <PageHead trail={[TRAIL, { label: id ? toolTitle(id) : TRAIL.label }]} title={{ mk: 'Оваа алатка моментално не е достапна', en: 'This tool is not available at the moment' }} />
        <p><a href={TRAIL.href}>{t({ mk: '← Сите алатки', en: '← All the tools' })}</a></p>
      </div>
    )
  }
  const name = toolTitle(id)
  const own = (l: 'mk' | 'en') => (view && view.title[l] !== name[l] ? `${view.title[l]} · ` : '') + name[l]
  const docTitle: T = { mk: `${own('mk')} (алатка прототип)`, en: `${own('en')} (prototype tool)` }
  return (
    <>
      <div className="k-container page toolpage">
        <PageHead
          trail={[TRAIL, { label: name }]}
          title={name}
          docTitle={docTitle}
          art={<Art id={id} />}
          intro={app?.about}
          label={<p className="toollabel"><NlIcon name="exclamation-triangle" size="md" /><span><strong>{t({ mk: 'Алатка прототип.', en: 'Prototype tool.' })}</strong> {t({ mk: 'Ова не е официјална услуга и ништо не се испраќа.', en: 'This is not an official service and nothing is sent.' })}</span></p>}
        />
        {app && view && <Screens id={id} app={app} at={view.id} />}
        {!app && !failed && <p role="status">{t({ mk: 'Се вчитува…', en: 'Loading…' })}</p>}
        {failed && <div role="alert"><p>{t({ mk: 'Алатката не се вчита. Проверете ја врската и обидете се повторно.', en: 'The tool did not load. Check your connection and try again.' })}</p><NlButton onClick={() => window.location.reload()}>{t({ mk: 'Обидете се повторно', en: 'Try again' })}</NlButton></div>}
      </div>
      {app && view && (
        <section ref={section} tabIndex={-1} aria-label={t(view.title)} className={`k-container app app--${id}`} key={`${id}/${view.id}?${rest.split('?')[1] ?? ''}`}>
          {(t(view.title) !== t(name) || view.lead) && (
            <div className="app__title">
              {t(view.title) !== t(name) && <h2>{t(view.title)}</h2>}
              {view.lead && <p>{t(view.lead)}</p>}
            </div>
          )}
          <div className="app__body"><view.Page /></div>
          <p className="app__source">{t({ mk: `Направено од јавни материјали, со состојба на ${longDate(TOWN.checked, 'mk')}.`, en: `Made from public material, as of ${longDate(TOWN.checked, 'en')}.` })} {t({ mk: 'Извор:', en: 'Source:' })} <a href={app.source.href} target="_blank" rel="noreferrer">{t(app.source.label)}</a> · <a href={TRAIL.href}>{t({ mk: 'Другите алатки', en: 'The other tools' })}</a></p>
        </section>
      )}
    </>
  )
}
