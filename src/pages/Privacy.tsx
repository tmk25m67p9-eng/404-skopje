import { Trail } from '../components/ui'
import { useT } from '../i18n'
import { MULTI, TOWN } from '../town'

export function Privacy() {
  const t = useT()
  return (
    <div className="k-container page">
      <Trail trail={[{ href: '#/za-proektot', label: { mk: 'За проектот', en: 'About the project' } }, { label: { mk: 'Приватност и услови', en: 'Privacy and terms' } }]} />
      <h1>{t({ mk: 'Приватност и услови', en: 'Privacy and terms' })}</h1>
      <div className="prose">
        <h2>{t({ mk: 'Какви податоци собираме', en: 'What data we collect' })}</h2>
        <p>{t({ mk: 'Овој сајт не користи колачиња, не ги мери посетите и нема реклами. Во вашиот прелистувач се чуваат само избраниот јазик и она што сте го пробале во алатките.', en: 'This site uses no cookies, visitor analytics or advertising. Your browser keeps only your language choice and what you try in the tools.' })}</p>
        <p>{t({ mk: 'Фонтот Inter се вчитува од истиот сервер, а не од друга фирма, па никоја друга фирма не ја гледа вашата адреса. Проектот не води евиденција за посетителите; серверот на кој е сајтот може да води своја.', en: 'The Inter typeface is served from the same server, not from a third party, so no other company sees your address. This project keeps no visitor logs; the server that hosts the page may keep its own.' })}</p>
        <h2>{t({ mk: 'Прототипите на алатки', en: 'The prototype tools' })}</h2>
        <p>{t({ mk: 'Она што ќе го пробате во алатките (пријава на проблем со фотографија, гласање, пробно барање) се чува само во вашиот прелистувач; ништо не се испраќа. Картата во „Пријавете проблем“ ги презема сликите од OpenStreetMap: кога ќе ја отворите, и тој сервер ја гледа вашата адреса.', en: 'The tools keep what you try (a problem report with a photo, a vote, a trial request) in your browser only; nothing is sent. The map in “Report a problem” gets its pictures from OpenStreetMap: when you open it, that server sees your address too.' })}</p>
        <h2>{t({ mk: 'Седниците на Советот', en: 'Council sessions' })}</h2>
        {/* this page is one for the whole site: with several places it must not say that a transcript is published somewhere */}
        <p>{t(MULTI || !TOWN.checkedTranscript ? { mk: 'Транскриптот од седница, кога е објавен, е машински текст направен од јавно објавена снимка. Имињата на приватни лица и личните податоци се отстранети; имињата на функционерите и на вработените во јавните служби остануваат.', en: 'A session transcript, where one is published, is machine-made text of a publicly posted recording. Private people’s names and personal details are removed; the names of officials and public employees stay.' } : { mk: 'Објавен е еден транскрипт, како пример: машински текст од јавно објавена снимка. Имињата на приватни лица и личните податоци се отстранети; имињата на функционерите и на вработените во јавните служби остануваат.', en: 'One transcript is published, as an example: machine-made text of a publicly posted recording. Private people’s names and personal details are removed; the names of officials and public employees stay.' })}</p>
        <h2>{t({ mk: 'Писма до општината', en: 'Letters to the municipality' })}</h2>
        <p>{t({ mk: 'Страницата „Пратете барање“ само составува писмо во вашиот прелистувач. Ништо не се испраќа и не се чува. Името и адресата ги ставате само во писмото што самите го испраќате.', en: 'The “Send a request” page only composes a letter in your browser. Nothing is sent and nothing is stored. Put your name and address only in the letter you send yourself.' })}</p>
        <h2>{t({ mk: 'Услови', en: 'Terms' })}</h2>
        <p>{t({ mk: 'Објавуваме факти што може да се проверат, со извор и датум. Ова не е правен совет. Ако нешто е погрешно, секој може да го покаже тоа со изворот; погрешен наод се поправа или се отстранува.', en: 'Checkable facts are published with a source and a date. This is not legal advice. If something is wrong, anyone can show it with the source; a wrong finding is corrected or removed.' })}</p>
      </div>
    </div>
  )
}
