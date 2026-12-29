import { useState, type ReactElement, type ReactNode } from 'react'
import type { T } from '../i18n'
import { TOWN } from '../town'
import './apps.css'
import './smart-apps.css'

export { screen } from './links'

/** One screen of a tool: #/kako-moze/<tool>/<id>. `within`: not a button of its own, but opened from the button with that id; every other screen has an icon. */
export type View = { id: string; label: T; title: T; lead?: T; Page: () => ReactElement } & ({ icon: string; within?: undefined } | { within: string; icon?: undefined })
/** `about`: the paragraph under the tool's title, what it is for and what it does better. It holds in every place that has the tool, or changes with its data. */
export type AppDef = { about: T; views: View[]; source: { label: T; href: string } }

/** A value kept on this device only (votes, a trial application, chosen topics). Nothing leaves the browser. */
export function useStored<V>(key: string, initial: V): [V, (v: V) => void] {
  const full = `sa-app-${TOWN.slug}-${key}`
  const [value, set] = useState<V>(() => { try { const s = localStorage.getItem(full); return s ? (JSON.parse(s) as V) : initial } catch { return initial } })
  return [value, (v: V) => { set(v); try { localStorage.setItem(full, JSON.stringify(v)) } catch { /* private mode */ } }]
}

/* ---------- small pieces the tools share ---------- */
export function Figures({ items }: { items: { n: ReactNode; label: string }[] }) {
  return <ul className="figures">{items.map((f, i) => <li key={i}><strong>{f.n}</strong><span>{f.label}</span></li>)}</ul>
}

export function Chips<V extends string>({ label, options, value, onChange }: { label: string; options: { v: V; l: string }[]; value: V; onChange: (v: V) => void }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {options.map((o) => <button key={o.v} type="button" aria-pressed={value === o.v} onClick={() => onChange(o.v)}>{o.l}</button>)}
    </div>
  )
}

export function Bar({ name, value, share, tone }: { name: ReactNode; value: ReactNode; share: number; tone?: 'alt' }) {
  return (
    <div className={`abar${tone ? ' abar--alt' : ''}`}>
      <span className="abar__name">{name}</span>
      <span className="abar__value">{value}</span>
      <span className="abar__track" aria-hidden="true"><span style={{ width: `${Math.max(0.6, Math.min(100, share * 100))}%` }} /></span>
    </div>
  )
}

export function Search({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="field">{label}
      <input className="utrecht-textbox utrecht-textbox--html-input" type="search" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  )
}

