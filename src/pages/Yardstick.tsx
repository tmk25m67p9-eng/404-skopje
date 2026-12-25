import { Notice } from '../components/Notice'
import { NlBadge, NlTable, NlTableCell, NlTableHead, NlTableRow } from '../ui/nl'
import { useT } from '../i18n'
import { TOWN } from '../town'
import { standingAndFixed } from '../fixed'
import { register } from '../record'
import { AREAS, COVERAGE, type Coverage } from '../yardstick'

const TONE: Record<Coverage, 'success' | 'warning' | 'neutral'> = { tested: 'success', partial: 'warning', 'not-yet': 'neutral' }

export function YardstickSection() {
  const t = useT()
  const rows = standingAndFixed(register()).standing
  const f = TOWN.findings
  const count = (k: string) => rows.filter((r) => r.area === k).length
  const outside = rows.filter((r) => !r.area).length
  return (
    <section className="stack" aria-labelledby="merilo">
      <h2 id="merilo">{t({ mk: 'Мерилото: што еден граѓанин треба да очекува', en: 'The yardstick: what a citizen should expect' })}</h2>
      <p>{t({ mk: 'Секој сајт на општината се мери според она што граѓанин во земја со јак закон за дигитална управа (ЕУ) би го очекувал, не според тоа што е вообичаено овде. Наодот е разлика меѓу тоа и она што страницата го прави. Никогаш не е тврдење дека е прекршен закон.', en: 'Each municipal website is measured against what a citizen of a country with strong digital-government law (the EU) would expect, not against what is usual here. A finding is a gap between that and what the site does. It is never a claim that a law was broken.' })}</p>
      {f && <Notice kind="note" title={t({ mk: 'Како да се чита', en: 'How to read it' })}>
        {t({ mk: '„Проверено“ значи дека подрачјето е применето на сите страници. „Делумно“ значи само дел. „Уште не“ значи дека не е проверувано. Отсуство на наод не е доказ дека сè е во ред.', en: '“Tested” means the area was run on every site. “Partly” means only part of it. “Not yet” means it has not been looked at. No finding is not proof that all is well.' })}
      </Notice>}
      <div className="tablewrap" tabIndex={0}>
        <NlTable stack>
          <NlTableRow>
            <NlTableHead>{t({ mk: 'Подрачје', en: 'Area' })}</NlTableHead>
            <NlTableHead>{t({ mk: 'Што се очекува', en: 'What is expected' })}</NlTableHead>
            {f && <NlTableHead>{t({ mk: 'Наоди', en: 'Findings' })}</NlTableHead>}
            {f && <NlTableHead>{t({ mk: 'Проверка', en: 'Checked' })}</NlTableHead>}
          </NlTableRow>
          {AREAS.map((a) => {
            const c = (f?.coverage?.[a.k] ?? 'not-yet') as Coverage
            return (
              <NlTableRow key={a.k}>
                <NlTableCell><strong>{a.k}.</strong> {t(a.t)}</NlTableCell>
                <NlTableCell>{t(a.q)}</NlTableCell>
                {f && <NlTableCell>{count(a.k) ? <a href={`#/naodi?area=${a.k}`}>{count(a.k)}</a> : '–'}</NlTableCell>}
                {f && <NlTableCell><NlBadge variant={TONE[c]} outlined>{t(COVERAGE[c])}</NlBadge></NlTableCell>}
              </NlTableRow>
            )
          })}
        </NlTable>
      </div>
      {outside > 0 && <p className="source">{t({ mk: `${outside} записи се за физичкиот свет (вода, невреме, училишта) и не спаѓаат во мерилото. Видете ги во списокот на наоди, со ознаката „Информативно“.`, en: `${outside} entries concern the physical world (water, storms, schools) and fall outside the yardstick. They are in the list of findings, with the label “For information”.` })}</p>}
      <p className="source">{t({ mk: 'Истото мерило може да се користи за која било општина: видете „Направете го во вашиот град“.', en: 'The same yardstick can be used for any municipality: see “Do it in your town”.' })} <a href="#/za-proektot/vo-vashiot-grad">{t({ mk: 'Направете го во вашиот град', en: 'Do it in your town' })}</a></p>
    </section>
  )
}
