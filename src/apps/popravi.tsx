import { Notice } from '../components/Notice'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import booleanPointInPolygon from '@turf/boolean-point-in-polygon'
import { longDate, useLang, useT, type T } from '../i18n'
import { TOWN } from '../town'
import { Button } from '../ui/button'
import { NlIcon } from '../ui/nl'
import { Chips, screen, useStored, type AppDef } from './parts'
import { byBody } from '../town/words'
import { useStepTop } from '../useStepTop'

const R = TOWN.reporting!
type Status = 'sent' | 'progress' | 'fixed'
type Kind = Status | 'citizen-fixed' | 'citizen-not-fixed' | 'comment'
type Update = { at: string; kind: Kind; text?: string; fromInstitution?: boolean }
type Report = { id: string; lat: number; lng: number; categoryId: string; title: string; description: string; photo?: string; createdAt: string; status: Status; updates: Update[]; sample?: boolean }

const STATUS: Record<Status, T> = { sent: { mk: 'Пријавено', en: 'Reported' }, progress: { mk: 'Во работа', en: 'In progress' }, fixed: { mk: 'Поправено', en: 'Fixed' } }
const SAID: Partial<Record<Kind, T>> = {
  sent: { mk: 'Пријавата е запишана.', en: 'The report is recorded.' },
  progress: { mk: 'Пријавата е проследена до надлежната служба.', en: 'The report was passed to the team responsible.' },
  fixed: { mk: 'Проблемот е решен.', en: 'The problem has been fixed.' },
  'citizen-fixed': { mk: 'Пријавувачот потврди дека е поправено.', en: 'The reporter confirmed it is fixed.' },
  'citizen-not-fixed': { mk: 'Пријавувачот вели дека сè уште не е поправено.', en: 'The reporter says it is still not fixed.' },
}
/** A small line drawing per kind of problem (32px grid). */
const ICON: Record<string, ReactNode> = {
  pothole: <><path d="M4 26 11 6M28 26 21 6M16 8v3M16 15v3" /><ellipse cx="16" cy="23" rx="5" ry="2.2" /></>,
  lighting: <><path d="M10 29h8M14 29V8a3 3 0 0 1 3-3h4" /><path d="M18 9h7l-1.5 3h-4Z" /><path d="M21.5 15v2M25 14l1.5 1.5M18 14l-1.5 1.5" /></>,
  pavement: <><circle cx="15" cy="6" r="2" /><path d="M15 9v8h7l3 7" /><path d="M11 13a7 7 0 1 0 9.5 9" /></>,
  signs: <><path d="M16 29V17" /><path d="M16 3 26 17H6Z" /><path d="M16 9v4" /></>,
  dumping: <><path d="M4 26h24l-4-8h-5l-3-5-4 4-3-1Z" /><path d="M20 9h5v4M22.5 9V6" /></>,
  water: <path d="M16 4s-9 10-9 16a9 9 0 0 0 18 0c0-6-9-16-9-16Z" />,
  waste: <><path d="M7 9h18M13 9V6h6v3M9 9l1.5 18h11L23 9" /><path d="M14 14v9M18 14v9" /></>,
  parks: <><path d="M16 4 8 16h5l-6 9h18l-6-9h5L16 4Z" /><path d="M16 25v4" /></>,
  dogs: <><ellipse cx="16" cy="21" rx="6" ry="5" /><circle cx="8" cy="14" r="2.5" /><circle cx="13" cy="9" r="2.5" /><circle cx="19" cy="9" r="2.5" /><circle cx="24" cy="14" r="2.5" /></>,
  other: <><path d="M16 29s9-8.5 9-15a9 9 0 0 0-18 0c0 6.5 9 15 9 15Z" /><circle cx="16" cy="14" r="3" /></>,
}
const Drawing = ({ id }: { id: string }) => (
  <svg
    className="pr-draw"
    width="30"
    height="30"
    viewBox="0 0 32 32"
    fill="none"
    aria-hidden="true"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinejoin="round"
    strokeLinecap="round"
  >
    {ICON[id] ?? ICON.other}
  </svg>
)

const category = (id: string) => R.categories.find((c) => c.id === id) ?? R.categories[R.categories.length - 1]
// without an outline (not yet saved for this town) every spot is accepted
const inTown = (lat: number, lng: number) => !R.boundary || booleanPointInPolygon([lng, lat], R.boundary.features[0])
/** The reader's own calendar day of a moment, as 2026-12-21: the Swedish way of writing a date. */
const localDay = (at: string) => new Date(at).toLocaleDateString('sv-SE')
const ago = (days: number) => new Date(Date.now() - days * 86_400_000).toISOString()
const samples = (): Report[] => R.samples.map(({ age, replies = [], ...s }, i) => {
  const createdAt = ago(age)
  return {
    ...s,
    id: String(1041 + i),
    createdAt,
    sample: true,
    updates: [
      { at: createdAt, kind: 'sent' },
      ...replies.map(({ age: a, kind, ...r }) => ({ ...r, at: ago(a), kind: kind ?? ('comment' as const) })),
    ],
  }
})

/** Reports live in this browser only: the samples, plus whatever the visitor tries. */
function useReports() {
  const start = useMemo(samples, [])
  const [saved, save] = useStored<Report[] | null>('reports', null)
  const list = saved ?? start
  return { list, add: (r: Report) => save([r, ...list]), change: (id: string, u: Omit<Update, 'at'>) => save(list.map((r) => {
    if (r.id !== id) return r
    const status: Status =
      u.kind === 'fixed' || u.kind === 'citizen-fixed'
        ? 'fixed'
        : u.kind === 'progress'
          ? 'progress'
          : u.kind === 'citizen-not-fixed' && r.status === 'fixed'
            ? 'progress'
            : r.status
    return { ...r, status, updates: [...r.updates, { ...u, at: new Date().toISOString() }] }
  })), reset: () => save(null) }
}

/** The map (OpenStreetMap pictures), with the town's outline. Click to place the pin, or use the buttons under it. */
function MapView({ reports = [], pin, onPick, center = R.center, zoom = 14, label }: { reports?: Report[]; pin?: [number, number] | null; onPick?: (lat: number, lng: number) => void; center?: [number, number]; zoom?: number; label: string }) {
  const t = useT()
  const el = useRef<HTMLDivElement>(null)
  const map = useRef<L.Map>()
  const marks = useRef<L.LayerGroup>()
  const mark = useRef<L.Marker>()
  const pick = useRef(onPick)
  pick.current = onPick
  // biome-ignore lint/correctness/useExhaustiveDependencies: the map and pin are moved only when their place changes; a pin keeps the hidden label of the language it was placed in
  useEffect(() => {
    const m = L.map(el.current!, { center, zoom, scrollWheelZoom: false })
    // OpenStreetMap's picture servers need to know which site asks (a referrer)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      referrerPolicy: 'strict-origin-when-cross-origin',
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(m)
    if (R.boundary) L.geoJSON(R.boundary, { style: { className: 'map-outline', weight: 3, fill: false, dashArray: '6 4' }, interactive: false }).addTo(m)
    m.on('click', (e) => pick.current?.(e.latlng.lat, e.latlng.lng))
    map.current = m
    return () => { m.remove() }
  }, [])
  useEffect(() => {
    marks.current?.remove()
    marks.current = L.layerGroup(
      reports.map((r) =>
        L.marker([r.lat, r.lng], {
          icon: L.divIcon({ className: '', html: `<span class="map-dot map-dot--${r.status}"></span>`, iconSize: [24, 24], iconAnchor: [12, 12] }),
          title: r.title,
          alt: r.title,
          keyboard: true,
        }).on('click', () => {
          window.location.hash = screen('popravi', 'prijava', r.id)
        }),
      ),
    ).addTo(map.current!)
  }, [reports])
  // biome-ignore lint/correctness/useExhaustiveDependencies: the map and pin are moved only when their place changes; a pin keeps the hidden label of the language it was placed in
  useEffect(() => {
    if (!pin) { mark.current?.remove(); mark.current = undefined; return }
    if (mark.current) mark.current.setLatLng(pin)
    else mark.current = L.marker(pin, { icon: L.divIcon({ className: '', html: '<span class="map-pin"></span>', iconSize: [28, 40], iconAnchor: [14, 40] }), draggable: true, alt: t({ mk: 'Вашето место', en: 'Your spot' }) }).on('dragend', (e) => { const p = (e.target as L.Marker).getLatLng(); pick.current?.(p.lat, p.lng) }).addTo(map.current!)
  }, [pin])
  const middle = () => { const c = map.current!.getCenter(); pick.current?.(c.lat, c.lng) }
  const mine = () =>
    navigator.geolocation?.getCurrentPosition(
      (p) => {
        map.current!.setView([p.coords.latitude, p.coords.longitude], 17)
        pick.current?.(p.coords.latitude, p.coords.longitude)
      },
      middle,
      { timeout: 8000 },
    )
  return (
    <div className="pr-map">
      <div ref={el} className="map" role="region" aria-label={label} />
      <p className="source">{t({ mk: 'Картата се вчитува од OpenStreetMap, па и тој сервер ја гледа вашата адреса.', en: 'The map loads from OpenStreetMap: that server sees your address too.' })}</p>
      {onPick && (
        <p className="btnrow">
          <Button variant="secondary" onClick={middle}>{t({ mk: 'Означете ја средината на картата', en: 'Mark the middle of the map' })}</Button>
          <Button variant="subtle" onClick={mine}>{t({ mk: 'Мојата локација', en: 'My location' })}</Button>
        </p>
      )}
    </div>
  )
}

/** A photo stays on this device: shrunk and redrawn, which also drops the data a camera adds to the file. */
async function shrink(file: File): Promise<string> {
  const url = URL.createObjectURL(file)
  const img = new Image()
  await new Promise((ok, fail) => { img.onload = ok; img.onerror = fail; img.src = url })
  const k = Math.min(1, 1000 / Math.max(img.width, img.height))
  const c = document.createElement('canvas')
  c.width = Math.round(img.width * k); c.height = Math.round(img.height * k)
  c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
  URL.revokeObjectURL(url)
  return c.toDataURL('image/jpeg', 0.75)
}

const STEPS: T[] = [{ mk: 'Место', en: 'Place' }, { mk: 'Вид', en: 'Kind' }, { mk: 'Опис', en: 'Details' }, { mk: 'Проверка', en: 'Check' }]

function Report() {
  const t = useT()
  const { list, add } = useReports()
  const [step, setStep] = useState(0)
  const [pin, setPin] = useState<[number, number] | null>(null)
  const [kind, setKind] = useState('')
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [photo, setPhoto] = useState<string>()
  const [error, setError] = useState('')
  const [sent, setSent] = useState<string>()
  const top = useStepTop<HTMLDivElement>(sent ?? step)
  const to = (n: number) => { setError(''); setStep(n) }
  const next = () => {
    if (step === 0 && !(pin && inTown(...pin))) return setError(t(pin ? byBody({ mk: 'Ова место не е во општината. Изберете друго.', en: 'That spot is outside the municipality. Choose another.' }, { mk: 'Ова место не е во градот. Изберете друго.', en: 'That spot is outside the City. Choose another.' }) : { mk: 'Означете го местото на картата.', en: 'Mark the spot on the map.' }))
    if (step === 1 && !kind) return setError(t({ mk: 'Изберете каков е проблемот.', en: 'Choose what kind of problem it is.' }))
    if (step === 2 && (!title.trim() || !text.trim())) return setError(t({ mk: 'Внесете наслов и опис.', en: 'Enter a title and a description.' }))
    to(step + 1)
  }
  const send = () => {
    const id = String(Math.max(1040, ...list.map((r) => Number(r.id))) + 1)
    const at = new Date().toISOString()
    add({ id, lat: pin![0], lng: pin![1], categoryId: kind, title: title.trim(), description: text.trim(), photo, createdAt: at, status: 'sent', updates: [{ at, kind: 'sent' }] })
    setSent(id)
  }
  const body = kind ? t(R.bodies[category(kind).body].name) : ''
  if (sent) {
    return (
      <div className="flow" ref={top}>
        <div className="card2 flow__card">
          <h2 tabIndex={-1}>{t({ mk: 'Пробната пријава е зачувана', en: 'Your trial report is saved' })}</h2>
          <p className="bigref">#{sent}</p>
          <p>{t({ mk: `Во вистинска услуга пријавата би стигнала до ${body} и би била јавна. Овде останува само во овој прелистувач.`, en: `In a real service it would go to ${body} and be public. Here it stays in this browser only.` })}</p>
          <div className="btnrow"><a className="utrecht-button utrecht-button--primary-action" href={screen('popravi', 'prijava', sent)}>{t({ mk: 'Видете ја пријавата', en: 'View the report' })}</a><Button variant="subtle" onClick={() => { setSent(undefined); setPin(null); setKind(''); setTitle(''); setText(''); setPhoto(undefined); to(0) }}>{t({ mk: 'Нова пријава', en: 'New report' })}</Button></div>
        </div>
      </div>
    )
  }
  return (
    <div className="flow" ref={top}>
      <Notice kind="care"><p>{t(byBody({ mk: 'Пријавата не се испраќа до Општината ниту до друга институција.', en: 'The report is not sent to the municipality or to any other body.' }, { mk: 'Пријавата не се испраќа до Градот ниту до друга институција.', en: 'The report is not sent to the City or to any other body.' }))}</p></Notice>
      <ol className="progress" aria-label={t({ mk: 'Чекори', en: 'Steps' })}>
        {STEPS.map((s, i) => <li key={i} aria-current={i === step ? 'step' : undefined} className={i <= step ? 'done' : ''}><span>{i + 1}</span> {t(s)}</li>)}
      </ol>
      <div className="card2 flow__card">
        {step === 0 && (
          <>
            <h2 tabIndex={-1}>{t({ mk: 'Каде е проблемот?', en: 'Where is the problem?' })}</h2>
            <p>{t({ mk: 'Допрете ја картата на точното место.', en: 'Tap the map at the exact spot.' })}</p>
            <MapView reports={[]} pin={pin} onPick={(a, b) => { setPin([a, b]); setError('') }} label={t({ mk: 'Карта: означете го местото', en: 'Map: mark the spot' })} />
            {pin && inTown(...pin) && <p className="pr-ok" role="status"><NlIcon name="check-circle" size="md" /> {t({ mk: 'Местото е означено.', en: 'The spot is marked.' })}</p>}
          </>
        )}
        {step === 1 && (
          <fieldset className="choices pr-kinds">
            <legend><h2 tabIndex={-1}>{t({ mk: 'Каков е проблемот?', en: 'What kind of problem?' })}</h2></legend>
            {R.categories.map((c) => (
              <label key={c.id}><input type="radio" name="kind" checked={kind === c.id} onChange={() => { setKind(c.id); setError('') }} /><Drawing id={c.id} /><span>{t(c.label)}</span></label>
            ))}
          </fieldset>
        )}
        {step === 2 && (
          <>
            <h2 tabIndex={-1}>{t({ mk: 'Опишете го проблемот', en: 'Describe the problem' })}</h2>
            <label className="field">{t({ mk: 'Наслов', en: 'Title' })}<input className="utrecht-textbox utrecht-textbox--html-input" maxLength={100} value={title} onChange={(e) => setTitle(e.target.value)} /></label>
            <label className="field">{t({ mk: 'Опис', en: 'Description' })}<textarea className="utrecht-textarea utrecht-textarea--html-textarea" rows={4} maxLength={1000} value={text} onChange={(e) => setText(e.target.value)} /></label>
            {photo
              ? <div className="pr-photo"><img src={photo} alt={t({ mk: 'Вашата фотографија', en: 'Your photo' })} /><Button variant="subtle" onClick={() => setPhoto(undefined)}>{t({ mk: 'Отстранете ја', en: 'Remove it' })}</Button></div>
              : <label className="field">{t({ mk: 'Фотографија (не е задолжително)', en: 'Photo (optional)' })}<input type="file" accept="image/*" onChange={async (e) => { const f = e.target.files?.[0]; if (f) setPhoto(await shrink(f)) }} /></label>}
            <p className="muted">{t({ mk: 'Без имиња, лица или регистарски таблички.', en: 'No names, faces or number plates.' })}</p>
          </>
        )}
        {step === 3 && (
          <>
            <h2 tabIndex={-1}>{t({ mk: 'Проверете пред да зачувате', en: 'Check before you save' })}</h2>
            <dl className="facts">
              <div><dt>{t({ mk: 'Вид', en: 'Kind' })}</dt><dd>{t(category(kind).label)}</dd></div>
              <div><dt>{t({ mk: 'Би одела до', en: 'Would go to' })}</dt><dd>{body}</dd></div>
              <div><dt>{t({ mk: 'Наслов', en: 'Title' })}</dt><dd>{title}</dd></div>
              <div><dt>{t({ mk: 'Опис', en: 'Description' })}</dt><dd>{text}</dd></div>
            </dl>
            {photo && <div className="pr-photo"><img src={photo} alt={t({ mk: 'Вашата фотографија', en: 'Your photo' })} /></div>}
          </>
        )}
        {error && <p className="error" role="alert">{error}</p>}
        <div className="btnrow">
          {step < 3 ? <Button onClick={next}>{t({ mk: 'Продолжете', en: 'Continue' })}</Button> : <Button onClick={send}>{t({ mk: 'Зачувајте ја пробната пријава', en: 'Save the trial report' })}</Button>}
          {step > 0 && <Button variant="subtle" onClick={() => to(step - 1)}>{t({ mk: 'Назад', en: 'Back' })}</Button>}
        </div>
      </div>
    </div>
  )
}

function Tags({ r }: { r: Report }) {
  const t = useT()
  return <p className="pr-tags"><span className={`pr-status pr-status--${r.status}`}>{t(STATUS[r.status])}</span>{r.sample && <span className="pr-sample">{t({ mk: 'Пример, измислен', en: 'Example, made up' })}</span>}</p>
}

function All() {
  const t = useT()
  const { lang } = useLang()
  const { list, reset } = useReports()
  const [status, setStatus] = useState<Status | 'all'>('all')
  const [kind, setKind] = useState('all')
  const shown = useMemo(() => list.filter((r) => (status === 'all' || r.status === status) && (kind === 'all' || r.categoryId === kind)), [list, status, kind])
  return (
    <>
      <div className="toolbar">
        <Chips label={t({ mk: 'Статус', en: 'Status' })} value={status} onChange={setStatus} options={[{ v: 'all', l: t({ mk: 'Сите', en: 'All' }) }, ...(Object.keys(STATUS) as Status[]).map((s) => ({ v: s, l: t(STATUS[s]) }))]} />
        <label className="field">{t({ mk: 'Вид на проблем', en: 'Kind of problem' })}
          <select className="utrecht-select utrecht-select--html-select" value={kind} onChange={(e) => setKind(e.target.value)}>
            <option value="all">{t({ mk: 'Сите видови', en: 'All kinds' })}</option>
            {R.categories.map((c) => <option key={c.id} value={c.id}>{t(c.label)}</option>)}
          </select>
        </label>
      </div>
      <p className="muted" aria-live="polite">{t({ mk: `${shown.length} пријави`, en: `${shown.length} reports` })}</p>
      <div className="pr-split">
        <MapView reports={shown} label={t({ mk: 'Карта на пријавите', en: 'Map of reports' })} />
        <ul className="cards2 cards2--wide">
          {shown.map((r) => (
            <li key={r.id} className="card2 pr-card">
              <p className="tag">{t(category(r.categoryId).label)} · {longDate(localDay(r.createdAt), lang)}</p>
              <h2><a href={screen('popravi', 'prijava', r.id)}>{r.title}</a></h2>
              <Tags r={r} />
            </li>
          ))}
        </ul>
      </div>
      <p><Button variant="subtle" onClick={reset}>{t({ mk: 'Вратете ги само примерите', en: 'Reset to the examples only' })}</Button></p>
    </>
  )
}

function One() {
  const t = useT()
  const { lang } = useLang()
  const { list, change } = useReports()
  const [note, setNote] = useState('')
  const r = list.find((x) => x.id === new URLSearchParams(window.location.hash.split('?')[1]).get('id'))
  // biome-ignore lint/correctness/useExhaustiveDependencies: rebuilt only when the report or its status changes, so the map does not redraw on every render
  const spot = useMemo(() => (r ? [r] : []), [r?.id, r?.status])
  if (!r) return <div className="empty"><p>{t({ mk: 'Пријавата не е пронајдена.', en: 'Report not found.' })}</p><a className="utrecht-button utrecht-button--primary-action" href={screen('popravi', 'karta')}>{t({ mk: 'Сите пријави', en: 'All reports' })}</a></div>
  const body = t(R.bodies[category(r.categoryId).body].name)
  return (
    <>
      <p><a href={screen('popravi', 'karta')}>← {t({ mk: 'Сите пријави', en: 'All reports' })}</a></p>
      <div className="pr-split">
        <div className="card2">
          <p className="tag">#{r.id} · {t(category(r.categoryId).label)} · {longDate(localDay(r.createdAt), lang)}</p>
          <h2>{r.title}</h2>
          <Tags r={r} />
          <p>{r.description}</p>
          {r.photo && <div className="pr-photo"><img src={r.photo} alt={t({ mk: 'Фотографија кон пријавата', en: 'Photo with the report' })} /></div>}
          <p className="muted">{t({ mk: 'Надлежна служба', en: 'Responsible service' })}: {body}</p>
        </div>
        <MapView reports={spot} center={[r.lat, r.lng]} zoom={16} label={t({ mk: 'Местото на пријавата', en: 'Where the report is' })} />
      </div>
      <h2>{t({ mk: 'Што се случило', en: 'What happened' })}{r.sample && <span className="muted"> · {t({ mk: 'измислен пример', en: 'made-up example' })}</span>}</h2>
      <ol className="timeline2">
        {r.updates.map((u, i) => <li key={i} className="done">{longDate(localDay(u.at), lang)}: {u.text ?? t(SAID[u.kind] ?? { mk: '', en: '' })}</li>)}
      </ol>
      {r.status !== 'fixed' && (
        <div className="btnrow"><Button onClick={() => change(r.id, { kind: 'citizen-fixed' })}>{t({ mk: 'Поправено е', en: 'It is fixed' })}</Button><Button variant="secondary" onClick={() => change(r.id, { kind: 'citizen-not-fixed' })}>{t({ mk: 'Сè уште не', en: 'Not yet' })}</Button></div>
      )}
      <div className="card2">
        <label className="field">{t({ mk: 'Додајте белешка', en: 'Add a note' })}<textarea className="utrecht-textarea utrecht-textarea--html-textarea" rows={2} maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} /></label>
        <div className="btnrow"><Button variant="secondary" disabled={!note.trim()} onClick={() => { change(r.id, { kind: 'comment', text: note.trim() }); setNote('') }}>{t({ mk: 'Запишете', en: 'Save' })}</Button></div>
        <p className="muted">{t({ mk: 'Пробајте како би одговорила службата:', en: 'Try how the service would reply:' })}</p>
        <div className="btnrow">
          <Button variant="subtle" onClick={() => change(r.id, { kind: 'progress', fromInstitution: true })}>
            {t(STATUS.progress)}
          </Button>
          <Button variant="subtle" onClick={() => change(r.id, { kind: 'fixed', fromInstitution: true })}>
            {t(STATUS.fixed)}
          </Button>
        </div>
      </div>
    </>
  )
}

function Today() {
  const t = useT()
  return (
    <>
      <ul className="cards2">
        {(TOWN.today.popravi ?? []).map((f, i) => (
          <li key={i} className="card2">
            <p className="money">{typeof f.big === 'object' && f.big !== null && 'mk' in f.big ? t(f.big as T) : String(f.big)}</p>
            <p>{t(f.label)}</p>
            {f.source && <p className="muted">{f.href ? <a href={f.href} target="_blank" rel="noreferrer">{t(f.source)}</a> : t(f.source)}</p>}
          </li>
        ))}
      </ul>
      <h2>{t({ mk: 'Кој за што е одговорен', en: 'Who deals with what' })}</h2>
      <ul className="cards2">
        {
          Object.entries(R.bodies).map(([id, b]) => (
            <li key={id} className="card2">
              <h2>{t(b.name)}</h2>
              <p>{t(b.handles)}</p>
              <a href={b.href} target="_blank" rel="noreferrer">
                {b.href.replace('https://', '')} ↗
              </a>
            </li>
          ))
        }
      </ul>
      <Notice kind="care"><p><strong>{t({ mk: 'Итно?', en: 'Urgent?' })}</strong> {t(R.urgent)}</p></Notice>
    </>
  )
}

export const popravi: AppDef = {
  about: { mk: 'Означете го местото на картата, опишете го проблемот и видете која служба е надлежна. Секоја пријава би имала број и јавен статус, па секој би можел да види што е веќе пријавено и што е направено.', en: 'Mark the spot on the map, describe the problem and see which service is responsible. Every report would have a number and a public status, so anyone could see what has already been reported and what was done.' },
  source: { label: { mk: new URL(TOWN.site).host, en: new URL(TOWN.site).host }, href: TOWN.site },
  views: [
    { id: 'prijavi', icon: 'send', label: { mk: 'Нова пријава', en: 'New report' }, title: { mk: 'Пријавете проблем', en: 'Report a problem' }, lead: { mk: 'Дупка, темна улица или полн контејнер: означете каде е и опишете го.', en: 'A pothole, a dark street or a full bin: mark where it is and describe it.' }, Page: Report },
    { id: 'karta', icon: 'signpost-split', label: { mk: 'Сите пријави', en: 'All reports' }, title: { mk: 'Пријавени проблеми', en: 'Reported problems' }, lead: { mk: 'Како би изгледала јавна карта. Примерите се измислени.', en: 'What a public map could look like. The examples are made up.' }, Page: All },
    { id: 'prijava', within: 'karta', label: { mk: 'Пријава', en: 'Report' }, title: { mk: 'Пријава', en: 'Report' }, Page: One },
    { id: 'denes', icon: 'slash-circle', label: { mk: 'Како е денес', en: 'Today' }, title: { mk: 'Како се пријавува денес', en: 'How it is reported today' }, lead: { mk: 'Само што може да се провери.', en: 'Only what can be checked.' }, Page: Today },
  ],
}
