import { useState } from 'react'
import { useLang, useT, type T } from '../../i18n'
import { FIRST, PLACES } from '../../town'
import { sorted } from '../../smart/placeList'

/** What people ask for: how it reads in the sentence, and what the letter then says. */
const ASKS: { say: T; letter: T }[] = [
  { say: { mk: 'колку пари одат за улици', en: 'how much is spent on streets' }, letter: { mk: 'Колку пари се предвидени во буџетот за 2026 година за изградба и одржување на улици, по улица, и колку од нив се потрошени досега.', en: 'How much the 2026 budget plans for building and maintaining streets, street by street, and how much of it has been spent so far.' } },
  { say: { mk: 'што се кажало на Советот', en: 'what was said in the Council' }, letter: { mk: 'Записниците од последните три седници на Советот, со исходот од гласањето за секоја точка.', en: 'The minutes of the last three Council sessions, with the result of the vote on each item.' } },
  { say: { mk: 'кој ги доби големите договори', en: 'who won the large contracts' }, letter: { mk: 'Список на сите договори за јавни набавки над 1 милион денари во последните 12 месеци.', en: 'A list of all procurement contracts over 1 million denars in the last 12 months.' } },
  { say: { mk: 'колку дупки се поправени', en: 'how many potholes were fixed' }, letter: { mk: 'Колку пријави за дупки и улично осветлување примивте оваа година и колку се решени?', en: 'How many pothole and street-light reports did you receive this year, and how many were fixed?' } },
  { say: { mk: 'што пишува во буџетот', en: 'what the budget says' }, letter: { mk: 'Буџетот за 2026 година, со сите измени, во датотека во која текстот може да се пребарува и да се копира.', en: 'The 2026 budget, with all its changes, in a file whose text can be searched and copied.' } },
]

/** A word of the sentence that opens a list. The browser draws the open list in the letter size of the field itself, so the large word is drawn under
 *  a see-through field with normal letters. All the choices are laid on one another, so the sentence does not move when another is chosen. */
function Pick({ id, value, options, onPick }: { id: string; value: string; options: { value: string; say: string }[]; onPick: (value: string) => void }) {
  return (
    <span className="ask__pick">
      {options.map((o) => <span key={o.value} className="ask__word" data-on={o.value === value || undefined} aria-hidden="true">{o.say}</span>)}
      <select id={id} value={value} onChange={(e) => onPick(e.target.value)}>{options.map((o) => <option key={o.value} value={o.value}>{o.say}</option>)}</select>
    </span>
  )
}

/** One sentence to complete; the request tool of that place then opens with the letter written. Nothing is sent from here. */
export function AskLine() {
  const t = useT()
  const { lang } = useLang()
  const places = sorted(PLACES.filter((p) => p.checked), lang)
  const [slug, setSlug] = useState(places.find((p) => p.slug !== FIRST)?.slug ?? places[0]?.slug ?? '')
  const [ask, setAsk] = useState(0)
  if (!places.length) return null
  return (
    <div className="ask">
      <p className="ask__line">
        <label htmlFor="ask-p">{t({ mk: 'Живеам во', en: 'I live in' })}</label>{' '}
        <Pick id="ask-p" value={slug} onPick={setSlug} options={places.map((p) => ({ value: p.slug, say: t(p.name) }))} />{' '}
        <label htmlFor="ask-q">{t({ mk: 'и сакам да знам', en: 'and I want to know' })}</label>{' '}
        <Pick id="ask-q" value={String(ask)} onPick={(v) => setAsk(Number(v))} options={ASKS.map((a, i) => ({ value: String(i), say: t(a.say) }))} />
      </p>
      <p className="ask__go">
        <a className="sm-btn sm-btn--blue" href={`#/${slug}/prashaj?q=${encodeURIComponent(t(ASKS[ask].letter))}`}>{t({ mk: 'Подгответе го писмото', en: 'Prepare the letter' })} <span aria-hidden="true">→</span></a>
        <span>{t({ mk: 'Ништо не се испраќа оттука. Писмото го праќате вие.', en: 'Nothing is sent from here. You send the letter yourself.' })}</span>
      </p>
    </div>
  )
}
