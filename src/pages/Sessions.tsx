import { Notice } from '../components/Notice'
import { useEffect, useMemo, useState } from 'react'
import { PageHead } from '../components/ui'
import { Loading } from '../components/Loading'
import { NlIcon } from '../ui/nl'
import { Calc, CopyBlock, Disclosure } from '../smart/tool'
import { TOWN, townFile } from '../town'
import { useJson } from '../useJson'
import { longDate, useLang, useT } from '../i18n'
import { Fold } from '../components/Fold'
import { LatestSession } from '../components/LatestSession'
import { byBody } from '../town/words'

type Item = { id: string; title: string; published: string; held: string; post: string; url: string; duration: number; words: number; made: string; chapters: number; votes?: number }
type Rec = Item & { source: string; chapters: { t: number; title: string }[]; votes: { t: number; text: string }[]; blocks: { t: number; text: string }[] }

const clock = (s: number) => `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
const hours = (s: number) => `${Math.floor(s / 3600)} ч ${String(Math.floor((s % 3600) / 60)).padStart(2, '0')} мин`
const days = (a: string, b: string) => Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86_400_000)
const at = (url: string, s: number) => `${url}&t=${s}s`

function useQ() {
  const read = () => new URLSearchParams(window.location.hash.split('?')[1] ?? '')
  const [q, setQ] = useState(read)
  // biome-ignore lint/correctness/useExhaustiveDependencies: read() only reads the address, so subscribing once is enough
  useEffect(() => { const on = () => setQ(read()); window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on) }, [])
  return q
}

/** WordPress titles arrive with HTML entities (&#8211;). */
const plain = (s: string) => { const e = document.createElement('textarea'); e.innerHTML = s; return e.value }

export function Sessions() {
  const t = useT()
  const id = useQ().get('id')
  const open = !!TOWN.checkedTranscript
  if (!open) {
    return (
      <div className="k-container page">
        <PageHead trail={[{ href: '#/dokumenti', label: { mk: 'Документи', en: 'Documents' } }, { label: { mk: 'Седници на Советот', en: 'Council sessions' } }]} title={{ mk: 'Транскрипти на седници', en: 'Session transcripts' }} />
        <Notice kind="note" title={t({ mk: 'Се подготвуваат', en: 'In preparation' })}>{t({ mk: 'Транскриптите уште не се објавени: прво треба да се отстранат приватните имиња и да се провери текстот.', en: 'No transcripts are published yet: private names must first be removed and the text checked.' })}</Notice>
      </div>
    )
  }
  return id ? <Reader id={id} /> : <List />
}

/** The transcripts are not stored in the repository (sessions name private people): a fresh copy says so, and how to make them. */
function NotMade() {
  const t = useT()
  return (
    <div className="k-container page">
      <PageHead trail={[{ href: '#/dokumenti', label: { mk: 'Документи', en: 'Documents' } }, { label: { mk: 'Седници на Советот', en: 'Council sessions' } }]} title={{ mk: 'Седниците на Советот: пребарливи и со поглавја', en: 'Council sessions: searchable, with chapters' }} />
      <Notice kind="note" title={t({ mk: 'Тука уште нема транскрипти', en: 'There are no transcripts here yet' })}>
        {t({ mk: 'Транскриптите не се чуваат во складиштето бидејќи на седниците се споменуваат приватни лица. Направете ги на вашиот компјутер:', en: 'Transcripts are not stored in the repository, because private people are named at sessions. Make them on your computer:' })}
        <CopyBlock code label="Terminal" text={'python3 kit/transcripts.py collect\npython3 kit/transcripts.py fetch'} />
        {t({ mk: 'Потребен е yt-dlp. Адресата на општинскиот сајт стои на почетокот на kit/transcripts.py.', en: 'You need yt-dlp. The address of the municipality’s site is set at the top of kit/transcripts.py.' })}
      </Notice>
    </div>
  )
}

function List() {
  const t = useT()
  const { lang } = useLang()
  const idx = useJson<Item[]>(townFile('transcripts/index.json'))
  const example = TOWN.checkedTranscript
  if (idx === null) return <Loading trail={[{ href: '#/dokumenti', label: { mk: 'Документи', en: 'Documents' } }, { label: { mk: 'Седници на Советот', en: 'Council sessions' } }]} title={{ mk: 'Седниците на Советот: пребарливи и со поглавја', en: 'Council sessions: searchable, with chapters' }} />
  if (!idx || !idx.length) return <NotMade />
  const items = idx
  const hrs = items.reduce((s, i) => s + i.duration, 0)
  return (
    <div className="k-container page">
      <PageHead
        trail={[{ href: '#/dokumenti', label: { mk: 'Документи', en: 'Documents' } }, { label: { mk: 'Седници на Советот', en: 'Council sessions' } }]}
        eyebrow={{ mk: 'Како би требало да биде', en: 'As it should have been' }}
        title={{ mk: 'Седниците на Советот: пребарливи и со поглавја', en: 'Council sessions: searchable, with chapters' }}
        lead={{ mk: `${items.length} седници, вкупно околу ${Math.round(hrs / 3600)} часа снимка. Една, како пример, има текст што може да се пребарува, поделен на поглавја и со означени гласања, а секој дел води до точното место во видеото. За другите има само линк до снимката.`, en: `${items.length} sessions, about ${Math.round(hrs / 3600)} hours of recording in all. One, as an example, has searchable text, chapters, voting points and a link to the video at the exact second. The others lead to the recording.` }}
      />
      {items.some((i) => i.id === example) && <p><a className="sm-btn sm-btn--blue" href={`#/dokumenti/sednici?id=${example}`}>{t({ mk: 'Отворете го примерот со транскрипт', en: 'Open the example with a transcript' })} <span aria-hidden="true">→</span></a></p>}
      {(() => { const d = items.map((i) => i.held || i.published).filter(Boolean).sort(); return <p className="source">{t({ mk: `Опфаќа снимки од ${longDate(d[0], 'mk')} до ${longDate(d[d.length - 1], 'mk')}. Подоцнежните уште не се додадени.`, en: `Covers recordings from ${longDate(d[0], 'en')} to ${longDate(d[d.length - 1], 'en')}. Later ones are not added yet.` })}</p> })()}
      {TOWN.council?.latest && <Fold title={t({ mk: 'Последна седница', en: 'Latest session' })}><LatestSession showLink={false} /></Fold>}
      <h2 className="sr-only">{t({ mk: 'Сите седници', en: 'All sessions' })}</h2>
      <ul className="sm-sessions">
        {items.map((i) => {
          const gap = i.held ? days(i.held, i.published) : 0
          const day = i.held || i.published
          const text = i.id === example
          return (
            <li key={i.id}>
              <a href={text ? `#/dokumenti/sednici?id=${i.id}` : i.url} {...(text ? {} : { target: '_blank', rel: 'noreferrer' })}>
                <span className="sm-date" aria-hidden="true"><strong>{new Date(day).getUTCDate()}</strong><small>{longDate(day, lang).replace(/^\d+\.?\s*/, '')}</small></span>
                <span className="sm-sessions__text">
                  <span className="sm-sessions__title">{plain(i.title)}</span>
                  <span className="sm-sessions__meta"><span className="k-sr">{longDate(day, lang)} · </span>{hours(i.duration)} · {text ? <strong>{t({ mk: 'со транскрипт', en: 'with transcript' })}</strong> : t({ mk: 'снимка на YouTube', en: 'recording on YouTube' })}</span>
                  {!/20\d\d/.test(i.title) && <span className="sm-sessions__meta">{t({ mk: 'Во насловот нема број ни датум на седницата.', en: 'The title gives no session number or date.' })}</span>}
                  {gap > 7 && <span className="sm-late"><NlIcon name="calendar-x" size="sm" /> {t({ mk: `снимката е објавена ${gap} дена подоцна`, en: `recording posted ${gap} days later` })}</span>}
                </span>
                <span className="sm-sessions__go" aria-hidden="true">{text ? '→' : '↗'}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Reader({ id }: { id: string }) {
  const t = useT()
  const r = useJson<Rec>(townFile(`transcripts/${id}.checked.json`))
  const [q, setQ] = useState('')
  const [limit, setLimit] = useState(40)
  const hits = useMemo(() => (r && q.trim() ? r.blocks.filter((b) => b.text.toLowerCase().includes(q.trim().toLowerCase())) : []), [r, q])
  if (r === null) return <Loading trail={[{ href: '#/dokumenti', label: { mk: 'Документи', en: 'Documents' } }, { label: { mk: 'Седници на Советот', en: 'Council sessions' } }]} title={{ mk: 'Транскрипт од седница', en: 'Session transcript' }} />
  if (r === false || id !== TOWN.checkedTranscript) return <div className="k-container page"><p>{t({ mk: 'Нема таков транскрипт.', en: 'No such transcript.' })} <a href="#/dokumenti/sednici">{t({ mk: 'Назад', en: 'Back' })}</a></p></div>
  const gap = r.held ? days(r.held, r.published) : 0
  const list = q.trim() ? hits : r.blocks.slice(0, limit)
  const mark = (s: string) => (q.trim() ? s.split(new RegExp(`(${q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig')).map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p)) : s)
  return (
    <div className="k-container page">
      <PageHead
        trail={[{ href: '#/dokumenti', label: { mk: 'Документи', en: 'Documents' } }, { href: '#/dokumenti/sednici', label: { mk: 'Седници на Советот', en: 'Council sessions' } }, { label: { mk: plain(r.title), en: plain(r.title) } }]}
        eyebrow={{ mk: `Седница, ${r.held ? longDate(r.held, 'mk') : longDate(r.published, 'mk')}`, en: `Session, ${r.held ? longDate(r.held, 'en') : longDate(r.published, 'en')}` }}
        title={{ mk: plain(r.title), en: plain(r.title) }}
        lead={{ mk: `${hours(r.duration)}, ${r.words.toLocaleString('de-DE')} зборови.`, en: `${hours(r.duration)}, ${r.words.toLocaleString('en')} words.` }}
      />
      {gap > 7 && <Notice kind="stop" title={t({ mk: `Снимката е објавена ${gap} дена по седницата`, en: `The recording was posted ${gap} days after the session` })}>{t({ mk: `Седницата е одржана на ${longDate(r.held, 'mk')}, а објавата со снимката е од ${longDate(r.published, 'mk')}.`, en: `The session was held on ${longDate(r.held, 'en')}; the post with the recording is dated ${longDate(r.published, 'en')}.` })}</Notice>}
      <Notice kind="note" title={t({ mk: 'Пример: приватните имиња се отстранети', en: 'An example: private names are removed' })}>
        {t({ mk: 'Имињата на функционерите и на вработените во јавните служби остануваат. Имињата на приватни лица, една фирма спомената во лична приказна и личните податоци се заменети со ознака во загради. Еден навредлив збор што го употребил говорникот е зацрнет (█). Во машинскиот текст може да останало име што не е препознаено.', en: 'The names of officials and public employees stay. Private people’s names, a company named with a personal story, and personal details are replaced by a mark in brackets. One insulting word that a speaker used is blacked out (█). Machine-made text can hide a name that was not recognised.' })}
      </Notice>
      <Notice kind="care" title={t({ mk: 'Машински транскрипт, не записник', en: 'A machine transcript, not minutes' })}>
        {t({ mk: 'Текстот го направи YouTube автоматски: може да има погрешни зборови, имиња и броеви. Меродавно е видеото: секое означено време води токму до тој момент.', en: 'The text was made automatically by YouTube: wrong words, names and numbers are possible. The video is the source: every time links to that second.' })}
      </Notice>
      <ul className="sm-figures">
        <li><strong>{hours(r.duration)}</strong><span>{t({ mk: 'снимка', en: 'of recording' })}</span></li>
        <li><strong>{r.words.toLocaleString('de-DE')}</strong><span>{t({ mk: 'зборови', en: 'words' })}</span></li>
        <li><strong>{r.votes.length}</strong><span>{t({ mk: 'пронајдени гласања', en: 'votes found' })}</span></li>
      </ul>
      <p className="actions">
        <a className="sm-btn sm-btn--blue" href={r.url} target="_blank" rel="noreferrer"><NlIcon name="video-recorder" size="md" /> {t({ mk: 'Гледајте на YouTube', en: 'Watch on YouTube' })}</a>
        {r.post && <a className="sm-btn sm-btn--line" href={r.post} target="_blank" rel="noreferrer">{t(byBody({ mk: 'Објавата на општината', en: 'The municipality’s post' }, { mk: 'Објавата на градот', en: 'The City’s post' }))}</a>}
      </p>
      <Calc id="t-h" title={{ mk: 'Транскрипт', en: 'Transcript' }}>
        <div className="sm-finder sm-finder--inline">
          <label htmlFor="ses-q">{t({ mk: 'Пребарување во транскриптот', en: 'Search the transcript' })}</label>
          <input id="ses-q" className="utrecht-textbox utrecht-textbox--html-input" type="search" value={q} placeholder={t({ mk: 'на пр. градинка, училиште, буџет', en: 'e.g. kindergarten, school, budget' })} onChange={(e) => setQ(e.target.value)} />
          <p className="source" aria-live="polite">{q.trim() ? t({ mk: `${hits.length} места го содржат „${q}“`, en: `${hits.length} places contain “${q}”` }) : t({ mk: `Прикажани ${Math.min(limit, r.blocks.length)} од ${r.blocks.length} делови`, en: `Showing ${Math.min(limit, r.blocks.length)} of ${r.blocks.length} parts` })}</p>
        </div>
        <div className="sm-transcript" tabIndex={0} role="region" aria-label={t({ mk: 'Текст на седницата', en: 'Session text' })}>
          {list.slice(0, q.trim() ? 200 : limit).map((b, i) => (
            <div className="k-tblock" key={i}><a className="k-time" href={at(r.url, b.t)} target="_blank" rel="noreferrer">{clock(b.t)}</a><p>{mark(b.text)}</p></div>
          ))}
          {!q.trim() && limit < r.blocks.length && <p><button type="button" className="sm-btn sm-btn--blue" onClick={() => setLimit(limit + 60)}>{t({ mk: 'Уште резултати', en: 'Show more' })}</button></p>}
        </div>
      </Calc>
      <Disclosure title={t({ mk: `Гласања · ${r.votes.length}`, en: `Votes · ${r.votes.length}` })}>
        <Notice kind="note"><p>{t({ mk: 'Местата каде што претседавачот става нешто на гласање. Пронајдени се автоматски, па не се секогаш точни.', en: 'Places where the chair puts something to a vote. Found automatically, not always exact.' })}</p></Notice>
        <ol className="k-votes">{r.votes.map((v, i) => <li key={i}><a className="k-time" href={at(r.url, v.t)} target="_blank" rel="noreferrer">{clock(v.t)}</a><span>{v.text}</span></li>)}</ol>
      </Disclosure>
      <Disclosure title={t({ mk: `Поглавја · ${r.chapters.length}`, en: `Chapters · ${r.chapters.length}` })}>
        <p className="source">{t({ mk: 'На секои 30 минути, со првите зборови изречени тогаш.', en: 'Every 30 minutes, with the first words said then.' })}</p>
        <ol className="k-votes">{r.chapters.map((c, i) => <li key={i}><a className="k-time" href={at(r.url, c.t)} target="_blank" rel="noreferrer">{clock(c.t)}</a><span>{c.title}</span></li>)}</ol>
      </Disclosure>
      <p className="source">{t({ mk: `Извор: ${r.source}. Направено ${longDate(r.made, 'mk')}. Постапката е повторлива: kit/transcripts.py.`, en: `Source: ${r.source}. Made ${longDate(r.made, 'en')}. The method is repeatable: kit/transcripts.py.` })}</p>
    </div>
  )
}
