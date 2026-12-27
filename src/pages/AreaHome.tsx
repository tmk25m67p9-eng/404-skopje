import { useState, type ComponentType } from 'react'
import { useLang, useT } from '../i18n'
import { AREA, FACTS, PLACES, TOWN } from '../town'
import type { BudgetLine } from '../town/types'
import { HOME_COPY as C } from '../homeCopy'
import { PlaceMap } from '../components/PlaceMap'
import { Opening } from '../components/area/Opening'
import { AreaLaw } from '../components/area/AreaLaw'
import { AskLine } from '../components/area/AskLine'
import { sorted } from '../smart/placeList'
import { UnreadLine } from '../components/ReadBy'
import '../styles/areahome.css'

/** Not left to the browser, which may not know Macedonian: thousands take a point and decimals a comma there. */
const num = (n: number, lang: string) => {
  const [whole, part] = String(n).split('.')
  const grouped = whole.replace(/\B(?=(\d{3})+$)/g, lang === 'mk' ? '.' : ',')
  return part ? `${grouped}${lang === 'mk' ? ',' : '.'}${part}` : grouped
}

/** The line of a published budget shown as the first of the examples, beside the rest of its town's data. A copy of the project without one leaves that card out. */
const LINES = import.meta.glob<BudgetLine>('../towns/*/budget-line.ts', { eager: true, import: 'LINE' })
const tried = FACTS?.tries.budget
/** The working examples made for this list, kept with the place listed first. */
const Examples = Object.values(import.meta.glob<ComponentType<{ budget?: BudgetLine }>>('../towns/*/Examples.tsx', { eager: true, import: 'default' }))[0]
const line = tried && LINES[`../towns/${tried.slug}/budget-line.ts`]

/**
 * The home page of a list of places:
 *   1. what the site is, and what should be possible on a municipality's site   2. find your own place
 *   3. what was found, the budget line first, then the accessibility law over all places   4. ask for what is missing   5. who else this is for
 * It gives totals over all places and single examples, never one place beside another by how much was found.
 */
export function AreaHome() {
  const t = useT()
  const { lang } = useLang()
  const [near, setNear] = useState('')
  const docTitle = t({ mk: `Проверка на ${AREA.scope.mk}`, en: `A check of ${AREA.scope.en}` })
  const right = t(AREA.title ?? { mk: 'Имате право да знаете. Општините имаат обврска да покажат.', en: 'You have the right to know. The municipalities have the duty to show.' })
  const left = PLACES.filter((p) => !p.checked)
  const checked = FACTS?.checked ?? 0
  const budgets = FACTS?.patterns.find((p) => p.id === 'budget')?.count ?? 0
  const many = budgets === checked ? { mk: `сите ${checked}`, en: `all ${checked}` } : { mk: `барем ${budgets} од ${checked}`, en: `at least ${budgets} of ${checked}` }
  // how widespread it is, said once: on the card with the budget line, or beside the list of places where there is no such card
  const wide = budgets > 1 && { mk: `Буџет што не може целосно да се пребара најдовме во ${many.mk} општини.`, en: `A budget that cannot be fully searched was found in ${many.en} municipalities.` }
  const bn = Math.round((FACTS?.contracts.mkd ?? 0) / 1e8) / 10
  const ended = FACTS?.contracts.ended
  const endedBn = Math.round((ended?.mkd ?? 0) / 1e7) / 100

  return (
    <div className="areahome">
      <Opening docTitle={docTitle} />

      <section className="ah-where" aria-labelledby="places-h">
        <div className="k-container">
          <h2 id="places-h">{t({ mk: 'Како е кај вас?', en: 'How is it where you live?' })}</h2>
          <p className="ah-lead">
            {!line && wide && <>{t(wide)} {AREA.counted && t(AREA.counted)} </>}
            {t({ mk: 'Изберете ја вашата општина и видете што најдовме таму.', en: 'Choose your municipality and see what was found there.' })}
            {left.length > 0 && ` ${t({ mk: `Уште нема објавени наоди за: ${left.map((p) => p.name.mk).join(', ')}.`, en: `No findings published yet for: ${left.map((p) => p.name.en).join(', ')}.` })}`}
          </p>
          <UnreadLine />
          <div className={FACTS?.map ? 'ah-places ah-places--map' : 'ah-places'}>
            {FACTS?.map && <PlaceMap map={FACTS.map} near={near} onNear={setNear} />}
            <ul className="ah-names">
              {sorted(PLACES, lang).map((p) => (
                <li key={p.slug}><a href={`#/${p.slug}`} className={near === p.slug ? 'is-near' : undefined} onMouseEnter={() => setNear(p.slug)} onMouseLeave={() => setNear('')} onFocus={() => setNear(p.slug)} onBlur={() => setNear('')}>{t(p.name)} <span aria-hidden="true">→</span></a></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {Examples && <Examples budget={line} />}

      <AreaLaw />

      <section className="ah-ask" aria-labelledby="ask-h">
        <div className="k-container">
          <h2 id="ask-h">{right}</h2>
          <p className="ah-lead">{t({ mk: 'Она што не можете да го најдете, побарајте го. По закон, институцијата мора да ви одговори најдоцна за 20 дена.', en: 'What you cannot find, ask for. By law, the institution must answer you within 20 days.' })}</p>
          <AskLine />
        </div>
      </section>

      <section className="ah-who" aria-labelledby="who-h">
        <div className="k-container">
          <h2 id="who-h">{t({ mk: 'Користете го и вие', en: 'Use it yourself' })}</h2>
          <div className="ah-who__grid">
            {FACTS && <div>
              <h3>{t({ mk: 'Истражувате?', en: 'Researching?' })}</h3>
              <p>{t({ mk: `${num(FACTS.findings, 'mk')} наоди со извор и датум и ${num(FACTS.contracts.n, 'mk')} договори за јавни набавки, вредни ${num(bn, 'mk')} милијарди денари, во табели за преземање.`, en: `${num(FACTS.findings, 'en')} findings with a source and a date, and ${num(FACTS.contracts.n, 'en')} public contracts worth ${num(bn, 'en')} billion denars, in tables to download.` })}{!!ended?.n && ` ${t({ mk: `Во збирот ${ended.n === 1 ? 'е и 1 договор што порталот го означува како раскинат, вреден' : `се и ${num(ended.n, 'mk')} договори што порталот ги означува како раскинати, вредни`} ${num(endedBn, 'mk')} милијарди денари.`, en: `The total includes ${num(ended.n, 'en')} ${ended.n === 1 ? 'contract' : 'contracts'} that the portal marks as terminated, worth ${num(endedBn, 'en')} billion denars.` })}`}</p>
              <UnreadLine />
              <p><a href="#/za-proektot/podatoci">{t({ mk: 'Преземете ги податоците', en: 'Download the data' })} <span aria-hidden="true">→</span></a></p>
            </div>}
            <div>
              <h3>{t({ mk: 'Работите во општина?', en: 'Work for a municipality?' })}</h3>
              <p>{t({ mk: 'Секој наод кажува каде е видено и како да се провери. Ако нешто е поправено или сме згрешиле, пишете ни.', en: 'Each finding says where it was seen and how to check it. If something has been fixed, or we were wrong, write to us.' })}</p>
              <p>{TOWN.corrections && <><a className="intext" href={`mailto:${TOWN.corrections}`}>{TOWN.corrections}</a><br /></>}<a href="#/za-proektot/metod">{t({ mk: 'Правилата и методот', en: 'The rules and the method' })} <span aria-hidden="true">→</span></a></p>
            </div>
            <div>
              <h3>{t({ mk: 'Живеете во друг град?', en: 'Live in another town?' })}</h3>
              <p>{t({ mk: 'Истата проверка може да се направи за секоја општина.', en: 'The same check can be made for any municipality.' })} {t(C.town)}</p>
              <p><a href="#/za-proektot/vo-vashiot-grad">{t(C.townLink)} <span aria-hidden="true">→</span></a></p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
