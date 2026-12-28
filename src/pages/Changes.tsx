import { PageHead } from '../components/ui'
import { seenAgain } from '../fixed'
import { useLang, useT, longDate, type T } from '../i18n'
import { MODE, PLACES, TOWN, hasPlace } from '../town'
import type { ChangeStatus } from '../town/types'

export const CHANGE_STATUS: Record<ChangeStatus, T> = {
  fixed: { mk: 'Поправено', en: 'Fixed' },
  partly: { mk: 'Делумно поправено', en: 'Partly fixed' },
  worse: { mk: 'Полошо', en: 'Worse' },
  disputed: { mk: 'Оспорено', en: 'Disputed' },
  confirmed: { mk: 'Проверено по оспорувањето: наодот важи', en: 'Checked after the objection: the finding holds' },
  corrected: { mk: 'Исправено', en: 'Corrected' },
}

/** The same repair seen at a later check, so that it does not look like a new one (decided 28 December 2026). */
const STILL: Partial<Record<ChangeStatus, T>> = {
  fixed: { mk: 'Сè уште поправено', en: 'Still fixed' },
  partly: { mk: 'Сè уште делумно поправено', en: 'Still partly fixed' },
}

export function Changes() {
  const t = useT()
  const { lang } = useLang()
  const c = TOWN.changes ?? { findings: [], method: [] }
  const newest = <X extends { date: string }>(a: X[]) => [...a].sort((x, y) => y.date.localeCompare(x.date))
  return (
    <div className="k-container page prose-page">
      <PageHead
        trail={[{ href: '#/za-proektot', label: { mk: 'За проектот', en: 'About the project' } }, { label: { mk: 'Што се промени', en: 'What changed' } }]}
        title={{ mk: 'Што се промени', en: 'What changed' }}
      />
      <section className="stack" aria-labelledby="ch-findings">
        <h2 id="ch-findings">{t({ mk: 'Наоди', en: 'Findings' })}</h2>
        {/* "no changes since publication" is said only of a place whose findings are published */}
        {!hasPlace() ? (MODE === 'unchecked'
          ? <p>{t(TOWN.law ? { mk: `Наодите за ${TOWN.fullName.mk} уште не се објавени.`, en: `The findings for the ${TOWN.fullName.en} are not published yet.` } : { mk: `За ${TOWN.fullName.mk} уште нема објавени наоди.`, en: `No findings are published yet for the ${TOWN.fullName.en}.` })}</p>
          : <>
            <p>{t({ mk: 'Промените на наодите се по општина:', en: 'Changes to findings are listed by municipality:' })}</p>
            <ul className="plain-list">{PLACES.filter((p) => p.load).map((p) => <li key={p.slug}><a href={`#/${p.slug}/za-proektot/promeni`}>{t(p.name)}</a></li>)}</ul>
          </>
        ) : c.findings.length ? (
          <ul className="plain-list">
            {newest(c.findings).map((x) => (
              <li key={`${x.finding}-${x.date}`}>
                <strong>{longDate(x.date, lang)}</strong> · <a href={`#/naodi?id=${x.finding}`}>{t({ mk: `Наод ${x.finding}`, en: `Finding ${x.finding}` })}</a> · {t((seenAgain(x) && STILL[x.status]) || CHANGE_STATUS[x.status])}. {x.text && <>{t(x.text)} </>}{x.evidence && <a href={x.evidence} target="_blank" rel="noreferrer">{t({ mk: 'Доказ', en: 'Evidence' })} ↗</a>}
              </li>
            ))}
          </ul>
        ) : (
          <p>{c.launched ? t({ mk: `Нема промени од објавувањето, ${longDate(c.launched, 'mk')}.`, en: `No changes since publication, ${longDate(c.launched, 'en')}.` }) : t({ mk: 'Нема промени од објавувањето.', en: 'No changes since publication.' })}</p>
        )}
      </section>
      <section className="stack" aria-labelledby="ch-method">
        <h2 id="ch-method">{t({ mk: 'Метод и исправки', en: 'Method and corrections' })}</h2>
        {c.method.length ? (
          <ul className="plain-list">
            {newest(c.method).map((x, i) => <li key={i}><strong>{longDate(x.date, lang)}</strong> · {t(x.text)}</li>)}
          </ul>
        ) : <p>{t({ mk: 'Нема запишани исправки.', en: 'No corrections recorded.' })}</p>}
      </section>
    </div>
  )
}
