import { Notice } from '../components/Notice'
import { NlBadge, NlTable, NlTableCell, NlTableHead, NlTableRow } from '../ui/nl'
import { PageHead } from '../components/ui'
import { longDate, useLang, useT, type T } from '../i18n'
import { TOWN, townFile } from '../town'
import type { LegResult } from '../town/types'
import { TESTS } from '../legibilityTests'

const BADGE: Record<LegResult, { v: 'success' | 'danger' | 'warning' | 'neutral'; t: T }> = {
  pass: { v: 'success', t: { mk: 'Поминува', en: 'Pass' } },
  fail: { v: 'danger', t: { mk: 'Не поминува', en: 'Fail' } },
  partial: { v: 'warning', t: { mk: 'Делумно', en: 'Partly' } },
  'not-assessed': { v: 'neutral', t: { mk: 'Не е мерено', en: 'Not assessed' } },
  na: { v: 'neutral', t: { mk: '–', en: '–' } },
}

export function Legibility() {
  const t = useT()
  const { lang } = useLang()
  const L = TOWN.legibility
  if (!L) return <div className="k-container page"><p>{t({ mk: 'Нема податоци.', en: 'No data.' })}</p></div>
  const pdfs = L.items.filter((i) => /PDF/.test(i.format.en))
  const readable = pdfs.filter((i) => i.t2 === 'pass').length
  const partly = pdfs.filter((i) => i.t2 === 'partial').length
  return (
    <div className="k-container page">
      <PageHead
        trail={[{ href: '#/dokumenti', label: { mk: 'Документи', en: 'Documents' } }, { label: { mk: 'Читливост: резултати', en: 'Legibility: results' } }]}
        eyebrow={{ mk: 'Подрачја E, F и K на мерилото', en: 'Yardstick areas E, F and K' }}
        title={{ mk: 'Може ли обичен граѓанин да ги прочита јавните информации?', en: 'Can an ordinary citizen read the public information?' }}
        lead={{ mk: 'Некоја информација може да е скриена поради пропуст, од незнаење или намерно. Тоа не може да се знае и овде никогаш не тврдиме такво нешто. Се мери само едно: дали информацијата е читлива за обичен граѓанин.', en: 'Hidden information may be hidden by omission, by ignorance or on purpose. That cannot be known and is never claimed here. Only one thing is measured: whether the information is legible to an ordinary citizen.' }}
      />
      <Notice kind="note" title={t({ mk: 'Што значи „читливо“', en: 'What “legible” means' })}>
        {t({ mk: 'Одлуките од секоја седница веднаш потоа да се објават на видно место. Да нема документи како слики што не може да се пребаруваат, особено кога станува збор за пари и буџет. Парите и големите проекти да бидат разложени, разбирливи и да може да се пребаруваат.', en: 'The decisions of every meeting should stand in plain view straight after it. No documents that are images and cannot be searched, especially for money and budgets. Money and big projects should be broken down, understandable and searchable.' })}
      </Notice>

      <section className="stack" aria-labelledby="card">
        <h2 id="card">{t({ mk: `Резултати во ${TOWN.name.mk} (${longDate(L.checked, lang)})`, en: `Results in ${TOWN.name.en} (${longDate(L.checked, lang)})` })}</h2>
        <p>{t({ mk: `Од ${pdfs.length} PDF документи или збирки, ${readable} ${readable === 1 ? 'има' : 'имаат'} читлив текст${partly ? ` и ${partly} делумно` : ''}.`, en: `Of ${pdfs.length} PDF documents or sets, ${readable} have readable text${partly ? ` and ${partly} partly` : ''}.` })} <a href="#/za-proektot/metod#citlivost">{t({ mk: 'Што проверуваат T1 до T5 →', en: 'What T1 to T5 check →' })}</a></p>
        <Notice kind="note"><p>{t({ mk: '„Не е мерено“ значи дека тестот не е направен, а не дека е помината проверката.', en: '“Not assessed” means the test was not examined, not that it passes.' })}</p></Notice>
        <div className="tablewrap" tabIndex={0}>
          <NlTable stack>
            <NlTableRow>
              <NlTableHead>{t({ mk: 'Информација', en: 'Information' })}</NlTableHead>
              <NlTableHead>{t({ mk: 'Што е измерено', en: 'What was measured' })}</NlTableHead>
              {TESTS.map((x) => <NlTableHead key={x.k}>{x.k}</NlTableHead>)}
            </NlTableRow>
            {L.items.map((i) => (
              <NlTableRow key={i.id}>
                <NlTableCell><a href={i.url} target="_blank" rel="noreferrer">{t(i.name)}</a><div className="source">{t(i.format)}</div></NlTableCell>
                <NlTableCell>{t(i.facts)}{i.finding && <> <a href={`#/naodi?id=${i.finding}`}>{t({ mk: `Наод № ${i.finding}`, en: `Finding no. ${i.finding}` })}</a></>}</NlTableCell>
                {(['t1', 't2', 't3', 't4', 't5'] as const).map((k) => <NlTableCell key={k}><NlBadge variant={BADGE[i[k]].v} outlined>{t(BADGE[i[k]].t)}</NlBadge></NlTableCell>)}
              </NlTableRow>
            ))}
          </NlTable>
        </div>
        <p className="source">{t({ mk: 'Како сами да проверите PDF: отворете го, обидете се да означите збор и да го пребарате (Ctrl+F). Ако не може, тоа значи дека текстот е слика.', en: 'How to check a PDF yourself: open it, try to select a word and search for it (Ctrl+F). If you cannot, the text is an image.' })}</p>
      </section>

      <section className="stack" aria-labelledby="own">
        <h2 id="own">{t({ mk: 'Овој сајт го поминува својот тест', en: 'This site meets its own test' })}</h2>
        <ul className="plain-list">
          <li>{t({ mk: 'Секоја страница е вистински текст што може да се пребарува. Нема документи како слики.', en: 'Every page is real, searchable text. There are no image documents.' })}</li>
          <li>{t({ mk: 'Пред деталите стои резиме на разбирлив јазик.', en: 'A plain summary comes before the detail.' })}</li>
          <li>{t({ mk: 'Бројките може да се преземат како податоци:', en: 'The numbers can be downloaded as data:' })} <a href={townFile(`data/${TOWN.slug}-findings.csv`)}>{t({ mk: 'наоди (CSV)', en: 'findings (CSV)' })}</a>, <a href={townFile(`data/${TOWN.slug}-findings.json`)}>JSON</a>{TOWN.contracts && <>, <a href={townFile(`data/${TOWN.slug}-contracts.csv`)}>{t({ mk: 'договори (CSV)', en: 'contracts (CSV)' })}</a>, <a href={townFile(`data/${TOWN.slug}-contracts.json`)}>JSON</a></>}.{' '}<a href="#/za-proektot/podatoci">{t({ mk: 'Сите податоци за преземање →', en: 'All data downloads →' })}</a></li>
          <li>{t({ mk: 'Пристапноста е мерена и објавена.', en: 'Accessibility is measured and published.' })} <a href="#/pristapnost">{t({ mk: 'Изјава за пристапност', en: 'Accessibility statement' })}</a></li>
        </ul>
        <p><a href="#/dokumenti/pari">{t({ mk: 'Големите пари, објаснети јасно →', en: 'Big money, plainly →' })}</a></p>
      </section>
    </div>
  )
}
