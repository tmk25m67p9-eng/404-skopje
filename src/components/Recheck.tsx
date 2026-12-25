import { Notice } from './Notice'
import { mergedInto } from '../record'
import { longDate, useLang, useT } from '../i18n'
import { TOWN } from '../town'
import { NlIcon } from '../ui/nl'
import { disputes, repairs } from '../fixed'

/** The day the findings were last looked at again; where there was no second look, the day of the first check. */
export const lastChecked = () => TOWN.recheck?.date ?? TOWN.checked

const STATE = {
  same: { mk: 'Сè уште важи.', en: 'Still the case.' },
  changed: { mk: 'Има промена.', en: 'Something has changed.' },
  fixed: { mk: 'Поправено.', en: 'Fixed.' },
  partly: { mk: 'Делумно поправено.', en: 'Partly fixed.' },
  online: { mk: 'Сè уште е објавено.', en: 'Still published.' },
  not: { mk: 'Не е повторно проверено.', en: 'Not checked again.' },
}

/** The mark of a finding that is fixed or partly fixed; the same one on its page, in every list and on #/naodi?v=fixed. */
export function FixedPill({ status, plural }: { status: 'fixed' | 'partly'; plural?: boolean }) {
  const t = useT()
  return status === 'fixed'
    ? <span className="pill pill--info pill--success"><NlIcon name="check-circle" size="sm" />{t({ mk: plural ? 'Поправени' : 'Поправено', en: 'Fixed' })}</span>
    : <span className="pill pill--info pill--warning">{t({ mk: plural ? 'Делумно поправени' : 'Делумно поправено', en: 'Partly fixed' })}</span>
}

/** The mark of a finding someone objects to, while it is not settled. */
export function DisputedPill({ plural }: { plural?: boolean }) {
  const t = useT()
  return <span className="pill pill--info pill--warning">{t({ mk: plural ? 'Оспорени' : 'Оспорено', en: 'Disputed' })}</span>
}

/** On a finding's page: whether it still holds, and when that was looked at. */
export function RecheckLine({ n }: { n: number }) {
  const t = useT()
  const { lang } = useLang()
  const done = repairs().find((x) => x.finding === n)
  // fixed or partly fixed: the day and the words of the history, with the way to the others
  if (done) return <p className="recheck"><FixedPill status={done.status} /> {longDate(done.date, lang)}. {done.text && <>{t(done.text)} </>}<a className="intext" href="#/naodi?v=fixed">{t({ mk: 'Сите поправени наоди', en: 'All fixed findings' })}</a></p>
  const r = TOWN.recheck?.results[n]
  const open = disputes().find((x) => x.finding === n)
  if (open) return <p className="recheck"><DisputedPill /> {longDate(open.date, lang)}. {t(open.text)} {t({ mk: 'Сè уште не е утврдено дали наодот е точен.', en: 'It is not settled yet whether the finding is right.' })} <a className="intext" href="#/naodi?v=fixed">{t({ mk: 'Сите оспорени наоди', en: 'All disputed findings' })}</a></p>
  if (!TOWN.recheck || !r) return null
  const on = longDate(TOWN.recheck.date, lang)
  return (
    <p className={`recheck recheck--${r.state}`}>
      <strong>{t(STATE[r.state])}</strong>{' '}
      {r.state !== 'not' && t({ mk: `Повторно проверено на ${on}.`, en: `Checked again on ${on}.` })}
      {r.note && <> {t(r.note)}</>}
    </p>
  )
}

/** In a list: only what is no longer simply so gets a mark. */
export function RecheckTag({ n }: { n: number }) {
  const t = useT()
  const done = repairs().find((x) => x.finding === n)
  if (done) return <FixedPill status={done.status} />
  if (disputes().some((x) => x.finding === n)) return <DisputedPill />
  const r = TOWN.recheck?.results[n]
  if (!r || r.state === 'same' || r.state === 'online') return null
  return <span className={`rechecktag rechecktag--${r.state}`}>{t({ changed: { mk: 'има промена', en: 'changed' }, fixed: { mk: 'поправено', en: 'fixed' }, partly: { mk: 'делумно поправено', en: 'partly fixed' }, not: { mk: 'не е повторно проверено', en: 'not checked again' } }[r.state])}</span>
}

/** On the findings page: the whole second look in one sentence. */
export function RecheckSummary() {
  const t = useT()
  const { lang } = useLang()
  if (!TOWN.recheck) return null
  const all = Object.entries(TOWN.recheck.results).filter(([n]) => !mergedInto(Number(n))).map(([, r]) => r)
  const c = (s: string) => all.filter((r) => r.state === s).length
  const on = longDate(TOWN.recheck.date, lang)
  const s = (n: number) => n % 10 === 1 && n % 100 !== 11 // Macedonian: 1, 21, 31… take the singular
  const parts = {
    mk: [`${c('same')} сè уште ${s(c('same')) ? 'важи' : 'важат'}`, c('changed') && `кај ${c('changed')} има промена`, c('fixed') && `${c('fixed')} ${s(c('fixed')) ? 'е поправен' : 'се поправени'}`, c('partly') && `${c('partly')} ${s(c('partly')) ? 'е делумно поправен' : 'се делумно поправени'}`, c('online') && `кај ${c('online')} објавата сè уште е на сајтот`, c('not') && `${c('not')} не ${s(c('not')) ? 'е повторно проверен' : 'се повторно проверени'}`].filter(Boolean).join(', '),
    en: [`${c('same')} are still the case`, c('changed') && `${c('changed')} have changed`, c('fixed') && `${c('fixed')} are fixed`, c('partly') && `${c('partly')} are partly fixed`, c('online') && `${c('online')} are posts still published`, c('not') && `${c('not')} were not checked again`].filter(Boolean).join(', '),
  }
  return (
    <Notice kind="note"><p>
        <strong>{t({ mk: `Повторна проверка на ${on}:`, en: `Checked again on ${on}:` })}</strong>{' '}
        {t({ mk: `од вкупно ${all.length} наоди, ${parts.mk}.`, en: `of ${all.length} findings, ${parts.en}.` })}
      </p></Notice>
  )
}
