import { Notice } from '../components/Notice'
import { useEffect, useState } from 'react'
import { NlIcon } from '../ui/nl'
import { Calc, Disclosure, StepTitle, CopyButton } from '../smart/tool'
import { longDate, useLang, useT, type T } from '../i18n'
import { Legal } from '../laws'
import { TOWN } from '../town'
import { agencies } from '../agencies'
import { askedFrom } from '../askedFrom'
import { PageHead } from '../components/ui'
import { byBody } from '../town/words'

// A letter generator only. No question is sent or stored anywhere (docs/SEED.md): the person copies the letter and sends it themselves.
const DEADLINE_DAYS = 20

const BODIES: (T & { agency?: string })[] = TOWN.foi?.bodies ?? [TOWN.fullName]
const STARTERS: T[] = TOWN.foi?.starters ?? [
  { mk: 'Список на сите договори за јавни набавки над 1 милион денари во последните 12 месеци.', en: 'A list of all procurement contracts over 1 million denars in the last 12 months.' },
  { mk: 'Колку пријави за дупки и улично осветлување примивте оваа година и колку се решени?', en: 'How many pothole and street-light reports did you receive this year, and how many were fixed?' },
]

function useParams() {
  const read = () => new URLSearchParams(window.location.hash.split('?')[1] ?? '')
  const [p, setP] = useState(read)
  // biome-ignore lint/correctness/useExhaustiveDependencies: read() only reads the address, so subscribing once is enough
  useEffect(() => { const on = () => setP(read()); window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on) }, [])
  return p
}

export function S5Ask() {
  const t = useT()
  const p = useParams()
  const from = askedFrom(p.get('back'))
  return (
    <div className="k-container page">
      <PageHead
        trail={[{ label: { mk: 'Пратете барање', en: 'Send a request' } }]}
        eyebrow={byBody({ mk: 'Пратете барање до општината', en: 'Send a request to the municipality' }, { mk: 'Пратете барање до градот', en: 'Send a request to the City' })}
        title={{ mk: 'Прашајте за она што го прочитавте', en: 'Turn what you read into a request' }}
        lead={byBody({ mk: 'Општината мора да одговори на барање за информации од јавен карактер. Составете го писмото овде, копирајте го и пратете го самите.', en: 'The municipality has to answer a request for public information. Compose the letter here, then copy it and send it yourself.' }, { mk: 'Градот мора да одговори на барање за информации од јавен карактер. Составете го писмото овде, па копирајте го и пратете го самите.', en: 'The City has to answer a request for public information. Compose the letter here, then copy it and send it yourself.' })}
      />
      {from && (
        <Notice kind="note" title={t({ mk: 'Започнато од:', en: 'Started from:' })}>
          {t(from.label)} <a href={from.href}>{t({ mk: '← назад', en: '← back' })}</a>
        </Notice>
      )}
      <Composer initial={p.get('q') ?? ''} to={p.get('to')} />
      <p className="source">{t({ mk: 'Ако не знаете што да побарате, разгледајте ги', en: 'If you are not sure what to ask for, look through the' })} <a href="#/naodi">{t({ mk: 'наодите', en: 'findings' })}</a>.</p>
    </div>
  )
}

function Composer({ initial, to }: { initial: string; to: string | null }) {
  const t = useT()
  const { lang } = useLang()
  const preset = Math.max(0, BODIES.findIndex((b) => to && b.agency === to))
  const [body, setBody] = useState(preset)
  useEffect(() => { setBody(preset) }, [preset])
  const [q, setQ] = useState(initial)
  useEffect(() => { setQ(initial) }, [initial])
  // the addresses are the municipality's own; the other institutions have none here yet, so their site is linked instead
  const contact = BODIES[body].agency || body > 0 ? undefined : TOWN.foi?.contact
  const mails = contact ? [contact.officer, contact.general].filter((m) => m !== undefined) : []
  const mailTo = mails.length ? `, ${mails.join(', ')}` : ''
  const site = agencies().find((a) => a.id === BODIES[body].agency)?.site
  const pii = /[\w.+-]+@[\w-]+\.[\w.-]+|(?:\+?\d[\s/().-]?){8,}|\b\d{13}\b/.test(q)
  const letter = q.trim()
    ? lang === 'mk'
      ? `До: ${BODIES[body].mk}${mailTo}\nПредмет: Барање за слободен пристап до информации од јавен карактер\n\nВрз основа на Законот за слободен пристап до информации од јавен карактер, ја барам следната информација:\n\n${q.trim()}\n\nВе молам информацијата да ми ја доставите по електронска пошта. Според законот, очекувам одговор најдоцна за ${DEADLINE_DAYS} дена.\n\n[Име и презиме, адреса, е-пошта: додадете ги само овде, во писмото што самите го праќате]`
      : `To: ${BODIES[body].en}${mailTo}\nSubject: Request for access to public information\n\nUnder the Law on Free Access to Public Information, I request the following information:\n\n${q.trim()}\n\nPlease send it to me by email. Under the law, I expect a reply within ${DEADLINE_DAYS} days.\n\n[Full name, address, email: add them only here, in the letter you send yourself]`
    : ''
  return (
    <>
      <Calc id="pismo-h" title={{ mk: 'Напишете писмо', en: 'Write a letter' }} aside={q ? <button type="button" className="sm-textbtn" onClick={() => { setQ(''); setBody(0) }}>{t({ mk: 'Избришете', en: 'Clear' })}</button> : undefined}>
        <div className="sm-split">
          <div className="sm-form">
            <div className="sm-field">
              <label htmlFor="to"><StepTitle n={1}>{t({ mk: 'До кого', en: 'To whom' })}</StepTitle></label>
              <select id="to" className="sm-select" value={body} onChange={(e) => setBody(Number(e.target.value))}>
                {BODIES.map((b, i) => <option key={b.mk} value={i}>{t(b)}</option>)}
              </select>
            </div>
            <div className="sm-field">
              <label htmlFor="q"><StepTitle n={2}>{t({ mk: 'Што сакате да знаете?', en: 'What do you want to know?' })}</StepTitle></label>
              <textarea id="q" className="utrecht-textarea utrecht-textarea--html-textarea" rows={6} maxLength={2000} value={q} onChange={(e) => setQ(e.target.value)} aria-describedby="q-n" />
              <p id="q-n" className="sm-count">{q.length} / 2000</p>
            </div>
            {pii && <Notice kind="care">{t({ mk: 'Изгледа дека во прашањето има е-пошта, телефон или матичен број. Не пишувајте ги тука: допишете ги дури во писмото, на крајот.', en: 'The question seems to contain an email, a phone number or an ID number. Do not put those in the question, only in the letter’s last line.' })}</Notice>}
            <Disclosure title={t({ mk: 'Или почнете од пример', en: 'Or start from an example' })} open={!initial}>
              <div className="starters">
                {STARTERS.map((s, i) => <button key={i} type="button" className="starter" aria-pressed={q === t(s)} onClick={() => setQ(t(s))}>{t(s)}</button>)}
              </div>
            </Disclosure>
          </div>
          <div className="sm-result">
            <h3><StepTitle n={3}>{t({ mk: 'Пратете го самите', en: 'Send it yourself' })}</StepTitle></h3>
            {letter
              ? <pre className="sm-paper" tabIndex={0}>{letter}</pre>
              : <div className="sm-paper sm-paper--empty"><NlIcon name="file-text" size="lg" /><p>{t({ mk: 'Тука ќе се појави писмото, со веќе напишани закон, предмет и рок.', en: 'The letter appears here, with the law, subject and deadline already written.' })}</p></div>}
            <CopyButton text={letter} label={{ mk: 'Копирајте го писмото', en: 'Copy the letter' }} className="sm-btn--blue sm-btn--wide" disabled={!letter} />
            {contact && (
              <div className="ask-to">
                <h4>{t(mails.length > 1 ? { mk: 'Испратете го на овие адреси', en: 'Send it to these addresses' } : { mk: 'Испратете го на оваа адреса', en: 'Send it to this address' })}</h4>
                <ul>
                  {contact.officer && <li><strong>{contact.officer}</strong> <span>{t({ mk: 'службено лице за информации', en: 'information officer' })}</span></li>}
                  {contact.general && <li><strong>{contact.general}</strong> <span>{t({ mk: 'општа адреса', en: 'general address' })}</span></li>}
                </ul>
                <CopyButton text={mails.join(', ')} label={mails.length > 1 ? { mk: 'Копирајте ги адресите', en: 'Copy the addresses' } : { mk: 'Копирајте ја адресата', en: 'Copy the address' }} className="sm-btn--blue sm-btn--wide" />
                <p>{typeof contact.source === 'string'
                  ? <a href={contact.source} target="_blank" rel="noreferrer">{t({ mk: 'Од официјалниот сајт', en: 'From the official site' })}{contact.seen && `, ${longDate(contact.seen, lang)}`} <span aria-hidden="true">↗</span></a>
                  : t({ mk: `Извор: ${contact.source.mk}. Понова адреса не најдовме, па проверете дали уште важи.`, en: `Source: ${contact.source.en}. We found no newer address, so check that it still works.` })}</p>
              </div>
            )}
            {!contact && <p className="ask-to">{t({ mk: 'Адресата за е-пошта на оваа институција уште ја немаме.', en: 'We do not have this institution’s e-mail address yet.' })}{site && <> <a href={/^https?:/.test(site) ? site : `https://${site}`} target="_blank" rel="noreferrer">{t({ mk: 'Побарајте ја на нејзиниот сајт', en: 'Look for it on its site' })} <span aria-hidden="true">↗</span></a></>}</p>}
            <Notice kind="care"><p><strong>{t({ mk: 'Ништо не се испраќа и не се чува.', en: 'Nothing is sent and nothing is stored.' })}</strong> {t({ mk: 'Го копирате писмото и самите го испраќате, со свое име.', en: 'You copy the letter and send it yourself, with your own name.' })}</p></Notice>
          </div>
        </div>
      </Calc>
      <Disclosure title={t({ mk: `Рокови и жалба: одговор за ${DEADLINE_DAYS} дена`, en: `Deadlines and appeals: an answer within ${DEADLINE_DAYS} days` })}>
        <p><Legal>{t({ mk: `Според Законот за слободен пристап до информации од јавен карактер, институцијата (во законот: „имател на информација“) мора да одговори најдоцна за ${DEADLINE_DAYS} дена (чл. 21). Рокот може да се продолжи до 30 дена (чл. 22), а ако барањето е одбиено, во рок од 15 дена може да поднесете жалба до Агенцијата за слободен пристап до информации (чл. 27). Законскиот текст што го користиме е од 2019; проверете дали има подоцнежни измени.`, en: `Under the Law on Free Access to Public Information the holder must answer within ${DEADLINE_DAYS} days at the latest (Art. 21), the deadline can be extended to 30 days (Art. 22), and if the request is refused you can appeal to the Agency within 15 days (Art. 27). The text is from 2019; check for later amendments.` })}</Legal></p>
      </Disclosure>
    </>
  )
}
