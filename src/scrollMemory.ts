/**
 * Where the page stands after an address changes: a new page starts at the top, back and forward return to the earlier position,
 * a link to a part of a page goes to that part. `draw` puts the page of the current address on screen. Returns a function that ends it.
 */
export function rememberScroll(draw: () => void) {
  // "#/problemi#404" means the page "problemi", scrolled to the element with id "404".
  // Retries for two seconds because the page may still be drawing; also runs once on load, for a link opened in a fresh tab.
  const toFragment = () => {
    const frag = window.location.hash.split('#')[2]
    if (!frag) return false
    let tries = 0
    const tick = () => {
      const el = document.getElementById(frag)
      if (el) el.scrollIntoView()
      else if (++tries < 10) window.setTimeout(tick, 200)
    }
    window.setTimeout(tick, 100)
    return true
  }
  // Scroll memory. Every history entry gets an id (kept in history.state). The scroll position is saved per id; going back or forward
  // lands on another entry that already has an id, so its position is restored. Anything else is a new visit and starts at the top.
  // The entry also notes its address: a browser may hand a new entry the previous one's state, and going to another place reloads
  // the page (main.tsx), so an id counts only for the address it was given to.
  const SK = 'sa-scroll'
  const read = (): Record<string, number> => { try { return JSON.parse(sessionStorage.getItem(SK) || '{}') } catch { return {} } }
  const write = (m: Record<string, number>) => { try { sessionStorage.setItem(SK, JSON.stringify(m)) } catch { /* private mode */ } }
  const sid = (): string | null => (history.state && history.state.at === window.location.hash && typeof history.state.sid === 'string' ? history.state.sid : null)
  const stamp = () => { const id = Math.random().toString(36).slice(2, 10); history.replaceState({ ...(history.state ?? {}), sid: id, at: window.location.hash }, ''); return id }
  let here = sid() // the id of the entry on screen
  let followedAt = 0 // when a link inside the site was last pressed
  let keep: { y: number; top: number } | null = null // the pressed link was a tab between sibling pages ([data-keep-scroll])
  let timer = 0
  let run = 0 // the restore in progress; raising it stops that restore
  let hold = false // while a position is being restored the page is short and the browser clamps the scroll to 0: do not save that
  const stop = () => { run += 1; hold = false }
  const saveNow = () => { if (hold) return; const id = sid(); if (id && id === here) { const m = read(); m[id] = window.scrollY; write(m) } }
  const save = () => { window.clearTimeout(timer); timer = window.setTimeout(saveNow, 120) }
  const onClick = (e: Event) => {
    saveNow() // a quick click right after scrolling must not lose the position
    stop()
    const link = (e.target as Element | null)?.closest?.('a[href^="#"]')
    const tabs = link?.closest('[data-keep-scroll]')
    keep = tabs ? { y: window.scrollY, top: tabs.getBoundingClientRect().top } : null
    if (link) followedAt = Date.now()
    // a link to the address already open changes nothing, so the browser stays silent: go to its part of the page, or to the top
    const m = e as MouseEvent
    if (link && !tabs && !(m.metaKey || m.ctrlKey || m.shiftKey || m.altKey) && link.getAttribute('href') === window.location.hash && !toFragment()) toTop()
  }
  const restore = (y: number) => {
    stop()
    const mine = run
    let tries = 0
    hold = true
    const tick = () => {
      if (mine !== run) return // the reader has moved on: never drag a later page to this position
      window.scrollTo(0, y)
      // The page may still be drawing or loading data: keep trying until it is tall enough to reach the saved position.
      if (Math.abs(window.scrollY - y) > 2 && ++tries < 25) window.setTimeout(tick, 100)
      else window.setTimeout(() => { if (mine === run) hold = false }, 200)
    }
    window.setTimeout(tick, 60)
  }
  // to the top now, and again once the new page is drawn (some browsers move the view after the address changes)
  const toTop = () => { stop(); const mine = run; window.scrollTo(0, 0); requestAnimationFrame(() => requestAnimationFrame(() => { if (mine === run) window.scrollTo(0, 0) })) }
  // from one tab to its sibling page the view stays put: the row of tabs is left where it was on screen (the pages' headings differ
  // in height), and a view at the very top stays at the top. Done in the frame the new page is first drawn, so nothing jumps.
  const stay = ({ y, top }: { y: number; top: number }) => {
    stop(); const mine = run
    const put = () => {
      if (mine !== run) return
      const tabs = document.querySelector('[data-keep-scroll]')
      window.scrollTo(0, y && tabs ? Math.max(0, tabs.getBoundingClientRect().top + window.scrollY - top) : y)
    }
    requestAnimationFrame(() => { put(); requestAnimationFrame(put) })
  }
  try { history.scrollRestoration = 'manual' } catch { /* old browser */ }
  if (!here) { here = stamp(); toFragment() }
  else { const y = read()[here]; if (y) restore(y); else toFragment() }
  const on = () => {
    draw()
    window.clearTimeout(timer) // a position still waiting to be saved belongs to the page being left
    const known = sid()
    const followed = Date.now() - followedAt < 800
    followedAt = 0
    const kept = followed ? keep : null
    keep = null
    if (known && known !== here && !followed) { here = known; restore(read()[known] ?? 0); return }
    // a pressed link, or an entry without an id of its own (even if the browser handed it the previous page's): a new visit
    here = stamp()
    const m = read(); m[here] = 0; write(m)
    if (toFragment()) stop(); else if (kept) stay(kept); else toTop()
  }
  // as soon as the reader scrolls, taps or types, a restore in progress gives way
  const takeOver = ['wheel', 'touchstart', 'keydown'] as const
  takeOver.forEach((n) => window.addEventListener(n, stop, { passive: true }))
  window.addEventListener('scroll', save, { passive: true })
  document.addEventListener('click', onClick, true)
  window.addEventListener('hashchange', on)
  return () => {
    stop()
    takeOver.forEach((n) => window.removeEventListener(n, stop))
    window.removeEventListener('hashchange', on)
    window.removeEventListener('scroll', save)
    document.removeEventListener('click', onClick, true)
  }
}
