/**
 * Components on the NL Design System. Markup and class names are Utrecht's (@utrecht/component-library-css);
 * what Utrecht does not have (cards, steps, tooltip, pills) is built here from the same tokens and is kept small.
 * The API follows the names the pages already used, so a page reads the same, but nothing here is a web component.
 */
import { useLang, useT } from '../i18n'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import {
  Archive, ArrowLeft, ArrowRight, Ban, Bell, Building2, CalendarCheck, CalendarX, Camera, Captions, Check, ChevronDown, CircleAlert,
  CircleCheck, CircleHelp, CircleMinus, Code, Eye, EyeOff, FileText, FolderCheck, FolderMinus, GraduationCap, HandCoins, Info, KeyRound,
  Keyboard, Landmark, Languages, Laptop, Link, Link2Off, Lock, MailOpen, Menu, MessageSquareText, Printer, Scale, Search, Send, ShieldCheck,
  Signpost, TrendingUp, TriangleAlert, Truck, User, Video, Wrench, X,
  type LucideIcon,
} from 'lucide-react'
import { KIND, kindOfHref } from '../kinds'

/* ------------------------------------------------------------------ icons (Lucide, ISC licence) */
const ICONS: Record<string, LucideIcon> = {
  'arrow-right': ArrowRight, 'arrow-left': ArrowLeft, 'bank-fill': Landmark, 'calendar-check': CalendarCheck, 'calendar-x': CalendarX,
  'chat-left-text': MessageSquareText, 'check-circle': CircleCheck, 'check-circle-fill': CircleCheck, 'coins-hand': HandCoins,
  'dash-circle': CircleMinus, 'exclamation-circle': CircleAlert, 'exclamation-triangle': TriangleAlert, 'eye-slash-fill': EyeOff,
  'eye-slash': EyeOff, eye: Eye, 'file-pdf': FileText, 'file-text': FileText, 'folder-check': FolderCheck, 'folder-minus': FolderMinus,
  'info-circle': Info, 'mail-open': MailOpen, 'question-circle': CircleHelp, 'shield-check': ShieldCheck, 'signpost-split': Signpost,
  'slash-circle': Ban, 'link-slash': Link2Off, 'trend-up': TrendingUp, wrench: Wrench, code: Code, school: GraduationCap,
  'video-recorder': Video, camera: Camera, search: Search, send: Send, building: Building2, bell: Bell, person: User, laptop: Laptop,
  printer: Printer, lock: Lock, key: KeyRound, translate: Languages, link: Link, truck: Truck, archive: Archive, layers: Scale, menu: Menu,
  x: X, 'chevron-down': ChevronDown, check: Check, keyboard: Keyboard, captions: Captions,
}
/** The sizes of docs/STYLE-GUIDE.md: inside text, inside a control, heading a box (in its circle), a drawing. */
type IconSize = 'sm' | 'md' | 'lg' | 'art'
const SIZE: Record<IconSize, number> = { sm: 16, md: 20, lg: 22, art: 40 }
export function NlIcon({ name, size = 'md', className }: { name: string; size?: IconSize; className?: string }) {
  const Icon = ICONS[name] ?? Info
  return <Icon size={SIZE[size]} className={`k-icon k-icon--${size}${className ? ` ${className}` : ''}`} aria-hidden />
}

/* ------------------------------------------------------------------ helpers */
const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(' ')

/* ------------------------------------------------------------------ button, link */
type ButtonProps = {
  children: ReactNode; variant?: string; size?: string; tone?: string; fullWidth?: boolean; ariaLabel?: string; disabled?: boolean
  href?: string; target?: string; onClick?: () => void; type?: 'button' | 'submit'
}
export function NlButton({ children, variant = 'primary', size, href, onClick, target, tone, ariaLabel, type = 'button', fullWidth, disabled }: ButtonProps) {
  const cls = cx(
    'utrecht-button',
    variant === 'primary' ? 'utrecht-button--primary-action' : variant === 'ghost' ? 'utrecht-button--subtle' : 'utrecht-button--secondary-action',
    size === 'lg' && 'k-btn--lg',
    size === 'sm' && 'k-btn--sm',
    tone === 'fixed-light' && 'k-btn--on-dark',
    'k-btn',
    fullWidth && 'k-btn--full',
  )
  return href
    ? <a className={`${cls} utrecht-button--html-a`} href={href} target={target} rel={target === '_blank' ? 'noreferrer' : undefined} aria-label={ariaLabel}>{children}</a>
    : <button className={`${cls} utrecht-button--html-button`} type={type} onClick={onClick} disabled={disabled} aria-label={ariaLabel}>{children}</button>
}
/* ------------------------------------------------------------------ badge (a pill) */
export function NlBadge({ children, variant = 'neutral', outlined, className }: { children: ReactNode; variant?: string; outlined?: boolean; className?: string }) {
  const tone = variant === 'info' ? 'primary' : variant
  return <span className={cx('pill', `pill--${tone}`, !outlined && 'pill--solid', className)}>{children}</span>
}

/* ------------------------------------------------------------------ breadcrumb (Utrecht) */
export function NlBreadcrumb({ children, ariaLabel }: { children: ReactNode; ariaLabel?: string }) {
  return <nav className="utrecht-breadcrumb-nav" aria-label={ariaLabel}><ol className="utrecht-breadcrumb-nav__list">{children}</ol></nav>
}
/** A step of the path. Without an address it is the page on screen. `area`: the link leaves the open place (src/place.ts). */
export function NlBreadcrumbItem({ href, area, children }: { href?: string; area?: boolean; children: ReactNode }) {
  return (
    <li className="utrecht-breadcrumb-nav__item" aria-current={href ? undefined : 'page'}>
      {href
        ? <a href={href} data-area={area || undefined} className="utrecht-breadcrumb-nav__link utrecht-link">{children}</a>
        : <span className="utrecht-breadcrumb-nav__text">{children}</span>}
    </li>
  )
}

/* ------------------------------------------------------------------ table (Utrecht) */
/** For a table that turns into stacked cards on a phone: copies each column's heading onto its cells (data-label), which the CSS prints in front of the value. */
export function useStackLabels(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current; if (!root) return
    const label = () => {
      const head = root.querySelector('thead tr') ?? [...root.querySelectorAll('tr')].find((r) => r.querySelector('th[scope="col"]'))
      if (!head) return
      const names = [...head.children].map((c) => c.textContent?.trim() ?? '')
      root.querySelectorAll('tr').forEach((tr) => { if (tr === head) return; [...tr.children].forEach((c, i) => { if (c.tagName === 'TD') c.setAttribute('data-label', names[i] ?? '') }) })
    }
    label()
    const mo = new MutationObserver(label); mo.observe(root, { childList: true, subtree: true })
    return () => mo.disconnect()
  }, [ref])
}

let tableSeq = 0
export function NlTable({ children, stack }: { children: ReactNode; stack?: boolean }) {
  const t = useT()
  const ref = useRef<HTMLDivElement>(null)
  useStackLabels(ref)
  const [n] = useState(() => ++tableSeq) // a landmark needs its own name: two tables on a page must not share one
  return (
    <div ref={ref} className={stack ? 'k-tablewrap k-stack' : 'k-tablewrap'} role="region" tabIndex={0} aria-label={t({ mk: `Табела ${n}, може да се лизга странично`, en: `Table ${n}, scrolls sideways` })}>
      <table className="utrecht-table k-table"><tbody className="utrecht-table__body">{children}</tbody></table>
    </div>
  )
}
export const NlTableRow = ({ children }: { children: ReactNode }) => <tr className="utrecht-table__row">{children}</tr>
export const NlTableHead = ({ children }: { children: ReactNode }) => <th scope="col" className="utrecht-table__header-cell">{children}</th>
export const NlTableCell = ({ children }: { children: ReactNode }) => <td className="utrecht-table__cell">{children}</td>

/* ------------------------------------------------------------------ description list */
export const NlDescriptionList = ({ children }: { children: ReactNode }) => <dl className="k-dl">{children}</dl>
export const NlDescription = ({ term, children }: { term: ReactNode; children: ReactNode }) => (
  <div className="k-dl__row">
    <dt className="k-dl__term">{term}</dt>
    <dd className="k-dl__data">{children}</dd>
  </div>
)

/* ------------------------------------------------------------------ card with an icon */
/** The whole card opens its link. It looks like the kind of page the link leads to (src/kinds.ts); tools also say so in words. */
export function NlIconCard({ icon, title, href, link, children }: { icon: string; title: string; href: string; link: string; children: ReactNode }) {
  const { lang } = useLang()
  const leads = kindOfHref(href)
  const chip = leads && leads !== 'findings' ? KIND[leads] : null
  return (
    <article className={cx('k-card', 'k-card--icon', leads && `k-card--to-${leads}`, 'k-card--stretch')}>
      <div className="k-card__icon"><NlIcon name={icon} size="lg" /></div>
      <div className="k-card__body">
        {chip && <p className={`kindchip kindchip--${leads}`}><NlIcon name={chip.icon} size="sm" /> {chip.chip[lang]}</p>}
        <h3 className="k-card__title">{title}</h3>
        <p className="k-card__desc"><span className="fcard__desc">{children}</span></p>
        <div className="k-card__link"><a href={href}>{link}</a></div>
      </div>
    </article>
  )
}

/* ------------------------------------------------------------------ accordion (Utrecht markup, state per item) */
export function NlAccordion({ children }: { children: ReactNode }) {
  return <section className="utrecht-accordion">{children}</section>
}
export function NlAccordionItem({ header, children }: { header: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <section className="utrecht-accordion__section">
      <h3 className="utrecht-accordion__header">
        <button type="button" className="utrecht-accordion__button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          <span>{header}</span>
          <NlIcon name="chevron-down" size="md" className="k-chev" />
        </button>
      </h3>
      <div id={id} className="utrecht-accordion__panel" hidden={!open}>{children}</div>
    </section>
  )
}

/* ------------------------------------------------------------------ form fields (Utrecht) */
// biome-ignore lint/suspicious/noExplicitAny: the event type differs between the components this is passed to
type Ev = (e: any) => void
function Field({ label, children, id }: { label?: string; children: ReactNode; id: string }) {
  return <div className="utrecht-form-field"><label className="utrecht-form-label" htmlFor={id}>{label}</label>{children}</div>
}
export function NlInput({ label, onInput, name, type = 'text', placeholder, value }: { label?: string; name?: string; type?: string; placeholder?: string; value?: string; onInput?: Ev }) {
  const id = useId()
  return (
    <Field id={id} label={label}>
      <input
        id={id}
        className="utrecht-textbox utrecht-textbox--html-input"
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onInput as never}
      />
    </Field>
  )
}
export function NlSelect({ label, onChange, name, value, children }: { label?: string; name?: string; value?: string; onChange?: Ev; children: ReactNode }) {
  const id = useId()
  return <Field id={id} label={label}><select id={id} className="utrecht-select utrecht-select--html-select" name={name} value={value} onChange={onChange as never}>{children}</select></Field>
}
export const NlSelectOption = ({ value, children }: { value: string; children: ReactNode }) => <option value={value}>{children}</option>

/* ------------------------------------------------------------------ steps */
export function NlStepper({ children }: { children: ReactNode }) {
  return <ol className="k-steps">{children}</ol>
}
export function NlStep({ children, stepHeader }: { children: ReactNode; stepHeader?: string }) {
  return <li className="k-step"><strong className="k-step__h">{stepHeader}</strong><div className="k-step__b">{children}</div></li>
}

/* ------------------------------------------------------------------ tooltip: the text appears on hover and on keyboard focus */
export function NlTooltip({ children, content }: { children: ReactNode; content: string }) {
  const id = useId()
  return <span className="k-tip" aria-describedby={id}>{children}<span id={id} role="tooltip" className="k-tip__text">{content}</span></span>
}

/* ------------------------------------------------------------------ pagination */
export function NlPagination({ dataLength, currentPage, itemsPerPage, onPageChange }: { dataLength: number; currentPage: number; itemsPerPage: number; onPageChange: (page: number) => void }) {
  const pages = Math.max(1, Math.ceil(dataLength / itemsPerPage))
  return (
    <nav className="utrecht-pagination" aria-label="Pagination">
      <button
        type="button"
        className="utrecht-button utrecht-button--subtle k-btn"
        disabled={currentPage <= 1}
        aria-label="←"
        onClick={() => onPageChange(currentPage - 1)}
      >
        <NlIcon name="arrow-left" size="md" />
      </button>
      <span className="k-page">{currentPage} / {pages}</span>
      <button
        type="button"
        className="utrecht-button utrecht-button--subtle k-btn"
        disabled={currentPage >= pages}
        aria-label="→"
        onClick={() => onPageChange(currentPage + 1)}
      >
        <NlIcon name="arrow-right" size="md" />
      </button>
    </nav>
  )
}
