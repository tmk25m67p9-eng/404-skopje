import { NlIcon } from '../ui/nl'
import { one, useT } from '../i18n'
import { standingAndFixed } from '../fixed'
import { placeStories } from '../stories'
import { UnreadLine } from '../components/ReadBy'
import { TOWN } from '../town'
import { register } from '../record'
import { severityOf, weightOf } from '../priority'
import { HOME_COPY as C } from '../homeCopy'
import { ToolList } from '../components/ToolList'
import { CALLOUTS as D } from '../callouts'
import { prototypes } from '../tools'
import { byBody } from '../town/words'
import { Hero, useHero } from '../components/Hero'
import { HomeSections } from '../components/HomeSections'
import { AccessLaw } from '../components/AccessLaw'

/** What this is, the problem and the aim, how it was checked, what was found and why it matters, then the tools. In that order. */
export function Home() {
  const t = useT()
  const reg = standingAndFixed(register()).standing // what is fixed is neither counted nor shown as an example
  const problems = reg.filter((r) => r.problem !== 'on-record').length // facts that are not problems are left out
  const serious = reg.filter((r) => r.problem !== 'on-record' && weightOf(r.n, r.area, r.item.kind) === 1)
  // a place with main problems (src/stories.ts) says its findings are grouped into them
  const nMain = placeStories().filter((x) => !x.def.minor).length
  // a place without main problems (a new one, usually) gets simpler sections instead of components/HomeSections.tsx
  const full = nMain > 0 && reg.length > 0
  const examples = TOWN.home?.examples ?? serious.slice(0, 4).flatMap((r) => { const s = severityOf(r.n); return s ? [{ n: r.n, icon: 'exclamation-triangle', title: s.headline, why: s.why }] : [] })

  // tiles need something that was found; the two about the project do not make a row by themselves
  const hero = useHero(TOWN.hero, reg.length > 0)

  const tiles = [
    // the footer says "independent and unofficial" on every page; a place with the full home page does not say it twice
    ...(full ? [] : [<li key="about" className="sm-slide sm-slide--light">
      <p>{t(byBody({ mk: 'Независно и неофицијално. Не е дел од општината и не е политичка партија.', en: 'Independent and unofficial. Not part of the municipality and not a political party.' }, { mk: 'Независно и неофицијално. Не е дел од градот и не е политичка партија.', en: 'Independent and unofficial. Not part of the City and not a political party.' }))}</p>
      <a href="#/za-proektot">{t({ mk: 'Што е ова, и што не е', en: 'What this is, and is not' })} <span aria-hidden="true">→</span></a>
    </li>]),
    ...(reg.length > 0 ? [
      <li key="found" className="sm-slide sm-slide--blue">
        <p>{t({ mk: problems === 1 ? '1 проблем, со извор и датум' : `${problems} ${one(problems) ? 'проблем' : 'проблеми'}, секој со извор и датум`, en: problems === 1 ? '1 problem, with a source and a date' : `${problems} problems, each with a source and a date` })}</p>
        <a className="sm-btn sm-btn--green" href="#/naodi">{t({ mk: 'Видете ги наодите', en: 'See the findings' })} <span aria-hidden="true">→</span></a>
      </li>,
    ] : []),
  ]

  return (
    <div className="home">
      <Hero {...hero} title={t(C.title)} lead={t(C.lead)} jump={{ label: { mk: 'Што е најдено', en: 'What was found' }, to: 'found-h' }} tiles={tiles} fit tilesLabel={{ mk: 'Во бројки и од каде да почнете', en: 'In numbers, and where to start' }} />

      {full ? <HomeSections findings={problems} /> : <>
      <section className="home__block home__block--tint">
        <div className="k-container home__two">
          <div><h2>{t(C.problemH)}</h2><p>{t(C.problem)}</p></div>
          <div><h2>{t(C.aimH)}</h2><p>{t(C.aim)}</p></div>
        </div>
      </section>

      <section className="home__block" aria-labelledby="how-h">
        <div className="k-container">
          <h2 id="how-h">{t(C.howH)}</h2>
          <ol className="home__steps">
            {(prototypes().length > 0 ? C.how : C.how.slice(0, 2)).map(([title, text], i) => <li key={i}><span aria-hidden="true">{i + 1}</span><h3>{t(title)}</h3><p>{t(text)}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="home__block home__block--tint" aria-labelledby="found-h">
        <div className="k-container">
          <h2 id="found-h">{t(C.foundH)}</h2>
          <p className="home__sub">{t({ mk: `${problems} ${one(problems) ? 'проблем' : 'проблеми'}, од кои ${serious.length} суштински.${examples.length ? ' Еве неколку.' : ''}`, en: `${problems} ${problems === 1 ? 'problem' : 'problems'}, ${serious.length} of them substantial.${examples.length ? ' Here are a few.' : ''}` })}</p>
          <UnreadLine />
          <ul className="home__found">
            {examples.map((x) => (
              <li key={x.n}>
                <NlIcon name={x.icon} size="lg" />
                <h3><a href={`#/naodi?id=${x.n}`}>{t(x.title)}</a></h3>
                <p>{t(x.why)}</p>
              </li>
            ))}
          </ul>
          {/* the two number tiles already say this, so with tiles it is not said twice */}
          {D && hero.kind !== 'tiles' && (
            <p className="home__docs">
              <a href="#/dokumenti/linkovi">
                <NlIcon name="file-text" size="lg" />
                <strong>{t({ mk: `${D.broken.length} линка не се отвораат и ${D.unreadable.length} PDF-документи не може да се читаат${D.unreadableOf ? ` (од ${D.unreadableOf} прочитани)` : ''}.`, en: `${D.broken.length} links do not open and ${D.unreadable.length} PDF documents cannot be read${D.unreadableOf ? ` (of ${D.unreadableOf} that were read)` : ''}.` })}</strong>
                <span>{t({ mk: 'Видете кои документи', en: 'See which documents' })} <span aria-hidden="true">→</span></span>
              </a>
            </p>
          )}
          <p><a className="sm-btn sm-btn--blue" href="#/naodi">{t({ mk: 'Сите наоди', en: 'All findings' })} <span aria-hidden="true">→</span></a></p>
        </div>
      </section>

      <AccessLaw />
      {prototypes().length > 0 && <section className="home__block" aria-labelledby="tools-h">
        <div className="k-container">
          <h2 id="tools-h">{t(C.toolsH)}</h2>
          <p className="home__sub">{t(C.tools)}</p>
          <ToolList level="h3" />
        </div>
      </section>}
      </>}

      {!full && <section className="sm-band" aria-labelledby="band-h">
        <div className="k-container sm-band__in">
          <div>
            <h2 id="band-h">{t(C.townH)}</h2>
            <p>{t(C.town)}</p>
          </div>
          <a className="sm-btn sm-btn--green" href="#/za-proektot/vo-vashiot-grad">{t(C.townLink)} <span aria-hidden="true">→</span></a>
        </div>
      </section>}
    </div>
  )
}
