import { NlAccordion, NlAccordionItem, NlDescription, NlDescriptionList } from '../ui/nl'
import { useT } from '../i18n'
import { BRAND } from '../brand'
import { TOWN } from '../town'
import { DKSK, INDICATORS } from '../content/redflags'

export function ProcurementSection() {
  const t = useT()
  return (
    <section className="stack" aria-labelledby="nabavki">
      <h2 id="nabavki">{t({ mk: 'Јавни набавки и пријавување', en: 'Public procurement and reporting' })}</h2>

      <div className="stack">
        <h3>{t({ mk: 'Кога износот на договор се менува', en: 'When a contract’s amount changes' })}</h3>
        <ul className="plain-list">
          <li>{t({ mk: 'Прво се пребарува списокот „Измена на склучен договор“ на порталот за јавни набавки.', en: 'First, the list of contract amendments („Измена на склучен договор“) on the procurement portal is searched.' })}</li>
          <li>{t({ mk: 'Секоја измена на износот е наод со ознака „Важно“. Наодот ги дава стариот и новиот износ, проценетата вредност, датумот на известувањето, наведената причина и што таа не кажува.', en: 'Every change of amount is a finding rated Important. It gives the old and new amount, the estimated value, the date of the notice, the reason given and what that reason leaves out.' })}</li>
          <li>{t({ mk: 'Се проверува и дали на сајтот на општината е спомната измената.', en: 'It also says whether the municipality’s own website mentions the amendment.' })}</li>
          <li>{t({ mk: 'Измена што само исправа износ објавен по грешка е со ознака „Мало“, и не наведуваме процент, за да не изгледа како зголемување или кратење.', en: 'An amendment that only corrects an amount published by mistake is rated Small, and we give no percentage, so it does not read as a rise or a cut.' })}</li>
          <li>{t({ mk: 'Објавената измена сама по себе не значи неправилност.', en: 'A published amendment does not by itself mean anything is wrong.' })}</li>
        </ul>
      </div>

      <div className="stack">
        <h3>{t({ mk: 'Што се проверува следно: јавни набавки', en: 'What is checked next: public procurement' })}</h3>
        <p>{t({ mk: 'Осум стандардни прашања за јавните податоци. Ништо од ова уште не е проверено: методот го објавуваме пред резултатите, за секој да може да го провери.', en: 'Eight standard questions put to public data. None of this has been checked yet: the method is published before the results, so anyone can check it.' })}</p>
        <NlAccordion>
          {INDICATORS.map((ind) => (
            <NlAccordionItem key={ind.id} header={t(ind.name)}>
                <NlDescriptionList>
                  <NlDescription term={t({ mk: 'Прашање', en: 'The question' })}>{t(ind.question)}</NlDescription>
                  <NlDescription term={t({ mk: 'Зошто е важно', en: 'Why it matters' })}>{t(ind.why)}</NlDescription>
                  <NlDescription term={t({ mk: 'Можни оправдани причини', en: 'Innocent explanations' })}>{t(ind.innocent)}</NlDescription>
                  <NlDescription term={t({ mk: 'Од каде податоците', en: 'Where the data is' })}>{t(ind.evidence)}</NlDescription>
                </NlDescriptionList>
            </NlAccordionItem>
          ))}
        </NlAccordion>
      </div>

      <div className="stack">
        <h3>{t({ mk: 'Ако знаете за кривично дело', en: 'If you know of an actual crime' })}</h3>
        <p>{t({ mk: `${t(BRAND.name)} не е истражен орган и не прима такви пријави. Тие не се објавуваат и никого не прозиваме јавно.`, en: `${t(BRAND.name)} is not an investigating body and does not take those reports. They are not published and nobody is confronted.` })}</p>
        <ul className="plain-list">
          <li>{t({ mk: 'Државна комисија за спречување на корупцијата (надворешно тело):', en: 'State Commission for Prevention of Corruption (an external body):' })} <a  href={DKSK} target="_blank" rel="noreferrer">dksk.mk</a></li>
          {TOWN.notes?.reportChannel && <li>{t(TOWN.notes.reportChannel)}</li>}
          <li>{t({ mk: 'Пред да пријавите, разговарајте со правник за заштитата на укажувачите.', en: 'A lawyer: before you report, talk to one about whistleblower protection.' })}</li>
        </ul>
      </div>
    </section>
  )
}
