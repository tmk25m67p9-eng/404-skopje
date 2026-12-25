import { Notice } from '../components/Notice'
import { useState } from 'react'
import { NlTable, NlTableCell, NlTableHead, NlTableRow } from '../ui/nl'
import { PageHead } from '../components/ui'
import { Fold } from '../components/Fold'
import { useT, type T } from '../i18n'
import matrix from '../../data/matrix.json'
import words from '../../data/method.json'
import { checkCard } from './card'
import { methodPage, type Block, type Cell } from './page'
import { CardView } from './CardView'
import type { Check, Matrix } from './types'

const M = matrix as unknown as Matrix
const PAGE = methodPage(M, words)
const AREA = words.areas as Record<string, string>

function CellView({ c }: { c: Cell }) {
  const t = useT()
  return 'href' in c ? <a href={c.href} target="_blank" rel="noreferrer">{t(c.t)} ↗</a> : <>{t(c)}</>
}

function BlockView({ b }: { b: Block }) {
  const t = useT()
  if ('p' in b) return <p>{t(b.p)}</p>
  if ('list' in b) return <ul>{b.list.map((x, i) => <li key={i}>{t(x)}</li>)}</ul>
  if ('h' in b) return <h3>{b.href ? <a href={b.href}>{t(b.h)}</a> : t(b.h)}</h3>
  return (
    <div className="tablewrap" tabIndex={0}>
      <NlTable stack>
        <NlTableRow>{b.table.head.map((h, i) => <NlTableHead key={i}>{t(h)}</NlTableHead>)}</NlTableRow>
        {b.table.rows.map((r, i) => <NlTableRow key={i}>{r.map((c, j) => <NlTableCell key={j}><CellView c={c} /></NlTableCell>)}</NlTableRow>)}
      </NlTable>
    </div>
  )
}

/** One check, drawn only once it is opened: there are over a hundred. */
function CheckItem({ check }: { check: Check }) {
  const t = useT()
  const [open, setOpen] = useState(false)
  const ask: T = { mk: check.card.mk.ask, en: check.ask }
  return (
    <details className="icheck" onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}>
      <summary><span className="icheck__id">{check.id}</span> {t(ask)}</summary>
      {open && <CardView check={checkCard(M, check)} />}
    </details>
  )
}

/** Preview only (#/metod): how we check, and every check as a card. */
export default function Method() {
  const t = useT()
  const areas = [...new Set(M.checks.map((c) => c.area))]
  return (
    <div className="k-container page method">
      <PageHead
        trail={[{ href: '#/za-proektot', label: { mk: 'За проектот', en: 'About the project' } }, { label: PAGE.title }]}
        title={PAGE.title}
        lead={{ mk: 'Што проверуваме, по кои правила, колку сме сигурни и што не можеме да кажеме.', en: 'What we check, by which rules, how sure we are and what we cannot say.' }}
      />
      <Notice kind="care" title={t({ mk: 'Преглед, не е објавено', en: 'A preview, not published' })}>{t(PAGE.status)}</Notice>
      {PAGE.sections.map((s, i) => (
        <Fold key={s.id} id={s.id} title={t(s.title)} open={i < 2}>
          {s.blocks.map((b, j) => <BlockView key={j} b={b} />)}
        </Fold>
      ))}
      <Fold id="checks" title={t({ mk: 'Сите проверки', en: 'All the checks' })} count={M.checks.length}>
        {areas.map((a) => (
          <section key={a}>
            <h3>{t({ mk: AREA[a], en: a })}</h3>
            {M.checks.filter((c) => c.area === a).map((c) => <CheckItem key={c.id} check={c} />)}
          </section>
        ))}
      </Fold>
    </div>
  )
}
