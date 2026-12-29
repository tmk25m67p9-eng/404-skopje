import { Notice } from '../components/Notice'
import { useState } from 'react'
import { useT, type T } from '../i18n'
import { TOWN } from '../town'
import { Button } from '../ui/button'
import { Calc } from '../smart/tool'
import { Figures, screen, useStored, type AppDef } from './parts'
import { byBody } from '../town/words'
import { useStepTop } from '../useStepTop'

const P = TOWN.paperTrail!
const FACTS = TOWN.today.hartija ?? []
type Case = { ref: string; account: string; stage: number }

const STEPS: T[] = [{ mk: 'Најава', en: 'Sign in' }, { mk: 'Податоци', en: 'Details' }, { mk: 'Проверка', en: 'Check' }, { mk: 'Поднесено', en: 'Sent' }]
const STAGES: T[] = [{ mk: 'Примено', en: 'Received' }, { mk: 'Во обработка', en: 'Being processed' }, { mk: 'Решение', en: 'Decision' }, { mk: 'Уплатено', en: 'Paid' }]

function Apply() {
  const t = useT()
  const [step, setStep] = useState(0)
  const [account, setAccount] = useState('MK07 …4417')
  const [agree, setAgree] = useState(false)
  const [error, setError] = useState(false)
  const [, setCase] = useStored<Case | null>('case', null)
  const ref = 'НОВ-2026-0412'
  const top = useStepTop<HTMLDivElement>(step)
  const send = () => { if (!agree) { setError(true); return } setCase({ ref, account, stage: 0 }); setStep(3) }
  return (
    <div className="flow" ref={top}>
      <Notice kind="care"><p>{t({ mk: 'Податоците се измислени и ништо не се испраќа. Рокот од 15 дена е наш предлог, а не постојно правило.', en: 'The data is made up and nothing is sent. The 15-day deadline is a proposal, not a current rule.' })}</p></Notice>
      <Calc id="baranje-h" title={{ mk: 'Барање во четири чекори', en: 'A request in four steps' }} aside={<span className="sm-of">{t({ mk: `Чекор ${step + 1} од 4`, en: `Step ${step + 1} of 4` })}</span>}>
      <ol className="progress" aria-label={t({ mk: 'Чекори', en: 'Steps' })}>
        {STEPS.map((s, i) => <li key={i} aria-current={i === step ? 'step' : undefined} className={i <= step ? 'done' : ''}><span>{i + 1}</span> {t(s)}</li>)}
      </ol>
      <div className="card2 flow__card">
        {step === 0 && (
          <>
            <h2>{t({ mk: 'Најавете се', en: 'Sign in' })}</h2>
            <p>{t(byBody({ mk: 'Со електронска идентификација. Не треба копија од личната карта: општината веќе знае кој сте.', en: 'With electronic ID. No copy of an ID card: the municipality knows who you are.' }, { mk: 'Со електронска идентификација. Не треба копија од лична карта: градот знае кој сте.', en: 'With electronic ID. No copy of an ID card: the City knows who you are.' }))}</p>
            <ul className="ticks">
              <li>{t({ mk: 'Трае околу пет минути', en: 'Takes about five minutes' })}</li>
              <li>{t({ mk: 'Ништо за печатење', en: 'Nothing to print' })}</li>
              <li>{t({ mk: 'Ниту една посета на шалтер', en: 'No visit to a counter' })}</li>
            </ul>
            <Button onClick={() => setStep(1)}>{t({ mk: 'Најавете се (пример)', en: 'Sign in (example)' })}</Button>
          </>
        )}
        {step === 1 && (
          <>
            <h2>{t({ mk: 'Податоците се веќе пополнети', en: 'The details are already filled in' })}</h2>
            <dl className="facts">
              <div><dt>{t({ mk: 'Бебе', en: 'Baby' })}</dt><dd>{t({ mk: 'Ана, родена 3.11.2026', en: 'Ana, born 3 Nov 2026' })}<small>{t({ mk: 'од матичната книга', en: 'from the birth registry' })}</small></dd></div>
              <div><dt>{t({ mk: 'Родител', en: 'Parent' })}</dt><dd>{t({ mk: 'пример', en: 'example' })}<small>{t({ mk: 'од електронската идентификација', en: 'from the electronic ID' })}</small></dd></div>
            </dl>
            <fieldset className="choices">
              <legend>{t({ mk: 'Каде да се уплати?', en: 'Where should it be paid?' })}</legend>
              {['MK07 …4417', t({ mk: 'Друга сметка', en: 'Another account' })].map((a) => <label key={a}><input type="radio" name="acc" checked={account === a} onChange={() => setAccount(a)} /> {a}</label>)}
            </fieldset>
            <div className="btnrow"><Button onClick={() => setStep(2)}>{t({ mk: 'Продолжете', en: 'Continue' })}</Button><Button variant="subtle" onClick={() => setStep(0)}>{t({ mk: 'Назад', en: 'Back' })}</Button></div>
          </>
        )}
        {step === 2 && (
          <>
            <h2>{t({ mk: 'Проверете пред да поднесете', en: 'Check before you send' })}</h2>
            <dl className="facts">
              <div><dt>{t({ mk: 'Барање', en: 'Request' })}</dt><dd>{t(P.service)}</dd></div>
              <div><dt>{t({ mk: 'Сметка', en: 'Account' })}</dt><dd>{account}</dd></div>
              <div><dt>{t({ mk: 'Документи за прилог', en: 'Documents to attach' })}</dt><dd>{t({ mk: 'нема: податоците веќе постојат', en: 'none: the data already exists' })}</dd></div>
            </dl>
            {error && <p className="error" role="alert">{t({ mk: 'Означете ја согласноста за да поднесете.', en: 'Tick the consent box to send.' })}</p>}
            <label className="check"><input type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); setError(false) }} aria-invalid={error || undefined} /> {t({ mk: 'Се согласувам податоците да се користат само за ова барање.', en: 'I agree my details are used for this request only.' })}</label>
            <div className="btnrow"><Button onClick={send}>{t({ mk: 'Поднесете (пример)', en: 'Send (example)' })}</Button><Button variant="subtle" onClick={() => setStep(1)}>{t({ mk: 'Назад', en: 'Back' })}</Button></div>
          </>
        )}
        {step === 3 && (
          <>
            <h2>{t({ mk: 'Барањето е примено (пример)', en: 'Request received (example)' })}</h2>
            <p className="bigref">{ref}</p>
            <p>{t({ mk: 'Состојбата може да ја следите во „Моето барање“. Предлог: решение и уплата најдоцна за 15 дена, со СМС при секоја промена.', en: 'Follow it under “My request”. Proposed: decision and payment within 15 days, with a text message at every change.' })}</p>
            <div className="btnrow"><a className="utrecht-button utrecht-button--primary-action" href={screen('hartija', 'moe')}>{t({ mk: 'Следете го барањето', en: 'Follow the request' })}</a><Button variant="subtle" onClick={() => { setStep(0); setAgree(false) }}>{t({ mk: 'Ново барање', en: 'New request' })}</Button></div>
          </>
        )}
      </div>
      </Calc>
    </div>
  )
}

function Mine() {
  const t = useT()
  const [c, setCase] = useStored<Case | null>('case', null)
  if (!c) return <div className="empty"><p>{t({ mk: 'Сè уште немате поднесено барање.', en: 'You have not sent a request yet.' })}</p><a className="utrecht-button utrecht-button--primary-action" href={screen('hartija', 'baranje')}>{t({ mk: 'Поднесете барање', en: 'Send a request' })}</a></div>
  return (
    <div className="card2">
      <p className="tag">{c.ref}</p>
      <h2>{t(P.service)}</h2>
      <ol className="timeline2">
        {STAGES.map((s, i) => <li key={i} className={i <= c.stage ? 'done' : ''} aria-current={i === c.stage ? 'step' : undefined}>{t(s)}</li>)}
      </ol>
      <div className="btnrow">
        {c.stage < STAGES.length - 1 && <Button onClick={() => setCase({ ...c, stage: c.stage + 1 })}>{t({ mk: 'Прикажете го следниот статус', en: 'Show the next status' })}</Button>}
        <Button variant="subtle" onClick={() => setCase(null)}>{t({ mk: 'Избришете го примерот', en: 'Delete the example' })}</Button>
      </div>
    </div>
  )
}

function Today() {
  const t = useT()
  return (
    <>
      <Figures items={[{ n: P.steps.length, label: t({ mk: 'чекори денес', en: 'steps today' }) }, { n: STEPS.length - 1, label: t({ mk: 'екрани во примерот', en: 'screens in the example' }) }]} />
      <ol className="journey">
        {P.steps.map((s, i) => <li key={i} className={s.kind === 'measure' ? 'unknown' : ''}><span>{i + 1}</span><p>{t(s.what)}{s.kind === 'measure' && <small>{t({ mk: 'се мери на терен', en: 'to be measured on site' })}</small>}</p></li>)}
      </ol>
      {FACTS.length > 0 && (
        <ul className="cards2">
          {FACTS.map((f, i) => (
            <li key={i} className="card2">
              <p className="money">{typeof f.big === 'object' && f.big !== null && 'mk' in f.big ? t(f.big as T) : String(f.big)}</p>
              <p>{t(f.label)}</p>
              {f.source && <p className="muted">{f.href ? <a href={f.href} target="_blank" rel="noreferrer">{t(f.source)}</a> : t(f.source)}</p>}
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

function Fieldwork() {
  const t = useT()
  const rows: T[] = [
    { mk: 'Датум и време на посетата', en: 'Date and time of the visit' },
    { mk: 'Колку минути чекање на шалтер', en: 'Minutes waiting at the counter' },
    { mk: 'Колку посети вкупно (и за копии и изводи)', en: 'Visits in total (including copies and certificates)' },
    { mk: 'Трошок за копии и такси (денари)', en: 'Cost of copies and fees (denars)' },
    { mk: 'Дали побараа нешто што го нема на формуларот?', en: 'Did they ask for anything not on the form?' },
    { mk: 'Колку дена до решението, и како стигна', en: 'Days until the decision, and how it arrived' },
  ]
  return (
    <>
      <table className="logtable"><tbody>{rows.map((r, i) => <tr key={i}><th scope="row">{t(r)}</th><td /></tr>)}</tbody></table>
      <Button variant="secondary" onClick={() => window.print()}>{t({ mk: 'Испечатете', en: 'Print' })}</Button>
    </>
  )
}

export const paper: AppDef = {
  about: byBody({ mk: 'Вака општината би можела да прима барања преку интернет. Податоците што институциите веќе ги имаат би биле пополнети, па не би морале да печатите, да копирате документи или да чекате на шалтер, а состојбата би ја следеле на екран.', en: 'This is how the municipality could take applications online. Details that public bodies already hold would be filled in, so you would not have to print, copy documents or queue at a counter, and you could follow progress on screen.' }, { mk: 'Вака градот би можел да прима барања преку интернет. Податоците што институциите веќе ги имаат би биле пополнети, па не би морале да печатите, да копирате документи или да чекате на шалтер, а состојбата би ја следеле на екран.', en: 'This is how the City could take applications online. Details that public bodies already hold would be filled in, so you would not have to print, copy documents or queue at a counter, and you could follow progress on screen.' }),
  source: { label: { mk: `Услугите на ${new URL(TOWN.site).host}`, en: `Services on ${new URL(TOWN.site).host}` }, href: FACTS.find((f) => f.href)?.href ?? TOWN.site },
  views: [
    { id: 'baranje', icon: 'send', label: { mk: 'Ново барање', en: 'New request' }, title: { mk: 'Паричен надоместок за новороденче', en: 'Payment for a newborn' }, lead: { mk: 'Истото барање, без печатење, копирање и чекање.', en: 'The same request, without printing, copying or queuing.' }, Page: Apply },
    { id: 'moe', icon: 'folder-check', label: { mk: 'Моето барање', en: 'My request' }, title: { mk: 'Каде е моето барање', en: 'Where my request is' }, Page: Mine },
    { id: 'denes', icon: 'slash-circle', label: { mk: 'Како е денес', en: 'Today' }, title: { mk: 'Како се поднесува денес', en: 'How it is done today' }, lead: { mk: 'Само што може да се провери.', en: 'Only what can be checked.' }, Page: Today },
    { id: 'teren', icon: 'printer', label: { mk: 'За копирање', en: 'For copiers' }, title: { mk: 'Дневник од терен', en: 'Fieldwork log' }, lead: { mk: 'За оној што ќе го прави ова во друг град: пополнете го кога вистински ќе поднесувате барање.', en: 'For whoever does this in another town: fill it in during a real application.' }, Page: Fieldwork },
  ],
}
