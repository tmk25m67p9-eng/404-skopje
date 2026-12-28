import { useT, type T } from '../../i18n'
import { AREA, FACTS, PLACES } from '../../town'
import type { BudgetLine } from '../../town/types'

const NEWS = 15 // pictures described as „1“ on the home page (Centar, finding 99)
const PAGES = 36 // pages opened, each with the hidden links (Gazi Baba, finding 1)
const MIXED = 14 // pages with words of mixed letters (Aerodrom, finding 14)

/** "In at least N of 11 municipalities", when the findings put together say so (src/areaFacts.json). */
const inPlaces = (id: string, say: (n: number, of: number) => T): T | null => {
  const n = FACTS?.patterns.find((p) => p.id === id)?.count ?? 0
  return FACTS && n > 1 ? say(n, FACTS.checked) : null
}

type Highlight = { id: string; place: T; title: T; text: T; more?: T | null; /** small print under the text */ source?: T }

/** Findings told in one line each: the fact in large letters, and the whole card leads to the finding. */
const HIGHLIGHTS: Highlight[] = [
  {
    id: 'hidden',
    place: { mk: 'Гази Баба', en: 'Gazi Baba' },
    title: { mk: 'Коцкање, скриено на сајтот на општината', en: 'Gambling, hidden on the municipality’s site' },
    text: { mk: `Линкови за онлајн коцкање има на секоја од ${PAGES}-те страници што ги отворивме. Вие не ги гледате, но пребарувачите ги читаат. Не се знае како дошле таму.`, en: `There are links to online gambling on each of the ${PAGES} pages we opened. You do not see them, but search engines read them. How they got there is not known.` },
    more: inPlaces('gambling', (n, of) => ({ mk: `Скриени содржини за коцкање најдовме во барем ${n} од ${of} општини.`, en: `Hidden gambling content was found in at least ${n} of ${of} municipalities.` })),
  },
  {
    id: 'corruption',
    place: { mk: 'Центар', en: 'Centar' },
    title: { mk: '„Пријави корупција“. Но кому?', en: '“Report corruption”. But to whom?' },
    text: { mk: 'Центар има страница со наслов „Пријави корупција“. Под насловот нема ништо. Телефон за пријавување има, но на друга страница.', en: 'Centar has a page headed “Report corruption”. Under the heading there is nothing. There is a telephone number for reporting, but on another page.' },
  },
  {
    id: 'hearing',
    place: { mk: 'Чаир', en: 'Čair' },
    title: { mk: 'Расправа во вторник. Објавена во понеделник.', en: 'A hearing on Tuesday. Announced on Monday.' },
    text: { mk: 'Во ноември 2025 година Чаир ги праша жителите што мислат за планот за развој до 2029. Расправата беше закажана на пладне, во работен ден.', en: 'In November 2025 Čair asked residents what they think of its development plan until 2029. The hearing was set for noon, on a working day.' },
  },
  {
    id: 'vote',
    place: { mk: 'Ѓорче Петров', en: 'Gjorče Petrov' },
    title: { mk: 'Како гласаше вашиот советник? Записник не најдовме.', en: 'How did your councillor vote? We found no minutes.' },
    text: { mk: 'Советот одлучува и за парите за улици и градинки. Без записник не се гледа кој што кажал и како гласал.', en: 'The Council also decides on the money for streets and kindergartens. Without minutes, nobody can see who said what and how they voted.' },
    more: inPlaces('noMinutes', (n, of) => ({ mk: `Записници не најдовме на сајтовите на барем ${n} од ${of} општини.`, en: `We found no minutes on the sites of at least ${n} of ${of} municipalities.` })),
  },
  {
    id: 'report',
    place: { mk: 'Град Скопје', en: 'City of Skopje' },
    title: { mk: 'Дупка на улица? Копчето за пријава не работи.', en: 'A pothole? The report button does not work.' },
    text: { mk: 'На македонската верзија на сајтот, „Пријави проблем“ не отвора ништо. Формулар има, но на друго место и под друго име: „Граѓанска иницијатива“.', en: 'On the Macedonian version of the site, “Report a problem” opens nothing. There is a form, but in another place and under another name: “Civic initiative”.' },
  },
  {
    id: 'news',
    place: { mk: 'Центар', en: 'Centar' },
    title: { mk: 'Вести за слеп човек: „1“, „1“, „1“…', en: 'News for a blind person: “1”, “1”, “1”…' },
    text: { mk: `Толку кажува читачот на екран за ${NEWS} слики што водат до вести на насловната на Центар. За што е веста, не кажува.`, en: `That is all a screen reader says for ${NEWS} pictures that lead to news on Centar’s home page. It does not say what the story is about.` },
  },
  {
    id: 'letters',
    place: { mk: 'Аеродром', en: 'Aerodrom' },
    title: { mk: 'Зборот е таму. Пребарувањето не го наоѓа.', en: 'The word is there. The search does not find it.' },
    text: { mk: `Во некои зборови една буква е од латиницата, а не од кирилицата. Изгледа исто, но за компјутерот е друг збор. Такви зборови најдовме на ${MIXED} страници од сајтот.`, en: `In some words one letter is from the Latin alphabet, not the Cyrillic one. It looks the same, but to a computer it is a different word. Such words were found on ${MIXED} pages of the site.` },
  },
  {
    id: 'form',
    place: { mk: 'Чаир', en: 'Čair' },
    title: { mk: 'Сакате да ѝ пишете на општината? Наместо формулар, код.', en: 'Want to write to the municipality? Code instead of a form.' },
    text: { mk: 'Таму каде што треба да ја напишете пораката стои компјутерски код. Има телефони и е-пошта, но порака оттаму не може да пратите.', en: 'Computer code stands where you should write your message. There are telephone numbers and an e-mail address, but you cannot send a message from there.' },
  },
]

/** The budget line as a card, the first one. It follows the line in use, so a backup from examples.json takes its place here too. */
function budgetCard(line: BudgetLine): Highlight | null {
  const place = PLACES.find((p) => p.slug === FACTS?.tries.budget?.slug)
  if (!place) return null
  const sum = (sep: string) => String(line.amount).replace(/\B(?=(\d{3})+$)/g, sep)
  const n = FACTS?.patterns.find((p) => p.id === 'budget')?.count ?? 0, of = FACTS?.checked ?? 0
  return {
    id: 'budget',
    place: place.name,
    title: { mk: `${sum('.')} денари. Пребарувањето дава ${line.results} резултати.`, en: `${sum(',')} denars. Search gives ${line.results} results.` },
    text: line.lead,
    more: n > 1 ? {
      mk: `Буџет што не може целосно да се пребара најдовме во ${n === of ? `сите ${of}` : `барем ${n} од ${of}`} општини. ${AREA.counted?.mk ?? ''}`,
      en: `A budget that cannot be fully searched was found in ${n === of ? `all ${of}` : `at least ${n} of ${of}`} municipalities. ${AREA.counted?.en ?? ''}`,
    } : null,
    source: line.source,
  }
}

/** The findings are listed in examples.json. A finding marked fixed or partly fixed takes its card away, and the first cards widen so that the last row stays full. */
export default function Examples({ budget }: { budget?: BudgetLine }) {
  const t = useT()
  const first = budget && budgetCard(budget)
  const shown = [...(first ? [first] : []), ...HIGHLIGHTS].flatMap((h) => { const finding = FACTS?.tries[h.id]; return finding ? [{ ...h, finding }] : [] })
  if (!shown.length) return null
  const wide = (3 - (shown.length % 3)) % 3 // cells the last row of three would leave empty
  return (
    <section className="ah-black" aria-labelledby="try-h">
      <div className="k-container">
        <h2 id="try-h">{t({ mk: 'Еве дел од тоа што најдовме.', en: 'Here is part of what we found.' })}</h2>
        <ul className="ah-hooks">
          {shown.map((h, i) => (
            <li key={h.id} className={i % 3 === 0 && i < wide * 3 ? 'hook hook--wide' : 'hook'}>
              <p className="hook__place">{t(h.place)}</p>
              <h3><a href={`#/${h.finding.slug}/naodi?id=${h.finding.n}`}>{t(h.title)}</a></h3>
              <p>{t(h.text)}{h.more ? ` ${t(h.more)}` : ''}</p>
              {h.source && <p className="hook__source">{t(h.source)}</p>}
              <p className="hook__go" aria-hidden="true">{t({ mk: 'Прочитајте што најдовме', en: 'Read what we found' })} →</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
