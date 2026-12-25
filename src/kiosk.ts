import { useEffect } from 'react'

const IDLE_MS = 120_000
const FLAG = 'sa-kiosk'

/** Kiosk mode starts with ?kiosk=1 and holds until the tab is closed: a prototype tool is a page of its own, whose address does not say it. */
export function isKiosk(): boolean {
  const asked = new URLSearchParams(window.location.search).has('kiosk')
  try {
    if (asked) sessionStorage.setItem(FLAG, '1')
    return asked || sessionStorage.getItem(FLAG) === '1'
  } catch { return asked }
}

/** Forgets what a visitor typed or chose; the prototype tools keep it under "sa-app-" (useStored in src/apps/Frame.tsx). */
function forgetVisitor() {
  try {
    sessionStorage.clear()
    sessionStorage.setItem(FLAG, '1')
    for (const key of Object.keys(localStorage)) if (key.startsWith('sa-app-')) localStorage.removeItem(key)
  } catch { /* private mode */ }
}

/** An idle tablet on display forgets the last visitor and starts again. */
export function useKioskReset(kiosk: boolean) {
  useEffect(() => {
    if (!kiosk) return
    let timer = 0
    const restart = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => { forgetVisitor(); window.location.reload() }, IDLE_MS)
    }
    const events = ['pointerdown', 'keydown', 'scroll', 'touchstart']
    for (const e of events) window.addEventListener(e, restart, { passive: true })
    restart()
    return () => { window.clearTimeout(timer); for (const e of events) window.removeEventListener(e, restart) }
  }, [kiosk])
}
