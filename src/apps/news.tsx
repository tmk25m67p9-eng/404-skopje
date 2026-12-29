import { Notice } from '../components/Notice'
import { useState } from 'react'
import { useT, type T } from '../i18n'
import { TOWN } from '../town'
import { Button } from '../ui/button'
import { Chips, useStored, type AppDef, type View } from './parts'
import { byBody } from '../town/words'

const NAMES: Record<string, T> = {
  schools: { mk: 'Училишта и градинки', en: 'Schools and kindergartens' }, planning: { mk: 'Урбанизам', en: 'Planning' }, jobs: { mk: 'Вработувања', en: 'Jobs' },
  roads: { mk: 'Улици и сообраќај', en: 'Streets and traffic' }, water: { mk: 'Вода и комунални', en: 'Water and utilities' }, money: { mk: 'Буџет и такси', en: 'Budget and fees' }, council: { mk: 'Седници на Советот', en: 'Council sessions' },
}
const NOTICES = TOWN.notices ?? []
const TOPICS = [...new Set(NOTICES.map((n) => n.topic))].map((id) => ({ id, name: NAMES[id] ?? { mk: id, en: id } }))
const useTopics = () => useStored<string[]>('topics', TOPICS.map((x) => x.id))
const host = new URL(TOWN.site).host

function TopicPick() {
  const t = useT()
  const [on, setOn] = useTopics()
  return (
    <div className="chips" role="group" aria-label={t({ mk: 'Теми што ме засегаат', en: 'Topics that affect me' })}>
      {
        TOPICS.map((x) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={on.includes(x.id)}
            onClick={() => setOn(on.includes(x.id) ? on.filter((i) => i !== x.id) : [...on, x.id])}
          >
            {t(x.name)}
          </button>
        ))
      }
    </div>
  )
}

function Feed() {
  const t = useT()
  const [on] = useTopics()
  const shown = NOTICES.filter((n) => on.includes(n.topic)).sort((a, b) => Number(!!b.urgent) - Number(!!a.urgent))
  return (
    <>
      <TopicPick />
      <p className="muted" aria-live="polite">{shown.length ? t({ mk: `${shown.length} известувања`, en: `${shown.length} notices` }) : t({ mk: 'Изберете барем една тема.', en: 'Pick at least one topic.' })}</p>
      <ul className="cards2 cards2--wide">
        {shown.map((n) => (
          <li key={n.title.en} className={`card2${n.urgent ? ' card2--urgent' : ''}`}>
            <p className="tag">{n.urgent ? `${t({ mk: 'Итно', en: 'Urgent' })} · ` : ''}{t(NAMES[n.topic] ?? { mk: n.topic, en: n.topic })} · {t(n.when)}</p>
            <h2>{t(n.title)}</h2>
            <p>{t(n.why)}</p>
            <a href={n.href} target="_blank" rel="noreferrer">{t({ mk: `Изворот на ${host}`, en: `Source on ${host}` })}</a>
          </li>
        ))}
      </ul>
      <Notice kind="care"><p>{t(byBody({ mk: 'Известувањата се вистински, преземени од сајтот на општината на датумот на проверката. Тука не се обновуваат.', en: 'The notices are real, from the municipality’s site on the day it was checked. They are not updated here.' }, { mk: 'Известувањата се вистински, од страницата на градот, на датумот на проверката. Не се ажурираат тука.', en: 'The notices are real, from the City’s site on the day it was checked. They are not updated here.' }))}</p></Notice>
    </>
  )
}

function Subscribe() {
  const t = useT()
  const [channel, setChannel] = useStored<'viber' | 'email' | 'sms'>('channel', 'viber')
  const [on] = useTopics()
  const [done, setDone] = useState(false)
  const sample = NOTICES.find((n) => on.includes(n.topic) && n.urgent) ?? NOTICES.find((n) => on.includes(n.topic))
  return (
    <div className="split">
      <div className="card2">
        <h2>{t({ mk: '1. Што ве засега', en: '1. What affects you' })}</h2>
        <TopicPick />
        <h2>{t({ mk: '2. Како да стигне', en: '2. How it should reach you' })}</h2>
        <Chips label={t({ mk: 'Канал', en: 'Channel' })} value={channel} onChange={setChannel} options={[{ v: 'viber', l: 'Viber' }, { v: 'email', l: t({ mk: 'Е-пошта', en: 'Email' }) }, { v: 'sms', l: 'SMS' }]} />
        <Button disabled={!on.length} onClick={() => setDone(true)}>{t({ mk: 'Пријавете се (пример)', en: 'Subscribe (example)' })}</Button>
        <p className="muted" aria-live="polite">{done ? t({ mk: 'Изборот е зачуван само на овој уред. Ништо не е испратено.', en: 'Your choice is saved on this device only. Nothing was sent.' }) : t({ mk: 'Без телефонски број и без име во овој пример.', en: 'No phone number and no name in this example.' })}</p>
      </div>
      <div>
        <h2>{t({ mk: 'Вака би изгледала пораката', en: 'The message would look like this' })}</h2>
        <div className="bubble">
          {sample ? <><p className="tag">{channel === 'viber' ? 'Viber' : channel === 'email' ? t({ mk: 'Е-пошта', en: 'Email' }) : 'SMS'} · {t(TOWN.name)}</p><p><strong>{t(sample.title)}</strong></p><p>{t(sample.when)}</p>{channel !== 'sms' && <p>{t(sample.why)}</p>}<p><a href={sample.href} target="_blank" rel="noreferrer">{t({ mk: 'Прочитајте повеќе', en: 'Read more' })}</a></p></> : <p>{t({ mk: 'Изберете тема.', en: 'Pick a topic.' })}</p>}
        </div>
        <p className="muted">{t({ mk: 'Предлог: без алгоритам, секое известување стигнува до сите пријавени, најмалку 8 дена пред рокот.', en: 'Proposal: no algorithm, every notice reaches all subscribers, at least 8 days before the deadline.' })}</p>
      </div>
    </div>
  )
}

const RUMOUR = TOWN.rumour ?? []
function Rumour() {
  const t = useT()
  const [step, setStep] = useState(0)
  return (
    <>
      <ol className="spread" aria-live="polite">
        {RUMOUR.slice(0, step + 1).map((s, i) => <li key={i} className={s.tone === 'fact' ? 'fact' : 'rumour'}><p className="tag">{s.tone === 'fact' ? t({ mk: 'Факт', en: 'Fact' }) : t({ mk: 'Гласина', en: 'Rumour' })} · {t(s.who)} · {t({ mk: `${s.reach} луѓе`, en: `${s.reach} people` })}</p><p>{t(s.text)}</p></li>)}
      </ol>
      {step < RUMOUR.length - 1 ? <Button onClick={() => setStep(step + 1)}>{t({ mk: 'Што се случува потоа?', en: 'What happens next?' })}</Button> : <Button variant="secondary" onClick={() => setStep(0)}>{t({ mk: 'Од почеток', en: 'Start again' })}</Button>}
      <Notice kind="care"><p>{t({ mk: 'Измислен пример, заснован на вистинско известување.', en: 'A made-up example, based on a real notice.' })}</p></Notice>
    </>
  )
}

const QUESTIONS: T[] = [
  { mk: 'Знам кој точно го објавил, а не само „сигурен извор“.', en: 'I know who posted it, by name, not just “a reliable source”.' },
  { mk: 'Има линк до документ, одлука или датум.', en: 'It links to a document, a decision or a date.' },
  { mk: 'Истото го пишува и некој друг, независен.', en: 'Someone else, independently, says the same.' },
  { mk: 'Не ме тера да се налутам пред да размислам.', en: 'It is not pushing me to get angry before thinking.' },
  { mk: 'Фотографијата е од тука и од сега.', en: 'The photo is from here and from now.' },
]
function Before() {
  const t = useT()
  const [yes, setYes] = useState<number[]>([])
  return (
    <>
      <fieldset className="choices choices--cards">
        <legend>{t({ mk: 'Означете што важи за објавата што сакате да ја споделите', en: 'Tick what is true of the post you want to share' })}</legend>
        {QUESTIONS.map((q, i) => <label key={i}><input type="checkbox" checked={yes.includes(i)} onChange={() => setYes(yes.includes(i) ? yes.filter((x) => x !== i) : [...yes, i])} /> {t(q)}</label>)}
      </fieldset>
      <div className={`verdict verdict--${yes.length === 5 ? 'ok' : 'wait'}`} aria-live="polite">
        <strong>{yes.length} / 5</strong>
        <p>{yes.length === 5 ? t({ mk: 'Изгледа дека може да се провери. Споделете ја заедно со изворот.', en: 'It looks checkable. Share it together with the source.' }) : t({ mk: 'Уште не ја споделувајте. Прво проверете го она што не е означено.', en: 'Don’t share it yet. First check what is not ticked.' })}</p>
      </div>
    </>
  )
}

const views: View[] = [
  { id: 'izvestuvanja', icon: 'bell', label: { mk: 'Известувања', en: 'Notices' }, title: { mk: 'Само она што ве засега', en: 'Only what affects you' }, lead: byBody({ mk: 'Важните известувања од општината, одвоени од вестите и настаните.', en: 'The municipality’s important notices, apart from news and events.' }, { mk: 'Важните известувања од градот, одвоени од вестите и настаните.', en: 'The City’s important notices, apart from news and events.' }), Page: Feed },
  { id: 'pretplata', icon: 'send', label: { mk: 'Претплата', en: 'Subscribe' }, title: { mk: 'Нека стигне до вас', en: 'Let it come to you' }, Page: Subscribe },
  ...(RUMOUR.length ? [{ id: 'glasina', icon: 'question-circle', label: { mk: 'Гласина или факт', en: 'Rumour or fact' }, title: { mk: 'Што стигнува прво?', en: 'Which arrives first?' }, Page: Rumour }] : []),
  { id: 'proveri', icon: 'check-circle', label: { mk: 'Пред да споделите', en: 'Before you share' }, title: { mk: 'Пет проверки пред да споделите', en: 'Five checks before you share' }, Page: Before },
]

export const news: AppDef = {
  about: { mk: 'Изберете ги темите што ве засегаат и ќе ги видите само тие известувања, одвоени од другите вести. Алатката покажува и како би можеле да стигнат до вас преку Viber, е-пошта или SMS, за да не пропуштите важен рок.', en: 'Choose the topics that affect you and see only those notices, apart from the other news. The tool also shows how they could reach you by Viber, email or SMS, so that you do not miss an important deadline.' },
  source: { label: { mk: host, en: host }, href: TOWN.site }, views,
}
