import { useLayoutEffect, useRef } from 'react'

/** When one step of a flow (or one page of a list) replaces another, bring its start to the top of the screen, under the
 *  fixed header, and move focus to its heading. Nothing happens on first load. */
export function useStepTop<E extends HTMLElement>(step: unknown) {
  const ref = useRef<E>(null)
  const last = useRef(step)
  useLayoutEffect(() => {
    if (Object.is(last.current, step)) return
    last.current = step
    const el = ref.current
    if (!el) return
    const head = document.querySelector<HTMLElement>('.app__head, .sm-top')
    window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - (head?.offsetHeight ?? 0) - 12))
    const h = el.querySelector<HTMLElement>('.flow__card h2') ?? el.querySelector<HTMLElement>('h2')
    h?.setAttribute('tabindex', '-1')
    h?.focus({ preventScroll: true })
  }, [step])
  return ref
}
