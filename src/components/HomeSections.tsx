/**
 * Everything on the home page of a place with published findings between the hero tiles and the closing band:
 * cards whose button says what you will get, one feature story,
 * the tools as cards with an action, and "how we checked" cut to a line. Sections with nothing to show are not drawn.
 */
import { CODE_OFFER } from '../code'
import { NlIcon } from '../ui/nl'
import { useT } from '../i18n'
import { groupedLine, placeStories, type PlaceStory } from '../stories'
import { prototypes } from '../tools'
import { findingsHref } from '../related'
import { ToolList } from './ToolList'
import { HOME_COPY as C } from '../homeCopy'
import { Stat } from './Stat'
import { Examples, shouldBeForTopic } from './ShouldBe'
import { obligationCards } from '../pages/Obligations'
import { REQUEST } from '../smart/nav'
import { byBody } from '../town/words'
import { disputes, mistakes, repairs } from '../fixed'
import { Tagline } from './Tagline'
import { AccessLaw } from './AccessLaw'
import { UnreadLine } from './ReadBy'

/** The line under a card's heading: the one-sentence gist. The big figures (and the hook lines that only made sense after them) were dropped: a number alone read as unclear. */
const figure = (s: PlaceStory) => ({ line: s.facts?.gist ?? s.def.gist })

/** A quoted error message inside the feature line („…“ or “…”) is set apart: bold, larger, between oversized quote marks. Lines without one are left as they are. */
function Quoted({ text }: { text: string }) {
  const m = text.match(/^(.*?)([„“])([^“”]+)([“”])\.?(.*)$/)
  if (!m) return <>{text}</>
  const [, before, open, said, close, after] = m
  return (
    <>
      {before.trim()}
      <strong className="he-quote"><span className="he-quote__mark">{open}</span>{said}<span className="he-quote__mark">{close}</span></strong>
      {after.trim()}
    </>
  )
}

function Problems({ main }: { findings: number; main: PlaceStory[] }) {
  const t = useT()
  const [first, ...rest] = main
  const go = (s: PlaceStory) => findingsHref({ p: s.def.id })
  // the button says where it goes: to this problem's findings (it does not run the test itself)
  const cta = (s: PlaceStory) => { const n = s.problems.length; return t(n === 1 ? { mk: 'Видете го наодот', en: 'See the finding' } : { mk: `Видете ги наодите (${n})`, en: `See the findings (${n})` }) }
  const f = figure(first)
  return (
    <section className="home__block" aria-labelledby="found-h">
      <div className="k-container">
        <h2 id="found-h">{t({ mk: 'Што е најдено', en: 'What was found' })}</h2>
        <p className="he-sum">{t(groupedLine())}</p>
        <UnreadLine />
        <div className="he-feature">
          <div className="he-feature__text">
            <h3 id={`pr-${first.def.id}`}>1. {t(first.facts?.headline ?? first.def.headline)}</h3>
            <p className="he-feature__line"><Quoted text={t(f.line)} /></p>
            <a className="sm-btn sm-btn--white" href={go(first)} aria-describedby={`pr-${first.def.id}`}>{cta(first)} <span aria-hidden="true">→</span></a>
          </div>
          {first.def.icon && <span className="he-feature__icon"><NlIcon name={first.def.icon} size="art" /></span>}
        </div>
        <ul className="he-cards">
          {rest.map((s, i) => {
            const g = figure(s)
            return (
              <li key={s.def.id}>
                {s.def.icon && <span className="he-cards__icon"><NlIcon name={s.def.icon} size="lg" /></span>}
                {/* the same number as on the findings page, where the problems are listed in this order */}
                <h3 id={`pr-${s.def.id}`}>{i + 2}. {t(s.facts?.headline ?? s.def.headline)}</h3>
                <p className="he-cards__line">{t(g.line)}</p>
                <a className="sm-btn sm-btn--white" href={go(s)} aria-describedby={`pr-${s.def.id}`}>{cta(s)} <span aria-hidden="true">→</span></a>
              </li>
            )
          })}
        </ul>
        <p className="he-all"><a className="sm-btn sm-btn--blue" href="#/naodi">{t({ mk: 'Сите наоди', en: 'All findings' })} <span aria-hidden="true">→</span></a>{repairs().length + disputes().length + mistakes().length > 0 && <a className="he-all__more" href="#/naodi?v=fixed">{t({ mk: 'Поправени, оспорени и погрешни наоди', en: 'Fixed, disputed and wrong findings' })}</a>}</p>
      </div>
    </section>
  )
}

function Public() {
  const t = useT()
  // late deadlines rest on weaker sources than the other three numbers, so the home page leaves them to the obligations page
  const cards = obligationCards().filter((c) => c.href !== '#/obvrski/docni').slice(0, 3)
  if (!cards.length) return null
  return (
    <section className="home__block home__block--tint" aria-labelledby="public-h">
      <div className="k-container">
        <h2 id="public-h">{t({ mk: 'Што мора да е јавно', en: 'What must be public' })}</h2>
        <ul className="stats--light">
          {cards.map((c) => <Stat key={c.href} href={c.href} n={c.n} icon={c.icon} tone="red" label={t(c.text)} />)}
        </ul>
        <p className="he-all"><a className="sm-btn sm-btn--blue" href="#/obvrski">{t({ mk: 'Сите обврски', en: 'All obligations' })} <span aria-hidden="true">→</span></a></p>
      </div>
    </section>
  )
}

function Request() {
  const t = useT()
  return (
    <section className="home__block home__block--dark" aria-labelledby="request-h">
      <div className="k-container he-send"><div className="he-how">
        <h2 id="request-h">{t(REQUEST.label)}</h2>
        <Tagline />
        <p>{t(byBody({ mk: 'Од секој наод може да направите барање до општината. Писмото е веќе напишано: само копирајте го и пратете го.', en: 'Every finding can become a request to the municipality. The letter is already written: copy it and send it.' }, { mk: 'Секој наод може да стане барање до градот. Писмото е веќе напишано: копирајте го и пратете го.', en: 'Every finding can become a request to the City. The letter is already written: copy it and send it.' }))}</p>
        <a className="sm-btn sm-btn--green" href={REQUEST.href}>{t(REQUEST.label)} <span aria-hidden="true">→</span></a>
      </div><span className="he-send__icon" aria-hidden="true"><NlIcon name="send" size="art" /></span></div>
    </section>
  )
}

function Documents() {
  const t = useT()
  if (!shouldBeForTopic('money') && !shouldBeForTopic('decisions')) return null
  return (
    <section className="home__block home__block--tint" aria-labelledby="docs-h">
      <div className="k-container">
        <h2 id="docs-h">{t({ mk: 'Документи што сега може да се читаат', en: 'The documents, made readable' })}</h2>
        <p className="home__sub">{t(byBody({ mk: 'Многу од она што општината го објавува не може да се пребарува: скенирани страници и долги снимки. Овие примери покажуваат како истиот материјал може да изгледа кога е читлив, за да најдете збор или број и да го проверите во оригиналот. Ги направивме ние од јавни материјали, а меродавен е само оригиналот.', en: 'Much of what the municipality publishes cannot be searched: scanned pages and long recordings. These examples show how the same material could look if it were readable, so that you can find a word or a figure and check it in the original. We made them from public material, and only the original is authoritative.' }, { mk: 'Многу од она што градот го објавува не може да се пребарува: скенирани страници и долги снимки. Овие примери покажуваат како истиот материјал може да изгледа кога е читлив, за да најдете збор или број и да го проверите во оригиналот. Ги направивме ние од јавни материјали, а меродавен е само оригиналот.', en: 'Much of what the City publishes cannot be searched: scanned pages and long recordings. These examples show how the same material could look if it were readable, so that you can find a word or a figure and check it in the original. We made them from public material, and only the original is authoritative.' }))}</p>
        <Examples />
        <p className="he-all"><a className="sm-btn sm-btn--blue" href="#/dokumenti">{t({ mk: 'Сите документи', en: 'All documents' })} <span aria-hidden="true">→</span></a></p>
      </div>
    </section>
  )
}

function Prototypes() {
  const t = useT()
  if (!prototypes().length) return null
  return (
    <section className="home__block" aria-labelledby="tools-h">
      <div className="k-container">
        <h2 id="tools-h">{t({ mk: 'Како може подобро', en: 'How it could be' })}</h2>
        <p className="home__sub">{t(C.tools)}</p>
        <ToolList level="h3" limit={4} />
        <p className="he-all"><a className="sm-btn sm-btn--blue" href="#/kako-moze">{t({ mk: 'Сите', en: 'All' })} <span aria-hidden="true">→</span></a></p>
      </div>
    </section>
  )
}

function Closing() {
  const t = useT()
  const h = t({ mk: 'Направете го ова за вашиот град', en: 'Do this for your town' })
  const p = t(CODE_OFFER)
  return (
    <>
      <section className="home__block he-close-b">
        <div className="k-container">
          <div className="he-feature">
            <div className="he-feature__text">
              <h3>{h}</h3>
              <p>{p}</p>
              <p className="he-feature__act">
                <a className="sm-btn sm-btn--white" href="#/za-proektot/vo-vashiot-grad">{t({ mk: 'Почнете овде', en: 'Start here' })} <span aria-hidden="true">→</span></a>
                <a className="he-feature__link" href="#/za-proektot/metod">{t({ mk: 'Како е проверено', en: 'How it was checked' })}</a>
              </p>
            </div>
            <span className="he-feature__icon"><NlIcon name="building" size="art" /></span>
          </div>
        </div>
      </section>
    </>
  )
}

export function HomeSections({ findings }: { findings: number }) {
  const main = placeStories().filter((s) => !s.def.minor)
  return (
    <>
      {main.length > 0 && <Problems findings={findings} main={main} />}
      <Public />
      <Request />
      <Documents />
      <Prototypes />
      <AccessLaw />
      <Closing />
    </>
  )
}
