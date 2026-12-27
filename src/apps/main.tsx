import { createRoot } from 'react-dom/client'
import '../styles/shared'
import './apps.css'
import './smart-apps.css'
import '../styles/consistent.css'
import '../styles/buttons.css'
import type { AppDef } from './Frame'
import type { OwnApp } from './links'
import { firstLang } from '../i18n'
import { MODE, MULTI, TOWN, openPlace } from '../town'

// each app is loaded only on its own page, and only when this town has its data and has not switched it off
const LOAD: Record<OwnApp, () => Promise<AppDef>> = {
  popravi: () => import('./popravi').then((m) => m.popravi),
  budzet: () => import('./budget').then((m) => m.budget),
  hartija: () => import('./paper').then((m) => m.paper),
  sovet: () => import('./council').then((m) => m.council),
  vesti: () => import('./news').then((m) => m.news),
  izvestaj: () => import('./report').then((m) => m.report),
}

document.documentElement.classList.add('voorbeeld-theme', 'k-theme')
const id = document.body.dataset.app as OwnApp
const root = createRoot(document.getElementById('root')!)
// with several places the address names the town: apps/budzet/?m=karpos
const slug = new URLSearchParams(window.location.search).get('m') ?? undefined
/** A tool's address where there is no such tool. Says so for a place with no published findings. */
function Unavailable({ back }: { back: string }) {
  const en = firstLang() === 'en'
  document.documentElement.lang = en ? 'en' : 'mk'
  const title = en ? 'This tool is not available at the moment.' : 'Оваа алатка моментално не е достапна.'
  document.title = `${title} · 404`
  return (
    <main style={{ padding: '2rem' }}>
      <h1>{title}</h1>
      {MODE === 'unchecked' && <p>{en ? `No findings are published yet for the ${TOWN.fullName.en}.` : `За ${TOWN.fullName.mk} уште нема објавени наоди.`}</p>}
      <p><a href={back}>{en ? '← Back' : '← Назад'}</a></p>
    </main>
  )
}

async function start() {
  await openPlace(slug)
  // imported only now: the apps read the town's data as soon as they are loaded
  const [{ hasApp }, { Frame }, { linkHref }] = await Promise.all([import('./links'), import('./Frame'), import('../place')])
  const app = LOAD[id] && hasApp(id) ? await LOAD[id]() : null
  if (app) root.render(<Frame app={app} />)
  else root.render(<Unavailable back={`../../${MULTI ? linkHref(MODE === 'unchecked' ? '#/' : '#/kako-moze') : '#/kako-moze'}`} />)
}
start()
