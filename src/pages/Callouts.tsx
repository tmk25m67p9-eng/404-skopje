import { CALLOUTS, type Row } from '../callouts'
import { PageHead } from '../components/ui'
import { Fold } from '../components/Fold'
import { TopicPill, ProblemPill } from '../components/Labels'
import { askHref } from '../components/AskCta'
import { NlButton } from '../ui/nl'
import { longDate, useLang, useT } from '../i18n'
import type { ProblemId, TopicId } from '../taxonomy'
import { byBody } from '../town/words'

const PAGE_TOPIC: Record<string, TopicId> = { 'Буџет': 'money', 'Службен гласник': 'decisions', 'Урбанистички планови': 'environment', 'Животна средина': 'environment', 'Информации од јавен карактер': 'rights', 'Локален младински совет': 'schools', 'Документи': 'rights', 'Отворени податоци': 'rights' }
const topicOf = (page: string): TopicId => PAGE_TOPIC[page] ?? 'rights'
const pageName = (p: string) => (p === 'post' ? '' : p)

function docQuestion(t: ReturnType<typeof useT>, r: Row, kind: ProblemId) {
  const name = r.title || decodeURIComponent(r.url.split('/').pop() || r.url)
  const where = r.page === 'post' ? '' : t({ mk: ` наведен на вашата страница „${r.page}“`, en: ` listed on your page "${r.page}"` })
  return kind === 'cant-open'
    ? t({ mk: `Документот „${name}“ (${r.url})${where} не се отвора (грешка 404). Ве молам да ми го доставите и да го поправите линкот на страницата.`, en: `The document "${name}" (${r.url})${where} does not open (error 404). Please send it to me and fix the link on the page.` })
    : t({ mk: `Документот „${name}“ (${r.url})${where} нема текст што може да се чита, пребарува или копира. Ве молам да ми го доставите во читлив облик (Word, Excel или PDF со текст) и да го замените на страницата.`, en: `The document "${name}" (${r.url})${where} has no text that can be read, searched or copied. Please send it to me in a readable form (Word, Excel or a PDF with text) and replace it on the page.` })
}

function Group({ rows, extra, contact }: { rows: Row[]; extra: ProblemId; contact: string }) {
  const t = useT()
  const by = new Map<string, Row[]>()
  rows.forEach((r) => by.set(r.page, [...(by.get(r.page) ?? []), r]))
  return (
    <div className="cgroups">
      {[...by.entries()].sort((a, b) => b[1].length - a[1].length).map(([page, rs]) => (
        <details key={page} className="cgroup">
          <summary><strong>{page === 'post' ? t({ mk: 'Во вести на сајтот', en: 'In news posts' }) : pageName(page)}</strong> <span className="source">· {rs.length}</span></summary>
          <ul className="tagchips"><li><TopicPill id={topicOf(page)} /></li><li><ProblemPill id={extra} /></li></ul>
          <ul className="clist">
            {rs.map((r, i) => (
              <li key={i}>
                <span className="clist__title">{r.title || decodeURIComponent(r.url.split('/').pop() || r.url)}</span>
                {r.reason && <span className="source"> · {r.reason === 'no-text' ? t({ mk: 'страниците се слики', en: 'pages are pictures' }) : t({ mk: 'текст со погрешни букви', en: 'text with the wrong letters' })}{r.pages ? ` · ${r.pages} ${t({ mk: 'стр.', en: 'pp.' })}` : ''}{r.mb ? ` · ${r.mb} MB` : ''}</span>}
                <br /><a href={r.url}>{t(byBody({ mk: 'Линк на општината', en: 'Municipality’s link' }, { mk: 'Линк на градот', en: 'The City’s link' }))}</a>{r.pageUrl && <> · <a className="intext" href={r.pageUrl}>{t({ mk: 'Каде е наведена', en: 'Where it is listed' })}</a></>}
                <span className="docact">
                  <NlButton size="sm" variant="primary" href={askHref(docQuestion(t, r, extra), '#/dokumenti/linkovi')} ariaLabel={`${t({ mk: 'Побарајте читлива копија', en: 'Ask for a readable copy' })}: ${r.title || r.url.split('/').pop()}`}>{t({ mk: 'Побарајте читлива копија', en: 'Ask for a readable copy' })}</NlButton>
                  <NlButton size="sm" variant="outline" href={contact} target="_blank" ariaLabel={`${t(byBody({ mk: 'Контакт на општината', en: 'Contact the municipality' }, { mk: 'Контакт на градот', en: 'Contact the City' }))}: ${r.title || r.url.split('/').pop()}`}>{t(byBody({ mk: 'Контакт на општината', en: 'Contact the municipality' }, { mk: 'Контакт на градот', en: 'Contact the City' }))}</NlButton>
                </span>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  )
}

export function Callouts() {
  const t = useT()
  const { lang } = useLang()
  const D = CALLOUTS
  if (!D) return <div className="k-container page"><PageHead trail={[{ href: '#/dokumenti', label: { mk: 'Документи', en: 'Documents' } }, { label: { mk: 'Мртви линкови и нечитливи PDF', en: 'Dead links and unreadable PDFs' } }]} title={{ mk: 'Сè уште нема список на документи.', en: 'There is no list of documents yet.' }} /></div>
const imageOnly = D.unreadable.filter((r) => r.reason === 'no-text').length, garbled = D.unreadable.filter((r) => r.reason === 'garbled').length
  const one = (n: number) => n % 10 === 1 && n % 100 !== 11 // Macedonian takes the singular after 1, 21, 31…
  return (
    <div className="k-container page elder">
      <PageHead
        trail={[{ href: '#/dokumenti', label: { mk: 'Документи', en: 'Documents' } }, { label: { mk: 'Мртви линкови и нечитливи PDF', en: 'Dead links and unreadable PDFs' } }]}
        title={{ mk: 'Мртви линкови и нечитливи PDF', en: 'Dead links and unreadable PDFs' }}
        lead={byBody({ mk: 'Ако некој документ мора да биде јавен, тој мора да се отвора и да може да се чита. Овде се само документите што општината сама ги објавила или ги спомнала, а не го исполнуваат тоа.', en: 'If a document must be public, it must open and it must be readable. These are only ones the municipality itself published or linked, and which fail.' }, { mk: 'Ако документ мора да биде јавен, мора да се отвора и да може да се чита. Овде се само оние што градот сам ги објавил или ги спомнал, па не успеваат.', en: 'If a document must be public, it must open and it must be readable. These are only ones the City itself published or linked, and which fail.' })}
      />
      <p className="summaryline">{t({ mk: `${one(D.broken.length) ? `${D.broken.length} линк не се отвора` : `${D.broken.length} линка не се отвораат`}, ${one(D.unreadable.length) ? `${D.unreadable.length} PDF-документ не може да се чита` : `${D.unreadable.length} PDF-документи не може да се читаат`}${D.unreadableOf ? ` (од ${D.unreadableOf} прочитани)` : ''}.`, en: `${D.broken.length} ${D.broken.length === 1 ? 'link does' : 'links do'} not open, ${D.unreadable.length} ${D.unreadable.length === 1 ? 'PDF' : 'PDFs'} cannot be read${D.unreadableOf ? ` (of ${D.unreadableOf} that were read)` : ''}.` })}</p>
      <p className="source">{t(D.opened.linked === undefined
        ? { mk: `Проверено ${longDate(D.checked, lang)}. Ова опишува што се гледа, а не зошто е така.`, en: `Checked ${longDate(D.checked, lang)}. This describes what can be seen, not why it is so.` }
        : { mk: `Проверено ${longDate(D.checked, lang)}. Од ${D.opened.linked} датотеки наведени на сајтот, ${D.opened.opened} се отворија; ${D.opened.timedOut} се отвораа предолго или се преголеми, а кај ${D.opened.refused} пристапот беше одбиен, па не се вклучени. ${D.notOpened ? ` Уште ${D.notOpened} датотеки не се отворени.` : ''} Ова опишува што се гледа, а не зошто е така.`, en: `Checked ${longDate(D.checked, lang)}. Of ${D.opened.linked} files linked on the site, ${D.opened.opened} opened; ${D.opened.timedOut} timed out or were too large and ${D.opened.refused} were refused, so they are not counted.${D.notOpened ? ` ${D.notOpened} more files were not opened.` : ''} This describes what can be seen, not why.` })}</p>


      <Fold id="404" title={t({ mk: 'Линкови што не се отвораат (404)', en: 'Links that do not open (404)' })} count={D.broken.length}>
      <p>{t({ mk: 'Изберете страница за да ги видите датотеките.', en: 'Choose a page to see its files.' })}</p>
      <Group rows={D.broken} extra="cant-open" contact={D.contactUrl} />

      </Fold>

      <Fold id="unreadable" title={t({ mk: 'Документи што не може да се читаат', en: 'Documents that cannot be read' })} count={D.unreadable.length}>
      <p>{t({ mk: 'Напишани се на компјутер, отпечатени, потоа скенирани и објавени како слики. Значи, текст постоел, но објавена е фотографија од него. Кај некои има текст, но со погрешни букви. Ни едните ни другите не може да се пребаруваат или копираат, а читач на екран не може да ги прочита. Решението е едноставно: да се објави оригиналната датотека.', en: 'They were written on a computer, printed out, then scanned back in as pictures. The original text existed, but a photograph of it was published. Some do have text, but with the wrong letters. Neither can be searched, copied or read by a screen reader. The fix is simple: publish the original file.' })}</p>
      <p>{t({ mk: `Од ${D.unreadable.length}: ${imageOnly} се само слики, ${garbled} имаат текст со погрешни букви.`, en: `Of ${D.unreadable.length}: ${imageOnly} are only pictures, ${garbled} have text with the wrong letters.` })}</p>
      <p>{t({ mk: 'Проверете сами: отворете кој било од нив и обидете се да означите еден збор или да го пребарате со Ctrl+F. Тоа е особено важно кај буџетот и парите.', en: 'Check for yourself: open any of them and try to select a word, or search it with Ctrl+F. For budgets and money this matters most.' })}</p>
      <Group rows={D.unreadable} extra="cant-read" contact={D.contactUrl} />
      </Fold>
      <p className="source">{t({ mk: 'Стандардот е: според ова мерило (T2), документ што граѓанинот не може да го пребара за неколку секунди не се смета за објавен.', en: 'The standard: a document a citizen cannot search in seconds does not count as published by this yardstick (T2).' })} <a href="#/dokumenti/citlivost">{t({ mk: 'Мерило за читливост', en: 'The legibility scorecard' })}</a></p>
    </div>
  )
}
