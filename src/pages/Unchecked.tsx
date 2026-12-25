import { useT } from '../i18n'
import { splitHash } from '../place'
import { byBody } from '../town/words'
import { AREA, TOWN } from '../town'
import { PageHead } from '../components/ui'
import { Photo } from '../smart/Photo'
import { AccessLaw } from '../components/AccessLaw'

/** A place whose findings are not published. It says so, so nobody reads an empty page as a verdict. */
export function Unchecked() {
  const t = useT()
  // the place's own page also lists the accessibility law's duties; a findings link that lands here does not repeat them
  const home = !splitHash(window.location.hash).page
  return (<>
    <div className="k-container page prose-page">
      <PageHead
        trail={[]}
        title={TOWN.fullName}
        lead={TOWN.law ? byBody({ mk: 'Наодите за оваа општина уште не се објавени.', en: 'The findings for this municipality are not published yet.' }, { mk: 'Наодите за Градот уште не се објавени.', en: 'The findings for the City are not published yet.' }) : { mk: 'Уште нема објавени наоди, а тоа не кажува ништо за сајтот, ни добро ни лошо.', en: 'No findings are published yet, and that says nothing about the website, good or bad.' }}
      />
      {home && TOWN.photo && <figure className="home__photo"><Photo photo={TOWN.photo} eager /></figure>}
      <p><a className="sm-btn sm-btn--blue" href={TOWN.site} target="_blank" rel="noreferrer">{t({ mk: 'Официјалниот сајт', en: 'The official website' })} <span aria-hidden="true">↗</span></a></p>
      <p><a href="#/za-proektot/metod">{t({ mk: 'Како се проверува една општина', en: 'How a municipality is checked' })} <span aria-hidden="true">→</span></a></p>
      <p><a href="#/" data-area>{t({ mk: `Сите општини во ${AREA.name.mk}`, en: `All municipalities in ${AREA.name.en}` })} <span aria-hidden="true">→</span></a></p>
    </div>
    {home && <AccessLaw />}
  </>)
}
