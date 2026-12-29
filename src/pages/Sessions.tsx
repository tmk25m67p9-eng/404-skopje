import { Notice } from '../components/Notice'
import { useEffect, useMemo, useState } from 'react'
import { PageHead } from '../components/ui'
import { Loading } from '../components/Loading'
import { NlIcon } from '../ui/nl'
import { Calc, Disclosure } from '../smart/tool'
import { TOWN, townFile } from '../town'
import { useJson } from '../useJson'
import { longDate, one, useLang, useT, type T } from '../i18n'
import type { CouncilSession, SessionSource } from '../town/types'
import { Fold } from '../components/Fold'
import { LatestSession } from '../components/LatestSession'
import { byBody } from '../town/words'

type Rec = { id: string; title: string; published: string; held: string; post: string; url: string; duration: number; words: number; made: string; source: string; chapters: { t: number; title: string }[]; votes: { t: number; text: string }[]; blocks: { t: number; text: string }[] }

const clock = (s: number) => `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
const length = (s: number): T => {
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  if (!h && !m) return { mk: `${s} сек`, en: `${s} sec` }
  return h ? { mk: `${h} ч ${String(m).padStart(2, '0')} мин`, en: `${h} h ${String(m).padStart(2, '0')} min` } : { mk: `${m} мин`, en: `${m} min` }
}
/** "18. седница"; a session without a number has a name. */
const nameOf = (s: CouncilSession): T => s.n === undefined ? (s.name ?? { mk: 'Седница', en: 'Session' }) : { mk: `${s.n}. ${s.extra ? 'вонредна ' : ''}седница`, en: `Session ${s.n}${s.extra ? ' (extraordinary)' : ''}` }
const all = (): CouncilSession[] => TOWN.sessions?.terms.flatMap((x) => x.sessions) ?? []
const watch = (id: string) => `https://www.youtube.com/watch?v=${id}`
const days = (a: string, b: string) => Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86_400_000)
const at = (url: string, s: number) => `${url}&t=${s}s`

function useQ() {
  const read = () => new URLSearchParams(window.location.hash.split('?')[1] ?? '')
  const [q, setQ] = useState(read)
  // biome-ignore lint/correctness/useExhaustiveDependencies: read() only reads the address, so subscribing once is enough
  useEffect(() => { const on = () => setQ(read()); window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on) }, [])
  return q
}

const TRAIL = [{ href: '#/dokumenti', label: { mk: 'Документи', en: 'Documents' } }, { label: { mk: 'Седници на Советот', en: 'Council sessions' } }]

export function Sessions() {
  const id = useQ().get('id')
  return id ? <Reader id={id} /> : <List />
}

/** What the date rests on: an invitation says when a session was called for, not that it was held. */
const FROM: Record<SessionSource, T> = {
  minutes: { mk: 'датум од записникот', en: 'date from the minutes' },
  title: { mk: 'датум од насловот на снимката', en: 'date from the recording’s title' },
  overview: { mk: 'датум од прегледот на општината', en: 'date from the municipality’s overview' },
  gazette: { mk: 'датум од службениот гласник', en: 'date from the official gazette' },
  post: { mk: 'датум од вест на сајтот', en: 'date from a news post on the site' },
  invitation: { mk: 'закажана за овој датум, според поканата', en: 'called for this date, by the invitation' },
  agenda: { mk: 'закажана за овој датум, според дневниот ред', en: 'called for this date, by the agenda' },
}

function Rows({ sessions }: { sessions: CouncilSession[] }) {
  const t = useT()
  const { lang } = useLang()
  return (
    <ul className="sm-sessions">
      {sessions.map((s, i) => {
        const videos = s.videos ?? []
        const text = videos.find((v) => v.id === TOWN.checkedTranscript)
        const name = t(nameOf(s))
        return (
          <li key={i} className="sm-session">
            <span className="sm-date" aria-hidden="true">{s.date ? <><strong>{new Date(s.date).getUTCDate()}</strong><small>{longDate(s.date, lang).replace(/^\d+\.?\s*/, '')}</small></> : <small>{t({ mk: 'без датум', en: 'no date' })}</small>}</span>
            <div className="sm-sessions__text">
              <h3 className="sm-sessions__title">{name}</h3>
              <p className="sm-sessions__meta">{s.date && <span className="k-sr">{longDate(s.date, lang)}, </span>}{s.from ? t(FROM[s.from]) : t({ mk: 'Датумот не го најдовме.', en: 'We did not find the date.' })}</p>
              {s.note && <p className="sm-sessions__meta">{t(s.note)}</p>}
              {(videos.length > 0 || s.href) && (
                <ul className="sm-session__links">
                  {text && <li><a href={`#/dokumenti/sednici?id=${text.id}`}><strong>{t({ mk: 'Транскрипт', en: 'Transcript' })}</strong>{text.part && ` (${t(text.part)})`}</a></li>}
                  {videos.map((v, k) => {
                    const what = v.part ? t({ mk: `Снимка, ${v.part.mk}`, en: `Recording, ${v.part.en}` }) : videos.length > 1 ? t({ mk: `Снимка ${k + 1}`, en: `Recording ${k + 1}` }) : t({ mk: 'Снимка', en: 'Recording' })
                    return <li key={v.id}>{v.private ? <span className="sm-sessions__meta">{what}: {t({ mk: 'приватна на YouTube', en: 'private on YouTube' })}</span> : <><a href={watch(v.id)} target="_blank" rel="noreferrer">{what}<span className="k-sr">, {name}</span></a>{v.s && <span className="sm-sessions__meta"> {t(length(v.s))}</span>}</>}</li>
                  })}
                  {s.href && <li><a href={s.href} target="_blank" rel="noreferrer">{t({ mk: 'Извор', en: 'Source' })}<span className="k-sr">, {name}</span></a></li>}
                </ul>
              )}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function List() {
  const t = useT()
  const S = TOWN.sessions
  if (!S) return <div className="k-container page"><PageHead trail={TRAIL} title={{ mk: 'Седници на Советот', en: 'Council sessions' }} /><p>{t({ mk: 'Списокот со седници уште не е направен.', en: 'The list of sessions has not been made yet.' })}</p></div>
  const list = all()
  const videos = list.flatMap((s) => s.videos ?? [])
  const n = list.length
  const v = videos.length
  const example = list.find((s) => s.videos?.some((x) => x.id === TOWN.checkedTranscript))
  const lead: T = n === 0
    ? { mk: 'Не најдовме ниту една седница со датум, ниту снимка.', en: 'We found no session with a date, and no recording.' }
    : { mk: `${n} ${one(n) ? 'седница' : 'седници'}${v ? ` и ${v} ${one(v) ? 'снимка' : 'снимки'} на YouTube` : ''}. Не е целосен список: тука е само она што го најдовме.`, en: `${n} ${n === 1 ? 'session' : 'sessions'}${v ? ` and ${v} ${v === 1 ? 'recording' : 'recordings'} on YouTube` : ''}. Not a complete list: only what we found is here.` }
  return (
    <div className="k-container page">
      <PageHead trail={TRAIL} title={{ mk: 'Седници на Советот', en: 'Council sessions' }} lead={lead} />
      {S.recordings !== 'many' && <Notice kind="note" title={t(S.recordings === 'none' ? { mk: 'Не најдовме снимки од седниците', en: 'We found no recordings of the sessions' } : { mk: 'Најдовме снимка само од една седница', en: 'We found a recording of only one session' })}>{t(S.recordings === 'none' ? { mk: 'Тоа не значи дека нема. Каде баравме, пишува на крајот.', en: 'That does not mean there are none. Where we looked is said at the end.' } : { mk: 'Тоа не значи дека други нема. Каде баравме, пишува на крајот.', en: 'That does not mean there are no others. Where we looked is said at the end.' })}</Notice>}
      {example && <p><a className="sm-btn sm-btn--blue" href={`#/dokumenti/sednici?id=${TOWN.checkedTranscript}`}>{t({ mk: 'Отворете го примерот со транскрипт', en: 'Open the example with a transcript' })} <span aria-hidden="true">→</span></a></p>}
      {TOWN.council?.latest && <Fold title={t({ mk: 'Последна седница', en: 'Latest session' })}><LatestSession showLink={false} /></Fold>}
      {S.terms.map((x, i) => <Fold key={x.name.en} title={t(x.name)} count={x.sessions.length} open={i === 0}><Rows sessions={x.sessions} /></Fold>)}
      <h2>{t({ mk: 'Од каде е списокот', en: 'Where the list comes from' })}</h2>
      <p>{t(S.about)}</p>
      <p>{t({ mk: 'Каде баравме снимки: ', en: 'Where we looked for recordings: ' })}{t(S.looked)}</p>
      <p className="source">{t({ mk: `Проверено на ${longDate(S.checked, 'mk')}.`, en: `Checked on ${longDate(S.checked, 'en')}.` })}</p>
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
  const session = all().find((x) => x.videos?.some((v) => v.id === id))
  const video = session?.videos?.find((v) => v.id === id)
  const others = session?.videos?.filter((v) => v.id !== id && !v.private) ?? []
  const name = session ? nameOf(session) : { mk: 'Седница', en: 'Session' }
  const title: T = { mk: `${name.mk} на Советот${video?.part ? `, ${video.part.mk}` : ''}`, en: `Council ${name.en.toLowerCase()}${video?.part ? `, ${video.part.en}` : ''}` }
  const gap = r.held ? days(r.held, r.published) : 0
  const list = q.trim() ? hits : r.blocks.slice(0, limit)
  const mark = (s: string) => (q.trim() ? s.split(new RegExp(`(${q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig')).map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p)) : s)
  return (
    <div className="k-container page">
      <PageHead
        trail={[{ href: '#/dokumenti', label: { mk: 'Документи', en: 'Documents' } }, { href: '#/dokumenti/sednici', label: { mk: 'Седници на Советот', en: 'Council sessions' } }, { label: title }]}
        eyebrow={{ mk: `Седница, ${r.held ? longDate(r.held, 'mk') : longDate(r.published, 'mk')}`, en: `Session, ${r.held ? longDate(r.held, 'en') : longDate(r.published, 'en')}` }}
        title={title}
        lead={{ mk: `${length(r.duration).mk}, ${r.words.toLocaleString('de-DE')} зборови.`, en: `${length(r.duration).en}, ${r.words.toLocaleString('en')} words.` }}
      />
      {gap > 7 && <Notice kind="stop" title={t({ mk: `Снимката е објавена ${gap} дена по седницата`, en: `The recording was posted ${gap} days after the session` })}>{t({ mk: `Седницата е одржана на ${longDate(r.held, 'mk')}, а објавата со снимката е од ${longDate(r.published, 'mk')}.`, en: `The session was held on ${longDate(r.held, 'en')}; the post with the recording is dated ${longDate(r.published, 'en')}.` })}</Notice>}
      {video?.part && others.length > 0 && (
        <Notice kind="note" title={t({ mk: 'Ова не е целата седница', en: 'This is not the whole session' })}>
          <p>{t({ mk: `Транскриптот е само од една од ${others.length + 1} снимки од оваа седница. Другите немаат транскрипт:`, en: `The transcript covers only one of the ${others.length + 1} recordings of this session. The others have no transcript:` })}</p>
          <ul>{others.map((v) => <li key={v.id}><a href={watch(v.id)} target="_blank" rel="noreferrer">{t(v.part ?? { mk: 'снимка', en: 'recording' })}</a>{v.s && `, ${t(length(v.s))}`}</li>)}</ul>
          {session?.note && <p>{t(session.note)}</p>}
        </Notice>
      )}
      <Notice kind="note" title={t({ mk: 'Пример: приватните имиња се отстранети', en: 'An example: private names are removed' })}>
        {t({ mk: 'Имињата на функционерите и на вработените во јавните служби остануваат. Имињата на приватни лица, една фирма спомената во лична приказна и личните податоци се заменети со ознака во загради. Еден навредлив збор што го употребил говорникот е зацрнет (█). Во машинскиот текст може да останало име што не е препознаено.', en: 'The names of officials and public employees stay. Private people’s names, a company named with a personal story, and personal details are replaced by a mark in brackets. One insulting word that a speaker used is blacked out (█). Machine-made text can hide a name that was not recognised.' })}
      </Notice>
      <Notice kind="care" title={t({ mk: 'Машински транскрипт, не записник', en: 'A machine transcript, not minutes' })}>
        {t({ mk: 'Текстот го направи YouTube автоматски: може да има погрешни зборови, имиња и броеви. Меродавно е видеото: секое означено време води токму до тој момент.', en: 'The text was made automatically by YouTube: wrong words, names and numbers are possible. The video is the source: every time links to that second.' })}
      </Notice>
      <ul className="sm-figures">
        <li><strong>{t(length(r.duration))}</strong><span>{t({ mk: 'снимка', en: 'of recording' })}</span></li>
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
