import { PageHead } from '../components/ui'
import { Stat } from '../components/Stat'
import { CALLOUTS } from '../callouts'
import { SHOW_DRAFTS, TOWN, townFile } from '../town'
import { useJson } from '../useJson'
import { useT, type T } from '../i18n'

/** The hub of "Documents": one card per subpage, each with one number counted from the town's data. */
export function DocumentsHub() {
  const t = useT()
  const sessions = useJson<{ duration: number }[]>(townFile('transcripts/index.json'))
  const cards: { href: string; n: number | string; text: T; name: T; icon: string }[] = []
  const editions = (TOWN.documents ?? []).filter((d) => SHOW_DRAFTS || d.publish).length
  if (editions) cards.push({ href: '#/dokumenti/izdanija', n: editions, icon: 'file-pdf', name: { mk: 'Читливи верзии', en: 'Readable editions' }, text: { mk: 'документи што не се пребаруваа, направени читливи', en: 'documents that could not be searched, made readable' } })
  if (TOWN.checkedTranscript) {
    const hrs = sessions ? Math.round(sessions.reduce((s, i) => s + i.duration, 0) / 3600) : 0
    cards.push({ href: '#/dokumenti/sednici', n: sessions ? sessions.length : '…', icon: 'video-recorder', name: { mk: 'Седници на Советот', en: 'Council sessions' }, text: hrs ? { mk: `седници, околу ${hrs} часа снимка`, en: `sessions, about ${hrs} hours of recording` } : { mk: 'седници на Советот', en: 'Council sessions' } })
  }
  if (TOWN.contractsAll) cards.push({ href: '#/dokumenti/pari', n: TOWN.contractsAll.contracts.length, icon: 'file-text', name: { mk: 'Договори и пари', en: 'Contracts and money' }, text: TOWN.contractsAll.contracts.length % 10 === 1 && TOWN.contractsAll.contracts.length % 100 !== 11 ? { mk: 'договор', en: 'contracts' } : { mk: 'договори', en: 'contracts' } })
  if (TOWN.legibility) cards.push({ href: '#/dokumenti/citlivost', n: TOWN.legibility.items.length, icon: 'eye-slash', name: { mk: 'Читливост: резултати', en: 'Legibility: results' }, text: { mk: 'видови информации измерени', en: 'kinds of information measured' } })
  if (CALLOUTS) cards.push({ href: '#/dokumenti/linkovi', n: CALLOUTS.broken.length + CALLOUTS.unreadable.length, icon: 'link', name: { mk: 'Мртви линкови и нечитливи PDF', en: 'Dead links and unreadable PDFs' }, text: { mk: 'линкови што не се отвораат и PDF што не се читаат', en: 'links that do not open and PDFs that cannot be read' } })
  return (
    <div className="k-container page">
      <PageHead
        trail={[{ label: { mk: 'Документи', en: 'Documents' } }]}
        title={{ mk: 'Јавни документи што може да се користат', en: 'Public documents, made usable' }}
        lead={!TOWN.checkedTranscript ? { mk: 'Јавните документи често тешко се читаат или се расфрлани на разни места. Тука се собрани оние што ги направивме да може да се пребаруваат, секогаш со линк до оригиналот.', en: 'Public documents are often hard to read or scattered. Here are those gathered and made searchable, always with a link to the original.' } : { mk: 'Буџетот, гласниците, седниците и договорите се јавни, но тешко се читаат или се расфрлани на разни места. Тука се собрани и може да се пребаруваат, секогаш со линк до оригиналот.', en: 'The budget, the gazettes, the sessions and the contracts are public, but hard to read or scattered. Here they are gathered and made searchable, always with a link to the original.' }}
      />
      <ul className="stats--light">
        {cards.map((c) => <Stat key={c.href} href={c.href} n={c.n} icon={c.icon} label={t(c.text)} note={`${t(c.name)} →`} />)}
      </ul>
    </div>
  )
}
