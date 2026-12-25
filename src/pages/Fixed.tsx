/**
 * What was fixed, what is disputed and where we were wrong: #/naodi?v=fixed. Fixed and partly fixed findings also stay in the other lists, marked. Our own
 * mistakes say who pointed them out; a person outside is never named.
 */
import { PageHead } from '../components/ui'
import { CorrectionsLine } from '../components/Corrections'
import { DisputedPill, FixedPill } from '../components/Recheck'
import { headlineOf } from '../components/Stories'
import { disputes, mistakes, repairs, type Mistake } from '../fixed'
import { longDate, useLang, useT } from '../i18n'
import { register } from '../record'
import { byBody } from '../town/words'

const AS = { corrected: { mk: 'Исправено', en: 'Corrected' }, withdrawn: { mk: 'Повлечено', en: 'Withdrawn' } }
const saidBy = (by: Mistake['wrong']['by']) => by === 'us' ? { mk: 'Грешката ја најдовме ние.', en: 'We found the mistake ourselves.' }
  : by === 'municipality' ? byBody({ mk: 'На грешката укажа општината.', en: 'The municipality pointed out the mistake.' }, { mk: 'На грешката укажа Градот.', en: 'The City pointed out the mistake.' })
    : { mk: 'На грешката укажа читател.', en: 'A reader pointed out the mistake.' }

export function Fixed() {
  const t = useT()
  const { lang } = useLang()
  const all = repairs(), rows = register(), wrong = mistakes(), open = disputes()
  const nameOf = (n: number) => { const r = rows.find((y) => y.n === n); return r ? headlineOf(r, t) : t({ mk: `Наод ${n}`, en: `Finding ${n}` }) }
  const groups = (['fixed', 'partly'] as const).map((s) => ({ s, list: all.filter((x) => x.status === s) })).filter((g) => g.list.length)
  return (
    <div className="k-container page">
      <PageHead
        trail={[{ href: '#/naodi', label: { mk: 'Наоди', en: 'Findings' } }, { label: { mk: 'Поправени, оспорени и погрешни наоди', en: 'Fixed, disputed and wrong findings' } }]}
        title={{ mk: 'Поправени, оспорени и погрешни наоди', en: 'Fixed, disputed and wrong findings' }}
        lead={{ mk: 'Што е поправено по нашата проверка, што е оспорено и каде згрешивме ние.', en: 'What has been fixed since our check, what is disputed, and where we were wrong.' }}
      />
      {!groups.length && <p>{t({ mk: 'Сè уште нема поправени наоди.', en: 'No findings have been fixed yet.' })}</p>}
      {groups.map(({ s, list }) => (
        <section key={s} aria-labelledby={`fx-${s}`}>
          <h2 id={`fx-${s}`}>{t(s === 'fixed' ? { mk: 'Поправени', en: 'Fixed' } : { mk: 'Делумно поправени', en: 'Partly fixed' })} <span className="impgroup__n">{list.length}</span></h2>
          <ul className="fixedlist">
            {list.map((x) => (
              <li key={x.finding}>
                <h3><a href={`#/naodi?id=${x.finding}`}>{nameOf(x.finding)}</a></h3>
                <p><FixedPill status={x.status} /> {longDate(x.date, lang)}</p>
                <p>{x.text && <>{t(x.text)} </>}<a className="intext" href={x.evidence} target="_blank" rel="noreferrer">{t({ mk: 'Доказ', en: 'Proof' })} ↗</a></p>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {open.length > 0 && (
        <section aria-labelledby="fx-open">
          <h2 id="fx-open">{t({ mk: 'Оспорени', en: 'Disputed' })} <span className="impgroup__n">{open.length}</span></h2>
          <p>{t({ mk: 'Некој тврди дека наодот е погрешен, а сè уште не е утврдено кој е во право. Наодот останува додека не се провери.', en: 'Someone says the finding is wrong, and it is not settled yet who is right. The finding stays until it is checked.' })}</p>
          <ul className="fixedlist">
            {open.map((x) => (
              <li key={x.finding}>
                <h3><a href={`#/naodi?id=${x.finding}`}>{nameOf(x.finding)}</a></h3>
                <p><DisputedPill /> {longDate(x.date, lang)}</p>
                <p>{t(x.by === 'outside' ? { mk: 'Го оспорува читател.', en: 'Disputed by a reader.' } : byBody({ mk: 'Го оспорува општината.', en: 'Disputed by the municipality.' }, { mk: 'Го оспорува Градот.', en: 'Disputed by the City.' }))} {t(x.text)}{x.evidence && <> <a className="intext" href={x.evidence} target="_blank" rel="noreferrer">{t({ mk: 'Извор', en: 'Source' })} ↗</a></>}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section aria-labelledby="fx-wrong">
        <h2 id="fx-wrong">{t({ mk: 'Погрешни наоди', en: 'Wrong findings' })} <span className="impgroup__n">{wrong.reduce((n, m) => n + m.wrong.findings.length, 0)}</span></h2>
        <p>{t({ mk: 'Погрешен наод се исправа. Ако целиот е погрешен, се повлекува, а неговиот број не се користи повторно.', en: 'A wrong finding is corrected. If all of it was wrong, it is withdrawn and its number is not used again.' })}</p>
        <CorrectionsLine />
        {wrong.length > 0 && (
          <ul className="fixedlist">
            {wrong.map((m) => (
              <li key={m.wrong.findings.join()}>
                {m.wrong.findings.map((n) => <h3 key={n}>{m.wrong.as === 'corrected' ? <a href={`#/naodi?id=${n}`}>{nameOf(n)}</a> : nameOf(n)}</h3>)}
                <p><span className="pill pill--info pill--neutral">{t(AS[m.wrong.as])}</span> {longDate(m.date, lang)}</p>
                <p>{t(m.text)} {t(saidBy(m.wrong.by))}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
      <p><a href="#/za-proektot/promeni">{t({ mk: 'Сите промени и исправки, по датум', en: 'All changes and corrections, by date' })} →</a></p>
    </div>
  )
}

/** The way to the page above, with how many there are. */
export function FixedLink() {
  const t = useT()
  const all = repairs(), n = all.filter((x) => x.status === 'fixed').length, p = all.length - n, w = mistakes().reduce((k, m) => k + m.wrong.findings.length, 0), d = disputes().length
  return (
    <p className="fixedlink">
      <FixedPill status="fixed" plural /> {n}{p > 0 && <> <FixedPill status="partly" plural /> {p}</>}{d > 0 && <> <DisputedPill plural /> {d}</>} <span className="pill pill--info pill--neutral">{t({ mk: 'Погрешни', en: 'Wrong' })}</span> {w}{' '}
      <a href="#/naodi?v=fixed">{t({ mk: 'Видете ги', en: 'See them' })} →</a>
    </p>
  )
}
