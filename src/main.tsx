import { createRoot } from 'react-dom/client'
import './styles/shared'
import './styles/home.css'
import './styles/consistent.css'
import './styles/buttons.css'
import { openPlace } from './town'
import { settle, splitHash, watchLinks } from './place'

document.documentElement.classList.add('voorbeeld-theme', 'k-theme')

async function start() {
  const first = settle(window.location.hash, undefined)
  if (first !== window.location.hash) history.replaceState(history.state, '', first)
  const here = splitHash(first).slug
  // registered before any page listens, so a page never draws an address that belongs to another place
  window.addEventListener('hashchange', (e) => {
    const next = settle(window.location.hash)
    if (next !== window.location.hash) { e.stopImmediatePropagation(); window.location.replace(next) }
    else if (splitHash(next).slug !== here) { e.stopImmediatePropagation(); window.location.reload() }
  }, true)
  await openPlace(here)
  watchLinks()
  // imported only now: pages read the open place's data as soon as they are loaded
  const { App } = await import('./App')
  createRoot(document.getElementById('root')!).render(<App />)
}
start()
