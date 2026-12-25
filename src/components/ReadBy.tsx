import { useT, type T } from '../i18n'
import { AREA, FACTS } from '../town'

/**
 * Says plainly that a person has not read most of the findings. Shown only where site.json says so ("mostlyUnread"), because it is
 * a fact about this site and not about every copy: kit/create.mjs leaves it out of a new one, where a person writes the findings.
 */
export const MOSTLY_UNREAD = !!AREA.mostlyUnread

export const READ_BY: T = {
  mk: 'Наодите се направени од јавни страници и документи, со помош на вештачка интелигенција. Повеќето не ги прочитал човек. Секој има извор и датум, за да може сами да го проверите.',
  en: 'The findings were made from public pages and documents with the help of an AI assistant. Most have not been read by a person. Each has a source and a date, so that you can check it yourself.',
}

/** The short form, beside a number of findings. */
export function UnreadLine({ className = 'source' }: { className?: string }) {
  const t = useT()
  if (!MOSTLY_UNREAD) return null
  return <p className={className}>{t({ mk: 'Повеќето наоди не ги прочитал човек.', en: 'Most findings have not been read by a person.' })} <a className="intext" href="#/za-proektot/metod#procitano">{t({ mk: 'Како се направени', en: 'How they were made' })}</a></p>
}

/** The full form, on the page about the method, with what is saved as evidence. */
export function ReadBySection() {
  const t = useT()
  const e = FACTS?.evidence
  if (!MOSTLY_UNREAD) return null
  return (
    <section className="stack" aria-labelledby="procitano">
      <h2 id="procitano">{t({ mk: 'Кој ги прочитал наодите', en: 'Who has read the findings' })}</h2>
      <p>{t(READ_BY)}</p>
      <p>{t({ mk: '„Објавени наоди“ кај една општина значи само дека нејзините наоди се на овој сајт. Не значи дека човек ги прегледал. „Проверено“ со датум кај еден наод значи дека страницата или документот се отворени тој ден, најчесто од програма или од вештачка интелигенција.', en: '“Findings published” beside a municipality means only that its findings are on this site. It does not mean that a person has reviewed them. “Checked” with a date beside a finding means that the page or document was opened on that day, mostly by a program or by the AI assistant.' })}</p>
      {e && <p>{t({
        mk: `Не за секој наод има зачуван доказ. Од ${e.total} наоди, за ${e.picture} е зачувана слика од наведената страница, за ${e.record} само технички запис (адреса, датум и одговор од серверот), а за ${e.none} не е зачувано ништо. Таму останува само изворот.`,
        en: `Not every finding has saved evidence. Of ${e.total} findings, ${e.picture} have a saved picture of the cited page, ${e.record} have only a technical record (address, date and the server’s answer) and ${e.none} have nothing saved. For those there is only the source.`,
      })}</p>}
    </section>
  )
}
