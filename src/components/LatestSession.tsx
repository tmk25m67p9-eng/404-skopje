import { Notice } from './Notice'
import { NlBadge, NlDescription, NlDescriptionList } from '../ui/nl'
import { longDate, useLang, useT } from '../i18n'
import { TOWN } from '../town'
import { appHref } from '../apps/links'
import { byBody } from '../town/words'


/** The outcomes of the council's latest session, in plain sentences and placed first, taken only from the municipality's own news post. Never names a person. */
export function LatestSession({ showLink = true, nested = false }: { showLink?: boolean; nested?: boolean }) {
  const H = nested ? 'h3' : 'h2'
  const t = useT()
  const { lang } = useLang()
  const c = TOWN.council
  const L = c?.latest
  if (!c || !L) return null
  return (
    <div className="stack">
      <H>{t({ mk: 'Што одлучи Советот на последната седница', en: 'What the council decided at its latest session' })}</H>
      <p className="lead">{t(byBody({ mk: `${L.n}. седница, ${longDate(L.held, lang)}: ${L.agendaItems} точки од дневниот ред. Општината објави резиме на ${longDate(L.postDate, lang)}; точките подолу се земени само од таа вест.`, en: `Session ${L.n}, ${longDate(L.held, lang)}: ${L.agendaItems} agenda items. The municipality published a summary on ${longDate(L.postDate, lang)}; the points below are taken only from that post.` }, { mk: `${L.n}. седница, ${longDate(L.held, lang)}: ${L.agendaItems} точки од дневниот ред. Градот објави резиме на ${longDate(L.postDate, lang)}; точките подолу се земени само од таа вест.`, en: `Session ${L.n}, ${longDate(L.held, lang)}: ${L.agendaItems} agenda items. The City published a summary on ${longDate(L.postDate, lang)}; the points below are taken only from that post.` }))}</p>
      <ul className="decisions">
        {L.points.map((p, i) => (
          <li key={i} className="decision">
            <p className="decision__plain">{t(p.plain)}</p>
            {p.you && <p className="decision__you"><strong>{t({ mk: 'Ве засегнува:', en: 'Affects you:' })}</strong> {t(p.you)}</p>}
          </li>
        ))}
      </ul>
      <p><a href={L.url} target="_blank" rel="noreferrer">{t(byBody({ mk: 'Резимето на општината (вест)', en: 'The municipality’s own summary (news post)' }, { mk: 'Резимето на градот (вест)', en: 'The City’s own summary (news post)' }))}</a>{showLink && appHref('sovet') && <> · <a href={appHref('sovet')}>{t(L.decisionsLink ?? { mk: 'Одлуките на Советот, пребарливо', en: 'The council’s decisions, searchable' })}</a></>}</p>
      {L.missing && (
        <Notice kind="note" title={t({ mk: 'Што уште недостасува', en: 'What is still missing' })}>
          <ul className="plain-list">
            {L.missing.map((m, i) => <li key={i}>{t(m)}</li>)}
          </ul>
          {TOWN.legibility && <p><a href="#/dokumenti/citlivost">{t({ mk: 'Читливост на јавните информации →', en: 'Legibility of public information →' })}</a></p>}
        </Notice>
      )}
    </div>
  )
}

/** A small status panel for the council page: what exists for a session, and what does not. */
export function TranscriptStatus({ heading: H = 'h3' }: { heading?: 'h2' | 'h3' }) {
  const t = useT()
  const rows = TOWN.council?.latest?.status
  if (!rows) return null
  return (
    <div className="stack-sm">
      <H>{t({ mk: 'Транскрипт и записници: состојба', en: 'Transcript and minutes: status' })}</H>
      <NlDescriptionList>
        {rows.map((r, i) => (
          <NlDescription key={i} term={t(r.k)}><NlBadge variant={r.tone} outlined>{t(r.v)}</NlBadge></NlDescription>
        ))}
      </NlDescriptionList>
      {TOWN.notes?.sessionsMeasured && <p className="source">{t(TOWN.notes.sessionsMeasured)}</p>}
    </div>
  )
}
