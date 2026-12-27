import { useT } from '../../i18n'
import { lawLead, lawHref, lawTitle, overall, placesWithProblem, whyNot } from '../../accessOverall'
import { DutyCard, LawFoot } from '../AccessLaw'
import { Scroller } from '../Hero'

/** The accessibility law over all places: the same row of cards as on a municipality's page, each leading to the findings behind it (pages/LawOverall.tsx). */
export function AreaLaw() {
  const t = useT()
  if (!placesWithProblem()) return null
  return (
    <section className="ah-law" aria-labelledby="law-h">
      <Scroller label={{ mk: 'Законот за пристапност', en: 'The accessibility law' }} head={<>
        <h2 id="law-h">{t(lawTitle())}</h2>
        <p className="ah-lead">{t(lawLead())}</p>
      </>}>
        {overall().map(({ d, found, label }) => found.length
          ? <DutyCard key={d.id} d={d} state="found" label={label} go={{ href: lawHref(d.id), label: { mk: 'Видете каде', en: 'See where' } }} />
          : <DutyCard key={d.id} d={d} state="open" note={whyNot(d.id, d.why)} />)}
      </Scroller>
      <div className="k-container"><LawFoot /></div>
    </section>
  )
}
