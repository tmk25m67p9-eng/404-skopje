import { longDate, useLang, useT } from '../i18n'
import { PLACES } from '../town'

/** How the kit reads websites, and every town for which a rule was set aside. */
export function ReadingSection() {
  const t = useT()
  const { lang } = useLang()
  const captions = PLACES.filter((p) => p.reading?.captionsDespiteRobots), certificate = PLACES.filter((p) => p.reading?.certificateNotChecked)
  return (
    <section className="stack" aria-labelledby="citanje">
      <h2 id="citanje">{t({ mk: 'Како алатките ги читаат сајтовите', en: 'How the tools read the websites' })}</h2>
      <p>{t({
        mk: 'Алатките отвораат само јавни страници, една по една, со пауза од најмалку една секунда. Се претставуваат како „404-kit“. Пред да отворат страница ја читаат датотеката robots.txt, во која сајтот кажува што не сака да се чита автоматски. Ако таа не дозволува, или ако серверот не ја дава, не читаат ништо.',
        en: 'The tools open public pages only, one at a time, with a pause of at least one second. They call themselves “404-kit”. Before opening a page they read robots.txt, the file in which a site says what it does not want read automatically. If it does not allow it, or if the server fails to give it, they read nothing.',
      })}</p>
      <p>{t({ mk: 'До 23 декември 2026 алатките што мерат колку лесно се користи еден сајт (клика до одговорот, пребарување) продолжуваа и кога таа датотека не можеше да се прочита.', en: 'Until 23 December 2026 the tools that measure how easy a site is to use (clicks to an answer, search) went on when that file could not be read.' })}</p>
      {(captions.length > 0 || certificate.length > 0) && <>
        <p>{t({ mk: 'Исклучоци:', en: 'Exceptions:' })}</p>
        <ul>
          {captions.map((p) => <li key={p.slug}>{t({
            mk: `${p.name.mk}: автоматските титлови на јавните снимки од седниците се преземени од YouTube, иако неговата robots.txt не го дозволува тоа (одлучено на ${longDate(p.reading!.decided, lang)}).`,
            en: `${p.name.en}: the automatic captions of the public council recordings were taken from YouTube, although its robots.txt does not allow it (decided on ${longDate(p.reading!.decided, lang)}).`,
          })}</li>)}
          {certificate.map((p) => <li key={p.slug}>{t({
            mk: `${p.name.mk}: страниците на ${p.reading!.certificateNotChecked![0]} се читаат без проверка на безбедносниот сертификат, бидејќи сајтот го испраќа нецелосен (одлучено на ${longDate(p.reading!.decided, lang)}).`,
            en: `${p.name.en}: the pages of ${p.reading!.certificateNotChecked![0]} are read without checking the security certificate, because the site sends it incomplete (decided on ${longDate(p.reading!.decided, lang)}).`,
          })}</li>)}
        </ul>
      </>}
    </section>
  )
}
