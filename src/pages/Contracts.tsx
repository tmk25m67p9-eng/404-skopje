import { Notice } from '../components/Notice'
import { NlTable, NlTableCell, NlTableHead, NlTableRow } from '../ui/nl'
import { PageHead } from '../components/ui'
import { longDate, useLang, useT, type T, amount } from '../i18n'
import { TOWN } from '../town'
import type { ContractRow } from '../town/types'
import { byBody } from '../town/words'

function Rows({ rows, showBody }: { rows: ContractRow[]; showBody: boolean }) {
  const t = useT()
  const { lang } = useLang()
  return (
    <div className="tablewrap" tabIndex={0}>
      <NlTable>
        <NlTableRow>
          {showBody && <NlTableHead>{t({ mk: 'Општина', en: 'Municipality' })}</NlTableHead>}
          <NlTableHead>{t({ mk: 'Предмет', en: 'Subject' })}</NlTableHead>
          <NlTableHead>{t({ mk: 'Добавувач', en: 'Supplier' })}</NlTableHead>
          <NlTableHead>{t({ mk: 'Износ (ден.)', en: 'Amount (MKD)' })}</NlTableHead>
          <NlTableHead>{t({ mk: 'Датум', en: 'Date' })}</NlTableHead>
        </NlTableRow>
        {rows.map((r, i) => (
          <NlTableRow key={i}>
            {showBody && <NlTableCell>{t(r.body)}</NlTableCell>}
            <NlTableCell>{t(r.subject)}</NlTableCell>
            <NlTableCell>{r.supplier ? `${r.supplier} · ` : ''}{t({ mk: 'рег. бр.', en: 'reg. no.' })} {r.reg}</NlTableCell>
            <NlTableCell>{amount(r.mkd, lang)}</NlTableCell>
            <NlTableCell>{amount(r.date, lang)}</NlTableCell>
          </NlTableRow>
        ))}
      </NlTable>
    </div>
  )
}

export function Contracts() {
  const t = useT()
  const { lang } = useLang()
  const c = TOWN.contracts
  if (!c) return <div className="k-container page"><p>{t({ mk: 'Нема податоци.', en: 'No data.' })}</p></div>
  const when = longDate(c.portal.checked, lang)
  const years = Object.entries(c.own.byYear).map(([y, n]) => `${y}: ${n}`).join(', ')
  const step = (n: string, text: T) => <li key={n}>{t(text)}</li>
  return (
    <div className="k-container page prose-page">
      <PageHead
        trail={[{ href: '#/dokumenti', label: { mk: 'Документи', en: 'Documents' } }, { href: '#/dokumenti/pari', label: { mk: 'Договори и пари', en: 'Contracts and money' } }, { label: { mk: 'Договори за сајтовите', en: 'Website contracts' } }]}
        eyebrow={{ mk: 'Подрачје Л и Е на мерилото', en: 'Yardstick areas L and E' }}
        title={{ mk: 'Кој ги изработува и одржува сајтовите и колку чини тоа', en: 'Who builds and runs the websites, and what it costs' }}
        lead={c.own.websiteContracts === 0
          ? byBody({ mk: `Јавниот систем за набавки (${c.portal.name}) не покажува договор за изработка, редизајн, хостинг или одржување на сајтовите на општината.`, en: `The public procurement system (${c.portal.name}) shows no contract for building, redesigning, hosting or maintaining the municipality’s websites.` }, { mk: `Јавниот систем за набавки (${c.portal.name}) не покажува договор за изработка, редизајн, хостинг или одржување на сајтовите на градот.`, en: `The public procurement system (${c.portal.name}) shows no contract for building, redesigning, hosting or maintaining the City’s websites.` })
          : byBody({ mk: `Договори за сајтовите на општината што ги покажува јавниот систем за набавки (${c.portal.name}): ${c.own.websiteContracts}.`, en: `Contracts for the municipality’s websites shown by the public procurement system (${c.portal.name}): ${c.own.websiteContracts}.` }, { mk: `Договори за сајтовите на градот што ги покажува јавниот систем за набавки (${c.portal.name}): ${c.own.websiteContracts}.`, en: `Contracts for the City’s websites shown by the public procurement system (${c.portal.name}): ${c.own.websiteContracts}.` })}
      />
      <Notice kind="note" title={t({ mk: 'Снимка од системот', en: 'A snapshot of the system' })}>
        {t(byBody({ mk: `Проверено на ${when}, договори од ${c.portal.period.mk}. Не значи дека општината не плаќа ништо: можно е работата да се врши внатре во општината, да е донирана или да е под прагот за објавување. Ова е прашање, а не заклучок.`, en: `Checked on ${when}, contracts from ${c.portal.period.en}. It does not mean the municipality pays nothing: the work may be in-house, donated or below the publication threshold. That is a question, not a conclusion.` }, { mk: `Проверено на ${when}, договори од ${c.portal.period.mk}. Не значи дека градот не плаќа ништо: работата може да е внатрешна, донирана или под прагот за објавување. Тоа е прашање, не заклучок.`, en: `Checked on ${when}, contracts from ${c.portal.period.en}. It does not mean the City pays nothing: the work may be in-house, donated or below the publication threshold. That is a question, not a conclusion.` }))}
      </Notice>
      <section className="stack" aria-labelledby="own">
        <h2 id="own">{t(byBody({ mk: 'Што општината објавува', en: 'What the municipality publishes' }, { mk: 'Што градот објавува', en: 'What the City publishes' }))}</h2>
        <p>{t({ mk: `${TOWN.fullName.mk} има ${c.own.total} ${c.own.total % 10 === 1 && c.own.total % 100 !== 11 ? 'објавен договор' : 'објавени договори'} (${years}). ${c.own.websiteContracts === 0 ? 'Ниту еден не е за сајтовите.' : ''} Во дигиталната област објавува:`, en: `The ${TOWN.fullName.en} has ${c.own.total} published contracts (${years}). ${c.own.websiteContracts === 0 ? 'None is for the websites.' : ''} In the digital area it publishes:` })}</p>
        <Rows rows={c.own.digital} showBody={false} />
      </section>
      {c.plan && (
        <section className="stack" aria-labelledby="plan">
          <h2 id="plan">{t(byBody({ mk: 'Што општината планира за 2026', en: 'What the municipality plans for 2026' }, { mk: 'Што градот планира за 2026', en: 'What the City plans for 2026' }))}</h2>
          <p>{t({ mk: `Во „${c.plan.name.mk}“ (усвоена ${longDate(c.plan.adopted, lang)}) е наведена табела со средства од буџетот за 2026:`, en: `The “${c.plan.name.en}” (adopted ${longDate(c.plan.adopted, lang)}) has a table of budget funds for 2026:` })}</p>
          <div className="tablewrap" tabIndex={0}>
            <NlTable>
              <NlTableRow><NlTableHead>{t({ mk: 'Намена', en: 'Purpose' })}</NlTableHead><NlTableHead>{t({ mk: 'Износ (ден.)', en: 'Amount (MKD)' })}</NlTableHead></NlTableRow>
              {c.plan.lines.map((l, i) => <NlTableRow key={i}><NlTableCell>{t(l.item)}</NlTableCell><NlTableCell>{amount(l.mkd, lang)}</NlTableCell></NlTableRow>)}
              <NlTableRow><NlTableCell><strong>{t({ mk: 'Вкупно', en: 'Total' })}</strong></NlTableCell><NlTableCell><strong>{amount(c.plan.total, lang)}</strong></NlTableCell></NlTableRow>
            </NlTable>
          </div>
          <p className="source">{t(c.plan.note)} <a href={c.plan.url} target="_blank" rel="noreferrer">{t({ mk: 'Програмата (PDF)', en: 'The programme (PDF)' })}</a></p>
        </section>
      )}
      {c.others.length > 0 && <section className="stack" aria-labelledby="others">
        <h2 id="others">{t({ mk: 'Што објавуваат други општини', en: 'What other municipalities publish' })}</h2>
        <p>{t({ mk: `За споредба: договори за сајтови или за нивен хостинг од ${new Set(c.others.map((r) => r.body.mk)).size} општини.`, en: `For comparison: contracts for websites or their hosting from ${new Set(c.others.map((r) => r.body.mk)).size} municipalities.` })}</p>
        <Notice kind="care"><p>{t({ mk: 'Вообичаено е на мал пазар иста фирма да работи за повеќе општини; тоа не е доказ за ништо.', en: 'The same company in several municipalities is usual in a small market and is not evidence of anything.' })}</p></Notice>
        <Rows rows={c.others} showBody />
      </section>}
      <section className="stack" aria-labelledby="limits">
        <h2 id="limits">{t({ mk: 'Ограничувања', en: 'Limits' })}</h2>
        <ul className="plain-list">{c.limits.map((l, i) => <li key={i}>{t(l)}</li>)}</ul>
      </section>
      <section className="stack" aria-labelledby="check">
        <h2 id="check">{t({ mk: 'Како да проверите сами', en: 'How to check it yourself' })}</h2>
        <ol className="plain-list">
          {[
            step('1', { mk: `Отворете ${c.portal.name}, „Склучени договори“.`, en: `Open ${c.portal.name}, “Concluded contracts”.` }),
            step('2', byBody({ mk: 'Во „Договорен орган“ изберете ја општината. Прегледајте ги сите договори и побарајте предмет што спомнува веб, сајт, хостинг или софтвер.', en: 'In “Contracting authority” choose the municipality. Go through all its contracts and look for subjects that mention web, website, hosting, software.' }, { mk: 'Во „Договорен орган“ изберете го градот. Прегледајте ги сите договори и барајте предмет што спомнува веб, сајт, хостинг, софтвер.', en: 'In “Contracting authority” choose the City. Go through all its contracts and look for subjects that mention web, website, hosting, software.' })),
            step('3', { mk: 'Ако нема, поднесете барање за слободен пристап: прашајте кој го направил и го одржува сајтот, на која основа и колку чини тоа.', en: 'If there is none, send a freedom-of-information request: who built and maintains the site, on what basis and at what cost.' }),
          ]}
        </ol>
        <p><a href={c.portal.url} target="_blank" rel="noreferrer">{c.portal.name}</a> · <a href="#/prashaj">{t({ mk: 'Писмо за барање', en: 'Request letter' })}</a></p>
      </section>
    </div>
  )
}
