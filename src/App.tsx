import { useEffect, useState } from 'react'
import { BRAND } from './brand'
import { AboutNav, isAboutRoute } from './components/AboutNav'
import { Shell } from './components/Shell'
import { LangContext, useChosenLang } from './i18n'
import { isKiosk } from './kiosk'
import { redirected } from './oldAddresses'
import { NotFound } from './pages/NotFound'
import { Unchecked } from './pages/Unchecked'
import { OF_A_PLACE, splitHash } from './place'
import { PAGES } from './routes'
import { rememberScroll } from './scrollMemory'
import { MODE, TOWN } from './town'

function readRoute() {
  const to = redirected(window.location.hash)
  if (to) window.location.replace(to)
  return splitHash(window.location.hash).page
}

export function App() {
  const [route, setRoute] = useState(readRoute)
  const [lang, setLang] = useChosenLang()
  const [kiosk] = useState(isKiosk)

  useEffect(() => rememberScroll(() => setRoute(readRoute())), [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.body.classList.toggle('is-kiosk', kiosk)
  }, [lang, kiosk])

  // One source for the browser title: the heading of the page on screen. Watching the page (not a timer) means a page that draws
  // late, or changes only its view or language, can never keep the title of the one before it.
  useEffect(() => {
    const base = `${BRAND.name[lang]} ${TOWN.name[lang]}`
    const set = () => {
      const h = document.querySelector('main h1')
      const txt = h?.getAttribute('data-doc-title') || h?.textContent?.trim()
      const next = txt ? `${txt} · ${base}` : base
      if (document.title !== next) document.title = next
    }
    const main = document.querySelector('main')
    const watch = new MutationObserver(set)
    if (main) watch.observe(main, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['data-doc-title'] })
    set()
    return () => watch.disconnect()
  }, [lang])

  // a place that is not checked says so at every address that would hold its data, instead of "not found"
  const Page = PAGES[route] || (MODE === 'unchecked' && OF_A_PLACE.includes(route) ? Unchecked : NotFound)
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <Shell kiosk={kiosk}>
        {isAboutRoute(route) && PAGES[route] ? (
          <div className="k-container aboutwrap"><AboutNav route={route} /><div className="aboutwrap__body"><Page /></div></div>
        ) : <Page />}
      </Shell>
    </LangContext.Provider>
  )
}
