import { CorrectionsLine } from '../components/Corrections'
import { UnreadLine } from '../components/ReadBy'
import { RecheckLine, RecheckSummary } from '../components/Recheck'
import { useEffect, useState } from 'react'
import { NlStepper, NlStep, NlButton } from '../ui/nl'
import { longDate, useLang, useT } from '../i18n'
import { TOWN, plainPage, townFile } from '../town'
import { sourceDate } from '../sourceDate'
import { useJson } from '../useJson'
import { Legal } from '../laws'
import { headline, severityOf, weightOf } from '../priority'
import { askTextOf } from '../askText'
import { PageHead } from '../components/ui'
import { shouldBeForFinding } from '../components/ShouldBe'
import { Fold } from '../components/Fold'
import { StoriesView } from '../components/Stories'
import { placeStories } from '../stories'
import { askHref } from '../components/AskCta'
import { ImportancePill, ProblemPill, ReadNext } from '../components/Labels'
import { Fixed, FixedLink } from './Fixed'
import { mistakes } from '../fixed'
import { readFilters } from '../components/FindingFilters'
import { PlacePick } from '../components/PlacePick'
import { Filtered } from './Filtered'
import { findingsHref, institutionsOf } from '../related'
import { EVIDENCE, topicById } from '../taxonomy'
import { register, mergedInto } from '../record'
import { byBody } from '../town/words'
import { CardPreview } from '../method/preview'
import { AskSteps } from '../components/AskSteps'
import { Box } from '../components/Box'
import { FindingEnd } from '../components/FindingEnd'
import { CertaintyLink } from '../components/Labels'
import { FindingNotes, FindingHistory } from '../components/FindingNotes'

type Ev = {
  kind: string
  screenshot?: string
  pdf?: string | null
  capturedAt: string
  status?: number
  screenshotLeftOut?: string
  redacted?: boolean
  pictures?: string
  pointer?: string
  clock?: string
  title?: string
  bytes?: number | null
  contentType?: string | null
  url: string
}
function useEvidence(n: number): Ev | null {
  const index = useJson<{ findings: Record<number, Ev> }>(townFile('evidence/index.json'))
  return (index && index.findings?.[n]) || null
}

function useOpenId() {
  const read = () => new URLSearchParams(window.location.hash.split('?')[1] ?? '').get('id')
  const [id, setId] = useState<string | null>(read)
  // biome-ignore lint/correctness/useExhaustiveDependencies: read() only reads the address, so subscribing once is enough
  useEffect(() => { const on = () => { setId(read()); window.scrollTo(0, 0) }; window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on) }, [])
  return id
}

/** The findings. A single finding is #/naodi?id=N. */
export function Record() {
  const id = useOpenId()
  const to = id ? mergedInto(Number(id)) : undefined
  // the address of a finding that was merged into another leads to that one
  useEffect(() => { if (to) window.location.replace(`#/naodi?id=${to}`) }, [to])
  return id ? <Detail n={to ?? Number(id)} /> : <AllFindings />
}

const shortUrl = (u: string) => { try { return decodeURI(u).replace(/^https?:\/\/(www\.)?/, '') } catch { return u } }

/** The page "Findings". With no filter: the main problems. With filters (components/FindingFilters.tsx): the list they leave. */
function AllFindings() {
  const t = useT()
  const { lang } = useLang()
  const plain = plainPage(TOWN.slug, lang)
  // the view is read from the address, so a link between two views (same page, new filters) must draw it again
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => { const on = () => setHash(window.location.hash); window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on) }, [])
  const f = readFilters(hash)
  const data = <p id="data" className="source">{t(TOWN.findings!.scope)} {TOWN.weekly && <>{t({ mk: 'Наодите ги обновуваме еднаш неделно.', en: 'The findings are updated once a week.' })} </>}{t({ mk: 'Ова е состојбата на денот на проверката, а не тековен извештај. Кај секој наод стои датумот на изворот.', en: 'A snapshot, not a live feed; each finding shows the date of its source.' })} {t({ mk: `Податоци (сите ${register().length} наоди, и поправените):`, en: `Data (all ${register().length} findings, the fixed ones too):` })} <a href={townFile(`data/${TOWN.slug}-findings.json`)}>JSON</a>, <a href={townFile(`data/${TOWN.slug}-findings.csv`)}>CSV</a>{' '}<a href="#/za-proektot/podatoci">{t({ mk: 'Сите податоци за преземање →', en: 'All data downloads →' })}</a>{plain && <>{' '}<a href={plain}>{t({ mk: 'Сите наоди на една страница, и за печатење →', en: 'All findings on one page, also for printing →' })}</a></>}</p>
  // a town that has no main problems has no default view of its own: it shows the whole list
  const view = Object.keys(f).length ? f : placeStories().length ? null : { v: 'all' }
  if (f.v === 'fixed') return <Fixed />
  if (view) return <Filtered key={JSON.stringify(view)} f={view} data={data} />
  return (
    <div className="k-container page">
      <PageHead
        trail={[{ label: { mk: 'Наоди', en: 'Findings' } }]}
        title={{ mk: 'Наоди', en: 'Findings' }}
        lead={{ mk: 'Што не работи, прво најважното. Секој наод има извор и датум.', en: 'What does not work, the most important first. Every finding has a source and a date.' }}
      />
      <UnreadLine />
      <FixedLink />
      <StoriesView rows={register()} />
      <PlacePick />
      <RecheckSummary />
      {data}
    </div>
  )
}

function Detail({ n }: { n: number }) {
  const t = useT()
  const { lang } = useLang()
  const rows = register()
  const r = rows.find((x) => x.n === n)
  const ev = useEvidence(n)
  const gone = mistakes().find((m) => m.wrong.as === 'withdrawn' && m.wrong.findings.includes(n))
  if (!r && gone) return (
    <div className="k-container page">
      <PageHead trail={[{ href: '#/naodi', label: { mk: 'Наоди', en: 'Findings' } }, { label: { mk: `Наод ${n}`, en: `Finding ${n}` } }]} title={{ mk: 'Овој наод е повлечен', en: 'This finding is withdrawn' }} />
      <p>{longDate(gone.date, lang)}. {t(gone.text)}</p>
      <p><a href="#/naodi?v=fixed">{t({ mk: 'Поправени, оспорени и погрешни наоди', en: 'Fixed, disputed and wrong findings' })} →</a></p>
    </div>
  )
  if (!r) return <div className="k-container page"><PageHead trail={[{ href: '#/naodi', label: { mk: 'Наоди', en: 'Findings' } }, { label: { mk: `Наод ${n}`, en: `Finding ${n}` } }]} title={{ mk: 'Нема таков наод.', en: 'No such finding.' }} /></div>
  const askText = askTextOf(r, t)
  // the letter goes to the finding's own institution when there is exactly one and the letter tool lists it
  const inst = institutionsOf(r)
  const to = inst.length === 1 && TOWN.foi?.bodies.some((b) => b.agency === inst[0]) ? inst[0] : undefined
  const sev = severityOf(n)
  const weight = weightOf(r.n, r.area, r.item.kind)
  const E = EVIDENCE[r.evidence]
  // the step between "Findings" and the finding: its main problem if it is one of those in it, otherwise its topic
  const main = placeStories().find((x) => !x.def.minor && [...x.problems, ...x.fixed].includes(n))
  const parent = main ? { href: findingsHref({ p: main.def.id }), label: main.facts?.headline ?? main.def.headline } : { href: findingsHref({ t: r.topic }), label: topicById(r.topic).label }
  // the heading is always the short headline (the same one the lists show); the finding's full wording follows as the lead
  const title = sev?.headline ?? TOWN.headlines?.[n] ?? headline(t(r.item.what)).title
  const short = !!(sev || TOWN.headlines?.[n] || headline(t(r.item.what)).rest)
  // an Important finding has no "Why it matters" text: its description is the box in the colour of its importance
  const boxed = !sev && weight === 2 && short
  const tool = shouldBeForFinding(r.n)
  const shot = ev && ev.kind === 'page' && ev.screenshot ? ev : null
  const archived = r.item.href ? TOWN.archive?.[r.item.href] : undefined
  const archiveLink = archived && <a href={archived} target="_blank" rel="noreferrer">{t({ mk: 'Архива: web.archive.org', en: 'Archive: web.archive.org' })}</a>
  // a date in the label of a post or a gazette is when it was published; every other date is when it was checked
  const dated = sourceDate(r.item.source.en)
  const published = /^(municipality |news )?post\b|^gazette\b/i.test(r.item.source.en)
  // the parts of the lower page, laid out as three cards by FindingEnd
  const proof = <>
        {shot && (
          <figure className="evfig">
            <div className="shot">
              <div className="shot__bar" aria-hidden="true"><i /><i /><i /><span>{shot.url.replace(/^https?:\/\//, '').replace(/\/.*$/, '')}</span></div>
              <div className="shot__view"><img src={townFile(`evidence/${shot.screenshot}`)} alt={t({ mk: `Снимка на екранот на цитираната страница за наод ${n}`, en: `Screenshot of the cited page for finding ${n}` })} loading="lazy" /></div>
            </div>
            <figcaption className="source">
              {t({ mk: `Снимена на ${longDate(shot.capturedAt.slice(0, 10), lang)} (HTTP ${shot.status}).`, en: `Captured on ${longDate(shot.capturedAt.slice(0, 10), lang)} (HTTP ${shot.status}).` })}
              {shot.pdf && <> <a href={townFile(`evidence/${shot.pdf}`)}>{t({ mk: 'PDF-архива на страницата', en: 'PDF archive of the page' })}</a></>}
              {archiveLink && <> · {archiveLink}</>}
              {shot.pictures === 'removed' && <span className="source"> {t({ mk: 'Сликите од страницата се отстранети од копијата.', en: 'The page’s pictures are removed from the copy.' })}</span>}
              {shot.pointer === 'removed' && <span className="source"> {t({ mk: 'Од снимката е отстранет и покажувачот на глувчето.', en: 'The mouse pointer is also removed from the picture.' })}</span>}
              {shot.pointer === 'covered' && <span className="source"> {t({ mk: 'Покажувачот на глувчето е покриен со црно поле.', en: 'The mouse pointer is covered with a black box.' })}</span>}
              {shot.clock === 'removed' && <span className="source"> {t({ mk: 'Од часовникот на страницата е оставен само датумот.', en: 'Only the date is left of the page’s own clock.' })}</span>}
              {shot.redacted && <span className="redacted">{t({ mk: 'Некои лични податоци се покриени. Оригиналот е на изворот.', en: 'Some personal details are blacked out. The original is at the source.' })}</span>}
            </figcaption>
          </figure>
        )}
        {!shot && archiveLink && <p className="source">{archiveLink}</p>}
        {ev?.screenshotLeftOut && (
          <p className="source">{t({ mk: 'Тука не чуваме копија од страницата бидејќи прикажува лични податоци (на пример, телефонски броеви и приватни адреси на е-пошта). Наодот важи и без копија: отворете го изворот за да ја видите страницата онаква каква што е објавена.', en: 'No copy of this page is kept here, because it shows personal data (for example, phone numbers and private e-mail addresses). The finding does not need the copy: open the source to see the page as it is published.' })}</p>
        )}
        {ev && ev.kind === 'document' && (
          <p className="source evdoc">{t({ mk: `Документ (копија не се чува овде): ${ev.contentType ?? 'непознат тип'}${ev.bytes ? `, ${ev.bytes < 104858 ? `${Math.round(ev.bytes / 1024)} KB` : `${(ev.bytes / 1048576).toFixed(1)} MB`}` : ''}, проверено на ${longDate(ev.capturedAt.slice(0, 10), lang)}.`, en: `A document (no copy is kept here): ${ev.contentType ?? 'unknown type'}${ev.bytes ? `, ${ev.bytes < 104858 ? `${Math.round(ev.bytes / 1024)} KB` : `${(ev.bytes / 1048576).toFixed(1)} MB`}` : ''}, checked on ${longDate(ev.capturedAt.slice(0, 10), lang)}.` })}</p>
        )}
        <Fold title={t({ mk: 'Како да проверите сами', en: 'How to check it yourself' })}>
          <p><strong>{t({ mk: 'Колку сме сигурни', en: 'How sure we are' })}: {t(E.label)}.</strong> {t(E.means)}</p>
          <UnreadLine className="" />
          <NlStepper>
            <NlStep stepHeader={t({ mk: 'Отворете го изворот', en: 'Open the source' })}>{r.item.href ? <a href={r.item.href} target="_blank" rel="noreferrer">{shortUrl(r.item.href)}</a> : t({ mk: 'Отворете го наведениот извор.', en: 'Open the source named above.' })}</NlStep>
            <NlStep stepHeader={t({ mk: 'Побарајте го тврдењето', en: 'Look for the statement' })}>„{t(r.item.what)}“</NlStep>
            <NlStep stepHeader={t({ mk: 'Споредете', en: 'Compare' })}>{t({ mk: 'Ако тоа што го гледате е поинакво, наодот е застарен или погрешен. Меродавен е изворот, а не оваа страница.', en: 'If it differs from what you see, the finding is out of date or wrong: the source is the measure, not this page.' })}</NlStep>
          </NlStepper>
        </Fold>
  </>
  const actions = <>
        <AskSteps />
        <p className="actions">
          <NlButton variant="primary" href={askHref(askText, `#/naodi?id=${r.n}`, to)}>{t(to ? { mk: 'Пратете барање', en: 'Send a request' } : byBody({ mk: 'Пратете барање до општината', en: 'Send a request to the municipality' }, { mk: 'Пратете барање до градот', en: 'Send a request to the City' }))}</NlButton>
          {tool && <NlButton variant="outline" href={tool.href}>{t(tool.title)}</NlButton>}
        </p>
  </>
  const facts = [
    { label: { mk: 'Извор', en: 'Source' }, value: r.item.href ? <a href={r.item.href} target="_blank" rel="noreferrer">{shortUrl(r.item.href)} ↗</a> : t(r.item.source) },
    { label: { mk: 'Како', en: 'How' }, value: t(r.item.source) },
    ...(dated ? [{ label: published ? { mk: 'Објавено', en: 'Published' } : { mk: 'Проверено', en: 'Checked' }, value: longDate(dated, lang) }] : []),
    { label: { mk: 'Сигурност', en: 'How sure' }, value: t(E.label) },
  ]
  return (
    <>
    <article className="k-container page findingpage">
      <PageHead
        trail={[{ href: '#/naodi', label: { mk: 'Наоди', en: 'Findings' } }, parent, { label: { mk: `Наод ${n}`, en: `Finding ${n}` } }]}
        title={typeof title === 'string' ? { mk: title, en: title } : title}
        lead={short && !boxed ? r.item.what : undefined}
      >
        <p className="findingpage__meta"><ImportancePill r={r} /> <CertaintyLink r={r} /> <ProblemPill id={r.problem} /></p>
        <RecheckLine n={n} />
      </PageHead>
      {sev && (
        <Box icon="exclamation-triangle" tone={weight === 1 ? 'w1' : weight === 2 ? 'w2' : undefined} title={t({ mk: 'Зошто е важно', en: 'Why it matters' })}>
          <p><Legal>{t(sev.why)}</Legal></p>
          <p><strong>{t({ mk: 'Кого засега: ', en: 'Who it affects: ' })}</strong>{t(sev.who)}</p>
        </Box>
      )}
      {boxed && (
        <Box icon="exclamation-triangle" tone="w2" title={t({ mk: 'Што најдовме', en: 'What we found' })}>
          <p>{t(r.item.what)}</p>
        </Box>
      )}
      <FindingNotes n={n} />
      <FindingEnd facts={facts} proof={<>{proof}<CardPreview n={r.n} /></>} actions={actions} correction={<CorrectionsLine />} history={<FindingHistory n={n} />} />
    </article>
    <ReadNext r={r} />
    </>
  )
}
