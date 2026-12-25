import { CALLOUTS } from '../callouts'
import { PageHead } from '../components/ui'
import { TopicPill, ProblemPill } from '../components/Labels'
import { askHref } from '../components/AskCta'
import { SourceCopy } from '../components/SourceCopy'
import { NlButton } from '../ui/nl'
import { Legal } from '../laws'
import { longDate, useLang, useT, type T } from '../i18n'
import type { TopicId } from '../taxonomy'
import { Tagline } from '../components/Tagline'

const topic = (x: string): TopicId => (({ 't-rights': 'rights', 't-money': 'money' }) as Record<string, TopicId>)[x] ?? 'decisions'

/** "What is late": only deadlines that come from a cited source count as late. Reports with no found deadline are listed apart. */
export function Late() {
  const t = useT()
  const { lang } = useLang()
  const D = CALLOUTS!
  const letterOf = (key: string | undefined, what: T) => {
    const own = key ? D.letters?.[key] : undefined
    return {
      text: own ? t(own.text) : t({ mk: `Барам да ми го доставите или да ми кажете каде е објавено: ${what.mk}.`, en: `Please send me, or tell me where it is published: ${what.en}.` }),
      button: own ? t(own.button) : t({ mk: 'Побарајте го', en: 'Ask for it' }),
    }
  }
  const ask = (key: string | undefined, what: T) => {
    const l = letterOf(key, what)
    return <span className="docact"><NlButton size="sm" variant="primary" href={askHref(l.text, '#/obvrski/docni')} ariaLabel={`${l.button}: ${t(what)}`}>{l.button}</NlButton></span>
  }
  const N = D.notices
  const notice: T = N ? { mk: `Најава на седница: ${N.count} од ${N.count} под 7 дена`, en: `Session notice: ${N.count} of ${N.count} under 7 days` } : { mk: '', en: '' }
  return (
    <div className="k-container page elder">
      <PageHead
        trail={[{ href: '#/obvrski', label: { mk: 'Обврски', en: 'Obligations' } }, { label: { mk: 'Што доцни или не е објавено', en: 'Late or not published' } }]}
        title={{ mk: 'Што доцни или не е објавено', en: 'Late or not published' }}
        lead={{ mk: 'За доцнење се смета само она чиј рок е запишан во наведен извор.', en: 'Something counts as late only when its deadline is written in a cited source.' }}
      />
      <p className="source">{t({ mk: `Проверено ${longDate(D.checked, lang)}.`, en: `Checked ${longDate(D.checked, lang)}.` })}</p>

      <Tagline />
      <p>{t({ mk: 'Ако нешто од ова ви треба, побарајте го писмено: ', en: 'If you need something from this list, ask for it in writing: ' })}<a href="#/prashaj">{t({ mk: 'пратете барање', en: 'send a request' })}</a>{t({ mk: '. По закон мора да ви одговорат најдоцна за 20 дена.', en: '. The law requires an answer within 20 days.' })}</p>

      <h2>{t({ mk: 'Задоцнето', en: 'Late' })}</h2>
      <ul className="plist">
        {D.late.map((x) => (
          <li key={x.id} className="pcard">
            <h3>{t(x.what)}</h3>
            <p><strong>{longDate(x.due, lang)}</strong> · {t({ mk: `задоцнето ${x.days} дена`, en: `${x.days} days overdue` })}</p>
            <p>{t(x.note)}</p>
            <p className="source">{t({ mk: 'Основа: ', en: 'Basis: ' })}<Legal>{t(x.basis)}</Legal></p>
            <ul className="tagchips"><li><TopicPill id={topic(x.topic)} /></li><li><ProblemPill id="out-of-date" /></li></ul>
            <a href={x.page}>{t({ mk: 'Страницата каде треба да биде', en: 'The page where it should be' })}</a>
            {ask(undefined, x.what)}
          </li>
        ))}
        {N && (
        <li className="pcard">
          <h3>{t(notice)}</h3>
          <p>{t(N.note)}</p>
          <p className="source">{t({ mk: 'Основа: ', en: 'Basis: ' })}<Legal>{t(N.basis)}</Legal></p>
          <ul className="tagchips"><li><TopicPill id="decisions" /></li><li><ProblemPill id="out-of-date" /></li></ul>
          <a href={N.page}>{t({ mk: 'Седници на Советот', en: 'Council sessions' })}</a>
          {ask(N.letter, notice)}
        </li>
        )}
      </ul>

      {!!D.undated?.length && (<>
        <h2>{t({ mk: 'Не е објавено, рок не е пронајден', en: 'Not published, no deadline found' })}</h2>
        <ul className="plist">
          {D.undated.map((x) => (
            <li key={x.id} className="pcard">
              <h3>{t(x.what)}</h3>
              <p>{t(x.note)}</p>
              <p className="source">{t({ mk: 'Основа: ', en: 'Basis: ' })}<Legal>{t(x.basis)}</Legal> · <SourceCopy doc="access" /></p>
              <ul className="tagchips"><li><TopicPill id={topic(x.topic)} /></li></ul>
              <a href={x.page}>{t({ mk: 'Страницата каде треба да биде', en: 'The page where it should be' })}</a>
              {ask(x.letter, x.what)}
            </li>
          ))}
        </ul>
      </>)}
    </div>
  )
}
