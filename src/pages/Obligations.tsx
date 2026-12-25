import { PageHead } from '../components/ui'
import { Stat } from '../components/Stat'
import { SourceCopy } from '../components/SourceCopy'
import { TOWN } from '../town'
import { useT, type T } from '../i18n'
import { byBody } from '../town/words'

// "1 рок задоцнет", "3 рока задоцнети": Macedonian takes the singular for 1, 21, 31 …
const one = (n: number) => n % 10 === 1 && n % 100 !== 11

/** One number per subpage, counted from the town's data. The hub and the home page both read this list. */
export function obligationCards() {
  const cards: { href: string; n: number | string; text: T; name: T; icon: string }[] = []
  // a zero beside items that were not checked would read as “all fine”: that card is left out (decided 6 Dec 2026)
  const add = (c: (typeof cards)[number], unchecked: boolean) => { if (!(c.n === 0 && unchecked)) cards.push(c) }
  if (TOWN.duties) {
    const n = TOWN.duties.filter((d) => d.status === 'missing').length
    add({ href: '#/obvrski/zakon', n, icon: 'file-text', name: { mk: 'Што законот бара', en: 'What the law requires' }, text: one(n) ? { mk: 'информација што законот ја бара не е пронајдена', en: 'item the law requires was not found' } : { mk: 'информации што законот ги бара не се пронајдени', en: 'items the law requires were not found' } }, TOWN.duties.some((d) => d.status === 'unchecked'))
  }
  if (TOWN.promises) {
    const all = TOWN.promises.commitments as { status: string }[]
    const n = all.filter((p) => p.status === 'not found (searched)').length
    add({ href: '#/obvrski/vetuvanja', n, icon: 'check-circle', name: byBody({ mk: 'Што општината ветила', en: 'What the municipality promised' }, { mk: 'Што градот ветил', en: 'What the City promised' }), text: { mk: `од ${all.length} ветувања не се пронајдени`, en: `of ${all.length} promises were not found` } }, all.some((p) => p.status.startsWith('not checked') || p.status === 'not verified'))
  }
  if (TOWN.callouts && (TOWN.callouts.late.length || TOWN.callouts.notices)) {
    const n = TOWN.callouts.late.length + (TOWN.callouts.notices ? 1 : 0)
    // reports with no found deadline are not late: counted apart
    const u = TOWN.callouts.undated?.length ?? 0
    const late: T = one(n) ? { mk: 'рок задоцнет', en: 'deadline missed' } : { mk: 'рока задоцнети', en: 'deadlines missed' }
    const text: T = !u ? late : { mk: `${late.mk} · ${u} ${one(u) ? 'извештај не е објавен' : 'извештаи не се објавени'}`, en: `${late.en} · ${u} ${u === 1 ? 'report' : 'reports'} not published` }
    cards.push({ href: '#/obvrski/docni', n, icon: 'calendar-x', name: { mk: 'Што доцни или не е објавено', en: 'Late or not published' }, text })
  }
  if (TOWN.schools) {
    const n = TOWN.schools.reduce((sum, d) => sum + Object.values(d.cells).filter((c) => c.s === 'missing').length, 0)
    add({ href: '#/obvrski/ucilishta', n, icon: 'school', name: { mk: 'Училиштата', en: 'The schools' }, text: one(n) ? { mk: 'обврска на училиштата не е пронајдена', en: 'school obligation was not found' } : { mk: 'обврски на училиштата не се пронајдени', en: 'school obligations were not found' } }, TOWN.schools.some((d) => Object.values(d.cells).some((c) => c.s === 'unchecked')))
  }
  return cards
}

/** The hub of "Obligations": one card per subpage, each with one number counted from the town's data. */
export function Obligations() {
  const t = useT()
  const cards = obligationCards()
  return (
    <div className="k-container page">
      <PageHead
        trail={[{ label: { mk: 'Обврски', en: 'Obligations' } }]}
        title={byBody({ mk: 'Што општината е обврзана да покаже', en: 'What the municipality is obliged to show' }, { mk: 'Што градот е обврзан да покаже', en: 'What the City is obliged to show' })}
        // a place without a programme of its own on record is told only about the law
        lead={!TOWN.promises ? { mk: 'Законот бара определени информации да бидат јавни. Тука проверуваме дали ги има.', en: 'The law requires certain information to be public. Here it is checked whether it is there.' } : byBody({ mk: 'Законот и сопствената програма на општината бараат определени информации да бидат јавни. Тука проверуваме дали ги има.', en: 'The law and the municipality’s own programme require certain information to be public. Here it is checked whether it is there.' }, { mk: 'Законот и сопствената програма на градот бараат определени информации да бидат јавни. Тука е проверено дали ги има.', en: 'The law and the City’s own programme require certain information to be public. Here it is checked whether it is there.' })}
      />
      <ul className="stats--light">
        {cards.map((c) => <Stat key={c.href} href={c.href} n={c.n} icon={c.icon} tone="red" label={t(c.text)} note={`${t(c.name)} →`} />)}
      </ul>
      {TOWN.callouts?.pending?.map((p) => (
        <p key={p.id}>{t(p.text)} <a href={p.page}>{t({ mk: 'Страницата за буџет', en: 'The budget page' })}</a> · <SourceCopy doc="budget" /> · <SourceCopy doc="programme" /></p>
      ))}
    </div>
  )
}
