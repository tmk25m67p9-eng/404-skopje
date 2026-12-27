/** The accessibility law over all places: under each duty, the findings of every municipality. The home page's cards lead here. */
import { useT } from '../i18n'
import { PLACES } from '../town'
import { lawLead, lawTitle, overall, whyNot } from '../accessOverall'
import { DutyArticle, DutyState, LawFoot } from '../components/AccessLaw'
import { UnreadLine } from '../components/ReadBy'
import { PageHead } from '../components/ui'
import { NlIcon } from '../ui/nl'

export function LawOverall() {
  const t = useT()
  const name = (slug: string) => t(PLACES.find((p) => p.slug === slug)!.name)
  const names = (slugs: string[]) => slugs.map(name).join(', ')
  return (
    <div className="k-container page">
      <PageHead trail={[{ label: { mk: 'Законот за пристапност', en: 'The accessibility law' } }]} title={lawTitle()} lead={lawLead()} />
      <UnreadLine />
      {overall().map(({ d, found, none, unknown, label }) => (
        <section key={d.id} id={d.id} className="lawall" aria-labelledby={`lo-${d.id}`}>
          <h2 id={`lo-${d.id}`}><NlIcon name={d.icon} size="lg" /> {t(d.title)}</h2>
          <p>{t(d.means)}</p>
          <DutyArticle d={d} />
          {found.length ? <>
            <DutyState state="found" label={label} />
            <ul className="lawall__places">
              {found.map((x) => (
                <li key={x.slug}>
                  <strong>{name(x.slug)}</strong>
                  <ul>{x.findings.map((f) => <li key={f.n}><a href={`#/${x.slug}/naodi?id=${f.n}`}>{t(f.title)}</a></li>)}</ul>
                </li>
              ))}
            </ul>
            {none.length > 0 && <p>{t({ mk: 'Не е најден проблем во проверениот дел', en: 'No problem found in what was tested' })}: {names(none)}.</p>}
            {unknown.length > 0 && <p>{t({ mk: 'Без запишан резултат', en: 'No recorded result' })}: {names(unknown)}.</p>}
          </> : <>
            <DutyState state="open" />
            <p>{t(whyNot(d.id, d.why))}</p>
          </>}
        </section>
      ))}
      <LawFoot />
    </div>
  )
}
