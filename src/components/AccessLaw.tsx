/**
 * The accessibility law's duties for the open place, each marked problem found, none found in what was tested, or not
 * checked. No score and no verdict: the law applies to sites already online from 1 January 2027.
 * The rows are in the place's own law.json; tests/law.test.mjs holds them to the recorded results in each place's cards. A place
 * whose findings are not published shows the marks only, labelled as not reviewed (scripts/site.mjs strips the rest).
 * A duty with no result reads "not checked" with its reason. The wording was written by the assistant and marked reviewed on 19 December 2026 without being read.
 */
import { useT } from '../i18n'
import { Notice } from './Notice'
import { NlIcon } from '../ui/nl'
import { register } from '../record'
import { headline, severityOf } from '../priority'
import { MODE, TOWN } from '../town'
import './access-law.css'

import type { LawRow, T as Text } from '../town/types'
import { byBody } from '../town/words'

const LAW = 'https://portal.mdt.gov.mk/post-body-files/zakoni-mdt-file-YJSL.pdf'

const NO_RESULT = (mk: string, en: string): Text => byBody({ mk: `За оваа општина нема запишан резултат од проверка на ${mk}.`, en: `No result of a check of ${en} is recorded for this municipality.` }, { mk: `За Градот нема запишан резултат од проверка на ${mk}.`, en: `No result of a check of ${en} is recorded for the City.` })
/** For a place whose findings are not published. */
const NOT_YET: Text = byBody({ mk: 'За оваа општина уште нема објавени наоди.', en: 'No findings are published yet for this municipality.' }, { mk: 'За Градот уште нема објавени наоди.', en: 'No findings are published yet for the City.' })

/** `ours`: the law does not name the thing; a general condition of the law’s article 5 covers it on our reading. `why`: said under "not checked". `means`: what the duty is for, in one plain sentence. */
const DUTIES: { id: string; icon: string; means: Text; article: string; ours?: boolean; title: Text; why: Text; always?: boolean }[] = [
  { id: 'pictures', icon: 'camera', means: { mk: 'Кој не ја гледа сликата, треба да слушне што има на неа.', en: 'Someone who cannot see a picture should hear what is in it.' }, article: '8', title: { mk: 'Текст наместо слика', en: 'Text in place of a picture' }, why: NO_RESULT('тоа дали сликите имаат текстуален опис', 'the text for pictures') },
  { id: 'keyboard', icon: 'keyboard', means: { mk: 'Кој не може да користи глувче, треба да стигне до сè со тастатура.', en: 'Someone who cannot use a mouse should reach everything with the keyboard.' }, article: '5, 8', title: { mk: 'Користење само со тастатура', en: 'Use with the keyboard alone' }, why: NO_RESULT('користењето само со тастатура', 'use with the keyboard alone') },
  { id: 'captions', icon: 'captions', means: { mk: 'Кој не слуша, треба да може да прочита што е кажано.', en: 'Someone who cannot hear should be able to read what was said.' }, article: '8', title: { mk: 'Титлови или препис за снимки', en: 'Captions or a transcript for recordings' }, why: byBody({ mk: 'Снимките на оваа општина не се проверени.', en: 'The recordings of this municipality have not been checked.' }, { mk: 'Снимките на Градот не се проверени.', en: 'The recordings of the City have not been checked.' }) },
  { id: 'statement', icon: 'file-text', means: { mk: 'Сајтот треба да каже што не е достапно и каде да се пријави проблем.', en: 'The site should say what is not accessible and where to report a problem.' }, article: '6', title: { mk: 'Изјава за пристапност', en: 'An accessibility statement' }, why: NO_RESULT('изјавата за пристапност', 'the accessibility statement') },
  { id: 'documents', icon: 'eye', means: { mk: 'Кој не гледа, треба да може да слушне што пишува во документот.', en: 'Someone who cannot see should be able to hear what a document says.' }, article: '5, 8', ours: true, title: { mk: 'Документи што може да ги прочита читач на екран', en: 'Documents a screen reader can read' }, why: NO_RESULT('читливоста на документите', 'whether documents can be read') },
  { id: 'language', icon: 'translate', means: { mk: 'Читачот на екран според јазикот избира како да ги изговори зборовите.', en: 'A screen reader picks how to pronounce words from the marked language.' }, article: '5', ours: true, title: { mk: 'Точно означен јазик на страницата', en: 'The page’s language marked correctly' }, why: NO_RESULT('јазикот означен на страниците', 'the language marked on the pages') },
  { id: 'auto', icon: 'link', means: { mk: 'Копчето и линкот треба да имаат име, а текстот да се гледа јасно.', en: 'A button or link needs a name, and text needs to stand out from its background.' }, article: '5', ours: true, title: { mk: 'Имиња на копчиња и линкови, контраст', en: 'Names of buttons and links, contrast' }, why: NO_RESULT('имињата на копчињата и линковите и контрастот', 'names of buttons and links, and contrast') },
  { id: 'request', icon: 'mail-open', means: { mk: 'Кој не може да прочита нешто, треба да може да го добие во друг формат.', en: 'Someone who cannot read something should be able to get it in another format.' }, article: '8', title: { mk: 'Одговор на барање за друг формат во 15 работни дена', en: 'An answer within 15 working days to a request for another format' }, always: true, why: { mk: 'Ова може да се провери само ако се испрати барање, а ние не испраќаме барања.', en: 'This can only be tested by sending a request, which we do not do.' } },
]

export function AccessLaw() {
  const t = useT()
  const entry = TOWN.law
  // a place with findings and no law.json shows nothing; a place nobody has checked shows every duty as not checked
  if (!entry && MODE !== 'unchecked') return null
  const rows: Record<string, LawRow> = entry?.rows ?? {}
  const draft = MODE === 'unchecked' && !!entry
  // the same short headline as on the finding's page
  const items = new Map(register().map((e) => [e.n, e.item]))
  const title = (n: number) => {
    const what = items.get(n)?.what
    const set = severityOf(n)?.headline ?? TOWN.headlines?.[n]
    return set ? t(set) : what ? headline(t(what)).title : t({ mk: `Наод ${n}`, en: `Finding ${n}` })
  }
  const duties = DUTIES.map((d) => {
    const r: LawRow = rows[d.id] ?? {}
    const found = r.found?.length ? r.found : undefined
    return { d, r, found, problem: !!found || !!r.problem }
  })
  // problems are cards; what was not found or not checked is a shorter list under them
  const problems = duties.filter((x) => x.problem)
  const rest = duties.filter((x) => !x.problem)
  const art = (d: (typeof DUTIES)[number]) => <p className="alaw__art">{t({ mk: `Член ${d.article}`, en: `Art. ${d.article}` })}{d.ours && <> · {t({ mk: 'наше толкување', en: 'our reading' })}</>}</p>
  return (
    <section className="home__block home__block--tint" aria-labelledby="access-law-h">
      <div className="k-container">
        <h2 id="access-law-h">{t({ mk: 'Законот за пристапност', en: 'The accessibility law' })}</h2>
        <p className="home__sub">{t({ mk: 'Јавните сајтови треба да може да ги користат сите, и оние што не гледаат, не слушаат или не користат глувче. За веб-сајтовите што веќе постојат, законот важи од 1 јануари 2027. Ова не е оценка дали некој го прекршил.', en: 'Everyone should be able to use a public website, including people who cannot see, hear or use a mouse. For websites already online, the law applies from 1 January 2027. This is not a judgement that anyone has broken it.' })}</p>
        {draft && <Notice kind="care">
          <p>{t({ mk: 'Овие ознаки се од прва проверка што никој уште не ја прегледал. Наодите зад нив не се објавени.', en: 'These marks come from a first check that nobody has reviewed yet. The findings behind them are not published.' })}</p>
        </Notice>}
        {problems.length > 0 && <ul className="alaw">
          {problems.map(({ d, r, found }) => (
            <li key={d.id}>
              <NlIcon name={d.icon} size="lg" />
              <h3>{t(d.title)}</h3>
              <p className="alaw__means">{t(d.means)}</p>
              <p className="alaw__state alaw__state--found"><NlIcon name="exclamation-triangle" size="sm" /> {t({ mk: 'Најден проблем', en: 'Problem found' })}</p>
              {r.note && <p className="alaw__note">{t(r.note)}</p>}
              {found && <ul className="alaw__links">{found.map((n) => <li key={n}><a href={`#/naodi?id=${n}`}>{title(n)} <span aria-hidden="true">→</span></a></li>)}</ul>}
              {art(d)}
            </li>
          ))}
        </ul>}
        {rest.length > 0 && <ul className="alaw-rest">
          {rest.map(({ d, r }) => (
            <li key={d.id}>
              <div>
                <h3>{t(d.title)}</h3>
                {art(d)}
              </div>
              <div>
                <p className="alaw__state"><NlIcon name={r.none ? 'check-circle' : 'question-circle'} size="sm" className={r.none ? 'alaw__ok' : undefined} /> {t(r.none ? { mk: 'Не е најден во проверениот дел', en: 'None found in what was tested' } : { mk: 'Не е проверено', en: 'Not checked' })}</p>
                {(r.note || !r.none) && <p className="alaw__note">{t(r.note ?? (entry || d.always ? d.why : NOT_YET))}</p>}
              </div>
            </li>
          ))}
        </ul>}
        <p className="alaw__foot">{t({ mk: 'Според Законот за пристапност, училиштата и градинките се изземени од дел од обврските (чл. 5), а дел од старите документи и снимки не се опфатени (чл. 3). Овој дел никој не го прегледал, ниту правник.', en: 'Under the accessibility law, schools and kindergartens are exempt from part of these duties (Art. 5), and some older documents and recordings are not covered (Art. 3). Nobody has reviewed this section, and no lawyer has checked it.' })} <a href={LAW} target="_blank" rel="noreferrer">{t({ mk: 'Законот (PDF)', en: 'The law (PDF, in Macedonian)' })}</a></p>
        {entry?.earlierMethod && <p className="alaw__foot">{t(byBody({ mk: 'Наодите за оваа општина се објавени според поранешниот метод, пред сегашниот список на проверки.', en: 'The findings for this municipality were published by the earlier method, before the present list of checks.' }, { mk: 'Наодите за Градот се објавени според поранешниот метод, пред сегашниот список на проверки.', en: 'The findings for the City were published by the earlier method, before the present list of checks.' }))}</p>}
      </div>
    </section>
  )
}
