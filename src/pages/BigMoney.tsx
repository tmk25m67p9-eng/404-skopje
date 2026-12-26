import { Notice } from '../components/Notice'
import { useMemo, useState } from 'react'
import { NlBadge, NlInput, NlPagination, NlSelect, NlSelectOption, NlTable, NlTableCell, NlTableHead, NlTableRow } from '../ui/nl'
import { PageHead } from '../components/ui'
import { longDate, millions, mkd, useLang, useT, type T } from '../i18n'
import { TOWN, townFile } from '../town'
import { byBody } from '../town/words'
import { useStepTop } from '../useStepTop'

const CAT: Record<string, T> = {
  roads: { mk: 'Улици и патишта', en: 'Streets and roads' }, water: { mk: 'Вода и канализација', en: 'Water and sewage' }, lighting: { mk: 'Улично осветлување и струја', en: 'Street lighting and electricity' },
  buildings: { mk: 'Објекти и наследство', en: 'Buildings and heritage' }, sport: { mk: 'Спорт и игралишта', en: 'Sport and playgrounds' }, 'public-space': { mk: 'Јавен простор', en: 'Public space' },
  services: { mk: 'Услуги', en: 'Services' }, social: { mk: 'Социјална помош', en: 'Social help' }, admin: { mk: 'Администрација', en: 'Administration' }, design: { mk: 'Проекти и студии', en: 'Design and studies' }, supplies: { mk: 'Набавки на опрема и материјал', en: 'Equipment and supplies' },
  events: { mk: 'Настани и украсување', en: 'Events and decorations' }, it: { mk: 'Информатика', en: 'IT' }, transport: { mk: 'Превоз', en: 'Transport' }, fleet: { mk: 'Возила', en: 'Vehicles' }, environment: { mk: 'Животна средина', en: 'Environment' }, other: { mk: 'Друго', en: 'Other' },
}
const ENDED: T = { mk: 'Раскинат, според порталот', en: 'Terminated, according to the portal' }
/** Said in place of a percentage, which would read as a real rise or cut. */
const NO_PERCENT: Record<string, T> = {
  corrected: { mk: 'исправен износ', en: 'amount corrected' },
  entered: { mk: 'погрешно внесен износ, подоцна исправен', en: 'amount entered by mistake, later corrected' },
  note: { mk: 'видете ја забелешката', en: 'see the note' },
}
const val = (e: Event) => (e.target as HTMLInputElement).value

export function BigMoney() {
  const t = useT()
  const { lang } = useLang()
  const A = TOWN.contractsAll
  const rows = A?.contracts ?? []
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [year, setYear] = useState('all')
  const [page, setPage] = useState(1)
  const [turn, setTurn] = useState(0) // page buttons only: changing a filter must not move the reader
  const listTop = useStepTop<HTMLElement>(turn)
  const stats = useMemo(() => {
    const total = rows.reduce((s, r) => s + (r.value ?? 0), 0)
    const byYear: Record<string, { n: number; v: number }> = {}
    const byCat: Record<string, { n: number; v: number }> = {}
    rows.forEach((r) => {
      const y = r.date.slice(0, 4)
      ;(byYear[y] ??= { n: 0, v: 0 }).n++
      byYear[y].v += r.value ?? 0
      ;(byCat[r.category] ??= { n: 0, v: 0 }).n++
      byCat[r.category].v += r.value ?? 0
    })
    const top = [...rows].sort((a, b) => (b.value ?? 0) - (a.value ?? 0))
    // "other" is not an area, so it is never named among the biggest
    const lead = Object.keys(byCat).filter((k) => k !== 'other').sort((a, b) => byCat[b].v - byCat[a].v).slice(0, 3)
    const ended = rows.filter((r) => r.terminated)
    return { ended: { n: ended.length, v: ended.reduce((s, r) => s + (r.value ?? 0), 0) }, total, byYear, byCat, top, top10: top.slice(0, 10).reduce((s, r) => s + (r.value ?? 0), 0), lead, leadValue: lead.reduce((s, k) => s + byCat[k].v, 0) }
  }, [rows])
  if (!A) return <div className="k-container page"><p>{t({ mk: 'Нема податоци.', en: 'No data.' })}</p></div>
  const years = Object.keys(stats.byYear).sort()
  const shown = rows.filter(
    (r) =>
      (cat === 'all' || r.category === cat) &&
      (year === 'all' || r.date.startsWith(year)) &&
      (!q.trim() || `${r.subject} ${r.supplier} ${r.reg} ${r.n ?? ''}`.toLowerCase().includes(q.trim().toLowerCase())),
  )
  const pct = (v: number) => { const x = ((v / stats.total) * 100).toFixed(1); return lang === 'mk' ? `${x.replace('.', ',')} %` : `${x}%` }
  const change = (before: number, after: number) => {
    if (!before) return '–'
    const x = (((after - before) / before) * 100).toFixed(1)
    const sign = after > before ? '+' : ''
    return lang === 'mk' ? `${sign}${x.replace('.', ',')} %` : `${sign}${x}%`
  }
  const vatKnown = !!A.amendments?.rows.length
  const plain = (n: string | null, subject: string) => (lang === 'en' && n && A.plainEn?.[n]) || subject
  return (
    <div className="k-container page">
      <PageHead
        trail={[{ href: '#/dokumenti', label: { mk: 'Документи', en: 'Documents' } }, { label: { mk: 'Договори и пари', en: 'Contracts and money' } }]}
        eyebrow={{ mk: 'Подрачје Е на мерилото', en: 'Yardstick area E' }}
        title={{ mk: 'Големите пари, објаснети јасно', en: 'Big money, plainly' }}
        lead={byBody({ mk: `Општината склучила ${rows.length} ${rows.length % 10 === 1 && rows.length % 100 !== 11 ? 'договор вреден' : 'договори вредни'} околу ${millions(stats.total, lang)} од ${years[0]} до ${years[years.length - 1]}. ${TOWN.notes?.contractsOnSite?.mk ?? ''} Тука се прикажани поединечно, со пребарување и можност за преземање.`, en: `The municipality concluded ${rows.length} contracts worth about ${millions(stats.total, lang)} from ${years[0]} to ${years[years.length - 1]}. ${TOWN.notes?.contractsOnSite?.en ?? ''} Here they are broken down, searchable and downloadable.` }, { mk: `Градот склучил ${rows.length} договори вредни околу ${millions(stats.total, lang)} од ${years[0]} до ${years[years.length - 1]}. ${TOWN.notes?.contractsOnSite?.mk ?? ''} Тука се прикажани поединечно, со пребарување и можност за преземање.`, en: `The City concluded ${rows.length} contracts worth about ${millions(stats.total, lang)} from ${years[0]} to ${years[years.length - 1]}. ${TOWN.notes?.contractsOnSite?.en ?? ''} Here they are broken down, searchable and downloadable.` })}
      />
      <Notice kind="note" title={t({ mk: 'Состојба на податоците', en: 'A snapshot' })}>
        {t({ mk: `Преземено од националниот портал за јавни набавки на ${longDate(A.fetched, lang)}. Износите се како што ги покажува порталот, а категориите се доделени автоматски според зборовите во предметот, па може да има грешки. Не е проверено дали износите вклучуваат ДДВ${vatKnown ? ', освен во табелата „Измени на договори“' : ''}.${A.changed ? ` ${A.changed.mk}` : ''}`, en: `Taken from the national public procurement portal on ${longDate(A.fetched, lang)}. Amounts are as the portal shows them; categories are assigned automatically from words in the subject and may be wrong. Whether amounts include VAT was not checked${vatKnown ? ', except in the table “Contract amendments”' : ''}.${A.changed ? ` ${A.changed.en}` : ''}` })}
      </Notice>

      <section className="stack" aria-labelledby="nums">
        <h2 id="nums">{t({ mk: 'Накратко', en: 'In short' })}</h2>
        <ul className="plain-list">
          <li>{t({ mk: `${rows.length} ${rows.length % 10 === 1 && rows.length % 100 !== 11 ? 'договор' : 'договори'}, вкупно ${mkd(Math.round(stats.total), lang)} денари.`, en: `${rows.length} contracts, ${mkd(Math.round(stats.total), lang)} denars in total.` })}</li>
          {stats.ended.n > 0 && <li>{t({ mk: `Порталот означува ${stats.ended.n === 1 ? 'еден договор како раскинат, вреден' : `${stats.ended.n} договори како раскинати, вредни`} ${mkd(Math.round(stats.ended.v), lang)} денари${A.terminatedChecked ? ` (проверено на ${longDate(A.terminatedChecked, lang)})` : ''}. ${stats.ended.n === 1 ? 'И тој е' : 'И тие се'} во збировите на оваа страница.`, en: `The portal marks ${stats.ended.n === 1 ? 'one contract' : `${stats.ended.n} contracts`} as terminated, worth ${mkd(Math.round(stats.ended.v), lang)} denars${A.terminatedChecked ? ` (checked on ${longDate(A.terminatedChecked, lang)})` : ''}. ${stats.ended.n === 1 ? 'It is' : 'They are'} included in the totals on this page.` })}</li>}
          <li>{t({ mk: `Десетте најголеми договори се ${pct(stats.top10)} од вкупниот износ.`, en: `The ten biggest contracts are ${pct(stats.top10)} of the total.` })}</li>
          <li>{t({ mk: `Најголемиот договор: ${millions(stats.top[0].value ?? 0, lang)} (${stats.top[0].date.slice(0, 4)}).`, en: `The biggest single contract: ${millions(stats.top[0].value ?? 0, lang)} (${stats.top[0].date.slice(0, 4)}).` })}</li>
          <li>{t({ mk: `Трите најголеми области (${stats.lead.map((k) => (CAT[k] ?? CAT.other).mk.toLowerCase()).join('; ')}) заедно се ${pct(stats.leadValue)} од парите (види подолу).`, en: `The three biggest areas (${stats.lead.map((k) => (CAT[k] ?? CAT.other).en.toLowerCase()).join('; ')}) together take ${pct(stats.leadValue)} of the money (see below).` })}</li>
        </ul>
        <div className="tablewrap" tabIndex={0}>
          <NlTable>
            <NlTableRow><NlTableHead>{t({ mk: 'Година (по датум на договор)', en: 'Year (by contract date)' })}</NlTableHead><NlTableHead>{t({ mk: 'Договори', en: 'Contracts' })}</NlTableHead><NlTableHead>{t({ mk: 'Вредност', en: 'Value' })}</NlTableHead></NlTableRow>
            {
              years.map((y) => (
                <NlTableRow key={y}>
                  <NlTableCell>{y}</NlTableCell>
                  <NlTableCell>{stats.byYear[y].n}</NlTableCell>
                  <NlTableCell>{millions(stats.byYear[y].v, lang)}</NlTableCell>
                </NlTableRow>
              ))
            }
          </NlTable>
        </div>
      </section>

      <section className="stack" aria-labelledby="cats">
        <h2 id="cats">{t({ mk: 'На што одат парите', en: 'What the money is for' })}</h2>
        <div className="tablewrap" tabIndex={0}>
          <NlTable>
            <NlTableRow><NlTableHead>{t({ mk: 'Категорија', en: 'Category' })}</NlTableHead><NlTableHead>{t({ mk: 'Договори', en: 'Contracts' })}</NlTableHead><NlTableHead>{t({ mk: 'Вредност', en: 'Value' })}</NlTableHead><NlTableHead>{t({ mk: 'Удел', en: 'Share' })}</NlTableHead></NlTableRow>
            {
              Object.entries(stats.byCat)
                .sort((a, b) => b[1].v - a[1].v)
                .map(([k, v]) => (
                  <NlTableRow key={k}>
                    <NlTableCell>{t(CAT[k] ?? CAT.other)}</NlTableCell>
                    <NlTableCell>{v.n}</NlTableCell>
                    <NlTableCell>{millions(v.v, lang)}</NlTableCell>
                    <NlTableCell>{pct(v.v)}</NlTableCell>
                  </NlTableRow>
                ))
            }
          </NlTable>
        </div>
      </section>

      <section className="stack" aria-labelledby="big">
        <h2 id="big">{t({ mk: 'Дваесетте најголеми', en: 'The twenty biggest' })}</h2>
        <p>{t({ mk: 'Кај секој има број на оглас, за да го најдете на порталот.', en: 'Each has a notice number so you can find it on the portal.' })}</p>
        <div className="tablewrap" tabIndex={0}>
          <NlTable>
            <NlTableRow><NlTableHead>{t({ mk: 'Предмет', en: 'What it is' })}</NlTableHead><NlTableHead>{t({ mk: 'Вредност', en: 'Value' })}</NlTableHead><NlTableHead>{t({ mk: 'Датум', en: 'Date' })}</NlTableHead><NlTableHead>{t({ mk: 'Број на оглас', en: 'Notice no.' })}</NlTableHead></NlTableRow>
            {stats.top.slice(0, 20).map((r) => (
              <NlTableRow key={`${r.n}${r.date}${r.value}${r.reg}`}>
                <NlTableCell>{plain(r.n, r.subject)}{lang === 'en' && r.n && A.plainEn?.[r.n] && <div className="source">{r.subject}</div>}{r.terminated && <div className="source"><strong>{t(ENDED)}</strong></div>}</NlTableCell>
                <NlTableCell>{millions(r.value ?? 0, lang)}</NlTableCell>
                <NlTableCell>{r.date}</NlTableCell>
                <NlTableCell>{r.n ?? '–'}</NlTableCell>
              </NlTableRow>
            ))}
          </NlTable>
        </div>
      </section>

      {A.amendments && (
        <section className="stack" aria-labelledby="amend">
          <h2 id="amend">{t({ mk: 'Измени на договори', en: 'Contract amendments' })}</h2>
          <p>{t({ mk: `На ${longDate(A.amendments.fetched, lang)} порталот покажуваше известувања за измена на склучен договор: ${A.amendments.notices}. Кај ${A.amendments.rows.length} од нив е променета вредноста. Измената сама по себе не значи неправилност; законската причина е наведена во известувањето. Секој договор со изменета вредност е и наод, со наведената причина${A.amendments.rows.some((r) => r.note) ? ', освен каде што има забелешка' : ''}. Износите во табелата се со вклучен ДДВ, како што пишува во известувањата. Анексите не се читани.`, en: `On ${longDate(A.amendments.fetched, lang)} the portal showed ${A.amendments.notices} notices of an amended contract. In ${A.amendments.rows.length} of them the value changed. An amendment in itself does not mean anything is wrong; the legal ground is given in the notice. Each contract with a changed value is also a finding, with the reason given${A.amendments.rows.some((r) => r.note) ? ', except where there is a note' : ''}. The amounts in the table include VAT, as the notices say. The annexes were not read.` })}</p>
          {A.amendments.rows.length > 0 && <div className="tablewrap" tabIndex={0}>
            <NlTable>
              <NlTableRow><NlTableHead>{t({ mk: 'Предмет', en: 'Subject' })}</NlTableHead><NlTableHead>{t({ mk: 'Од (ден.)', en: 'From (MKD)' })}</NlTableHead><NlTableHead>{t({ mk: 'На (ден.)', en: 'To (MKD)' })}</NlTableHead><NlTableHead>{t({ mk: 'Разлика', en: 'Difference' })}</NlTableHead><NlTableHead>{t({ mk: 'Објавено', en: 'Published' })}</NlTableHead></NlTableRow>
              {A.amendments.rows.map((r) => (
                <NlTableRow key={r.id}>
                  <NlTableCell>{r.subject}<div className="source"><a href={`https://e-nabavki.gov.mk/PublicAccess/home.aspx#/dossie-accp-change-contract/${r.id}`} target="_blank" rel="noreferrer">{t({ mk: 'Известување', en: 'Notice' })} {r.n}</a></div>{r.note && <div className="source">{t(r.note)}</div>}</NlTableCell>
                  <NlTableCell>{mkd(Math.round(r.before), lang)}</NlTableCell>
                  <NlTableCell>{mkd(Math.round(r.after), lang)}</NlTableCell>
                  <NlTableCell>{r.noPercent ? t(NO_PERCENT[r.noPercent]) : change(r.before, r.after)}</NlTableCell>
                  <NlTableCell>{r.published ?? '–'}</NlTableCell>
                </NlTableRow>
              ))}
            </NlTable>
          </div>}
        </section>
      )}

      <section className="stack" aria-labelledby="all" ref={listTop}>
        <h2 id="all">{t({ mk: 'Сите договори, пребарливо', en: 'Every contract, searchable' })}</h2>
        <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
          <NlInput label={t({ mk: 'Пребарување', en: 'Search' })} type="search" name="cq" placeholder={t({ mk: 'на пр. булевар, канализација, осветлување', en: 'e.g. boulevard, sewage, lighting' })} onInput={(e) => { setQ(val(e)); setPage(1) }} />
          <NlSelect label={t({ mk: 'Категорија', en: 'Category' })} name="cat" value={cat} onChange={(e) => { setCat(val(e) || 'all'); setPage(1) }}>
            <NlSelectOption value="all">{t({ mk: 'Сите', en: 'All' })}</NlSelectOption>
            {Object.keys(stats.byCat).map((k) => <NlSelectOption key={k} value={k}>{t(CAT[k] ?? CAT.other)}</NlSelectOption>)}
          </NlSelect>
          <NlSelect label={t({ mk: 'Година', en: 'Year' })} name="year" value={year} onChange={(e) => { setYear(val(e) || 'all'); setPage(1) }}>
            <NlSelectOption value="all">{t({ mk: 'Сите', en: 'All' })}</NlSelectOption>
            {years.map((y) => <NlSelectOption key={y} value={y}>{y}</NlSelectOption>)}
          </NlSelect>
        </form>
        <p className="source" aria-live="polite">{t({ mk: `Прикажани ${shown.length} од ${rows.length}, вкупно ${millions(shown.reduce((s, r) => s + (r.value ?? 0), 0), lang)}`, en: `Showing ${shown.length} of ${rows.length}, ${millions(shown.reduce((s, r) => s + (r.value ?? 0), 0), lang)} in total` })}</p>
        {shown.length === 0 && <p>{t({ mk: 'Нема договори за овие филтри.', en: 'No contracts match these filters.' })}</p>}
        {shown.length > 0 && (
          <table className="rtable">
            <caption className="sr">{t({ mk: 'Сите договори', en: 'Every contract' })}</caption>
            <thead><tr><th scope="col">{t({ mk: 'Предмет', en: 'Subject' })}</th><th scope="col">{t({ mk: 'Категорија', en: 'Category' })}</th><th scope="col">{t({ mk: 'Вредност (ден.)', en: 'Value (MKD)' })}</th><th scope="col">{t({ mk: 'Датум', en: 'Date' })}</th></tr></thead>
            <tbody>
              {shown.slice((page - 1) * 15, page * 15).map((r, i) => (
                // lots of one tender can be identical in every field shown, so the position is part of the key
                <tr key={`${r.n}${r.date}${r.value}${r.subject}${r.reg}${i}`}>
                  <th scope="row">{plain(r.n, r.subject)}<div className="source">{r.supplier ? `${r.supplier} · ` : ''}{t({ mk: 'рег. бр.', en: 'reg. no.' })} {r.reg} · {r.n ?? '–'}</div>{r.terminated && <div className="source"><strong>{t(ENDED)}</strong></div>}</th>
                  <td data-label={t({ mk: 'Категорија', en: 'Category' })}><NlBadge variant="neutral" outlined>{t(CAT[r.category] ?? CAT.other)}</NlBadge></td>
                  <td data-label={t({ mk: 'Вредност', en: 'Value' })}>{r.value != null ? mkd(Math.round(r.value), lang) : '–'}</td>
                  <td data-label={t({ mk: 'Датум', en: 'Date' })}>{r.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {shown.length > 15 && <NlPagination dataLength={shown.length} currentPage={page} itemsPerPage={15} onPageChange={(n: number) => { setPage(n); setTurn((n) => n + 1) }} />}
        <p className="source">{t({ mk: 'За преземање:', en: 'Download:' })} <a href={townFile(`data/${TOWN.slug}-contracts.csv`)}>CSV</a>, <a href={townFile(`data/${TOWN.slug}-contracts.json`)}>JSON</a>{' '}<a href="#/za-proektot/podatoci">{t({ mk: 'Сите податоци за преземање →', en: 'All data downloads →' })}</a></p>
      </section>

      <section className="stack" aria-labelledby="find">
        <h2 id="find">{t({ mk: 'Како да го најдете на порталот', en: 'How to find one on the portal' })}</h2>
        <ol className="plain-list">
          <li>{t({ mk: 'Отворете e-nabavki.gov.mk, „Склучени договори“.', en: 'Open e-nabavki.gov.mk, “Concluded contracts”.' })}</li>
          <li>{t({ mk: `Во „Број на оглас“ внесете го бројот од табелата, на пример ${stats.top[0]?.n}.`, en: `In “Notice number” enter the number from the table, for example ${stats.top[0]?.n}.` })}</li>
          <li>{t(byBody({ mk: 'Или во „Договорен орган“ изберете ја општината.', en: 'Or in “Contracting authority” choose the municipality.' }, { mk: 'Или во „Договорен орган“ изберете го градот.', en: 'Or in “Contracting authority” choose the City.' }))}</li>
        </ol>
        <h3>{t({ mk: 'Ограничувања', en: 'Limits' })}</h3>
        <ul className="plain-list">
          <li>{t({ mk: 'Порталот содржи договори само од 2023 година наваму.', en: 'The portal holds contracts from 2023 onwards only.' })}</li>
          <li>{t(byBody({ mk: 'Само договори на самата општина. Јавните претпријатија и установи не се вклучени.', en: 'Only the municipality’s own contracts. Public enterprises and institutions are not included.' }, { mk: 'Само договори на самиот град. Јавните претпријатија и установи не се вклучени.', en: 'Only the City’s own contracts. Public enterprises and institutions are not included.' }))}</li>
          <li>{t({ mk: 'Износот на договорот не е исто што и исплатениот износ. Не е проверено колку е исплатено.', en: 'A contract’s value is not the same as what was paid. How much was paid was not checked.' })}</li>
        </ul>
        <p>{TOWN.contracts && <a href="#/dokumenti/pari/veb">{t({ mk: 'Договори за сајтови →', en: 'Website contracts →' })}</a>}{TOWN.contracts && TOWN.legibility && ' · '}{TOWN.legibility && <a href="#/dokumenti/citlivost">{t({ mk: 'Читливост →', en: 'Legibility →' })}</a>}</p>
      </section>
    </div>
  )
}
