/** The end of the findings page: one question, one tap. It replaced the "Browse by…" lists (16 Dec 2026).
 *  #/naodi#po-institucija arrives here. */
import { agencies } from '../agencies'
import { findingsHref } from '../related'
import { useT } from '../i18n'

export function PlacePick() {
  const t = useT()
  const list = agencies()
  return (
    <section className="placepick" id="po-institucija" aria-labelledby="placepick-h">
      {list.length > 0 && <>
        <h2 id="placepick-h">{t({ mk: 'Барате одредена институција?', en: 'Looking for one institution?' })}</h2>
        <ul>
          {list.map((a) => <li key={a.id}><a href={findingsHref({ i: a.id })}>{t(a.name)}</a></li>)}
        </ul>
      </>}
      <p><a href={findingsHref({ v: 'all' })}>{t({ mk: 'Сите наоди во еден список', en: 'All findings in one list' })} →</a></p>
    </section>
  )
}
