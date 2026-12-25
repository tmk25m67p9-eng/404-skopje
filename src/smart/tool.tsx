import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useT, type T } from '../i18n'
import { NlIcon } from '../ui/nl'

/** The parts every tool is built from: one card with a titled bar, numbered steps, disclosures, a short caution and a copy block. */

export function Calc({ title, aside, children, id }: { title: T; aside?: ReactNode; children: ReactNode; id: string }) {
  const t = useT()
  return (
    <section className="sm-calc" aria-labelledby={id}>
      <div className="sm-calc__head"><h2 id={id}>{t(title)}</h2>{aside}</div>
      <div className="sm-calc__body">{children}</div>
    </section>
  )
}

export function StepTitle({ n, children }: { n: number; children: ReactNode }) {
  return <><span className="sm-stepn" aria-hidden="true">{n}</span> <span>{children}</span></>
}

export function Disclosure({ title, children, open, lang }: { title: ReactNode; children: ReactNode; open?: boolean; lang?: string }) {
  return (
    <details className="sm-disc" open={open}>
      <summary lang={lang}><span>{title}</span><i aria-hidden="true" /></summary>
      <div className="sm-disc__body">{children}</div>
    </details>
  )
}

/** Something the reader must know before trusting what follows. Always in view, never folded away. */

/** The older way of copying, for pages opened without https and for browsers inside other apps: there the newer way is missing or refused. */
function copyTheOldWay(text: string): boolean {
  const back = document.activeElement
  const field = document.createElement('textarea')
  field.value = text
  field.readOnly = true // no keyboard on a phone
  field.style.cssText = 'position:fixed;inset:0 auto auto 0;opacity:0;font-size:16px'
  document.body.append(field)
  field.focus({ preventScroll: true })
  field.setSelectionRange(0, text.length)
  let ok = false
  try { ok = document.execCommand('copy') } catch { /* refused */ }
  field.remove()
  if (back instanceof HTMLElement) back.focus({ preventScroll: true })
  return ok
}

async function copyText(text: string): Promise<boolean> {
  try { if (navigator.clipboard) { await navigator.clipboard.writeText(text); return true } } catch { /* refused: the older way may still work */ }
  return copyTheOldWay(text)
}

/** A button that copies, and always says what happened: green with “Copied”, or that it did not work. */
export function CopyButton({ text, label, className = 'sm-btn--blue', disabled }: { text: string; label: T; className?: string; disabled?: boolean }) {
  const t = useT()
  const [state, setState] = useState<'' | 'done' | 'failed'>('')
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const copy = async () => {
    const ok = await copyText(text)
    setState(ok ? 'done' : 'failed')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState(''), ok ? 2500 : 6000)
  }
  return (
    <button type="button" className={`sm-btn ${state === 'done' ? `${className} sm-btn--done` : className}`} disabled={disabled} onClick={copy}>
      <span aria-live="polite">{state === 'done' ? <>{t({ mk: 'Копирано', en: 'Copied' })} <NlIcon name="check" size="md" /></> : t(state === 'failed' ? { mk: 'Не успеа. Означете го текстот и копирајте го.', en: 'That did not work. Select the text and copy it.' } : label)}</span>
    </button>
  )
}

/** Text or commands to take away, with a copy button on its bar. */
export function CopyBlock({ text, label, code, lang }: { text: string; label: ReactNode; code?: boolean; lang?: string }) {
  return (
    <div className={`sm-copy${code ? ' sm-copy--code' : ''}`}>
      <div className="sm-copy__bar"><span>{label}</span><CopyButton text={text} label={{ mk: 'Копирајте', en: 'Copy' }} className={code ? 'sm-btn--green' : 'sm-btn--blue'} /></div>
      <pre tabIndex={0} lang={lang}>{text}</pre>
    </div>
  )
}

/** Scroll to a place on the same page without changing the address (the address is the page itself). */
export function jump(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
  el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}
