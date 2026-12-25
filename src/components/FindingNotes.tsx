import { useLang, useT, longDate } from '../i18n'
import { Box } from './Box'
import { TOWN } from '../town'
import { CHANGE_STATUS } from '../pages/Changes'

/** What the finding does not mean, the shortest fix and one line of context: only those that have a text. */
export function FindingNotes({ n }: { n: number }) {
  const t = useT()
  const limits = TOWN.limits?.[n], fix = TOWN.fixes?.[n], context = TOWN.context?.[n]
  if (!limits && !fix && !context) return null
  return (
    <>
      {limits && <Box icon="info-circle" title={t({ mk: 'Што не значи ова', en: 'What this does not mean' })}><p>{t(limits)}</p></Box>}
      {fix && <Box icon="check-circle" title={t({ mk: 'Како најлесно да се поправи', en: 'The shortest fix' })}><p>{t(fix)}</p></Box>}
      {context && (
        <Box icon="file-text" title={t({ mk: 'Контекст', en: 'Context' })}>
          <p>{t(context.text)} {typeof context.source === 'number'
            ? <a href={`#/naodi?id=${context.source}`}>{t({ mk: `Извор: наод ${context.source}`, en: `Source: finding ${context.source}` })}</a>
            : <a href={context.source} {...(context.source.startsWith('#') ? {} : { target: '_blank', rel: 'noreferrer' })}>{t({ mk: 'Извор', en: 'Source' })} ↗</a>}</p>
        </Box>
      )}
    </>
  )
}

/** The finding's own entries in „Што се промени“, or that there are none. */
export function FindingHistory({ n }: { n: number }) {
  const t = useT()
  const { lang } = useLang()
  const c = TOWN.changes
  if (!c) return null
  const found = c.findings.filter((x) => x.finding === n).map((x) => ({ date: x.date, text: `${t(CHANGE_STATUS[x.status])}${x.text ? `. ${t(x.text)}` : ''}` }))
  const method = c.method.filter((x) => x.findings?.includes(n)).map((x) => ({ date: x.date, text: t(x.text) }))
  const all = [...found, ...method].sort((a, b) => b.date.localeCompare(a.date))
  return (
    <section aria-labelledby="history-h">
      <h2 id="history-h">{t({ mk: 'Историја на овој наод', en: 'History of this finding' })}</h2>
      {all.length ? <ul className="plain-list">{all.map((x, i) => <li key={i}><strong>{longDate(x.date, lang)}</strong> · {x.text}</li>)}</ul>
        : <p>{c.launched ? t({ mk: `Нема промени од ${longDate(c.launched, 'mk')}.`, en: `No changes since ${longDate(c.launched, 'en')}.` }) : t({ mk: 'Нема промени од објавувањето.', en: 'No changes since publication.' })}</p>}
      <p><a href="#/za-proektot/promeni">{t({ mk: 'Што се промени', en: 'What changed' })} →</a></p>
    </section>
  )
}
