import { NlButton } from '../ui/nl'
import { useT } from '../i18n'
import { hasPlace, MULTI } from '../town'
import { byBody } from '../town/words'

/** Unknown address. The site is named after this page, so it gets a proper one. */
export function NotFound() {
  const t = useT()
  return (
    <div className="k-container page">
      <p className="eyebrow">404</p>
      <h1>{t({ mk: 'Оваа страница не е пронајдена', en: 'This page was not found' })}</h1>
      {/* with nothing checked here, the sentence must not say that anything was counted */}
      <p>{t(!hasPlace() || MULTI ? MULTI && hasPlace() ? byBody({ mk: 'Оваа страница може да не постои за оваа општина. Најчесто причината е стар или погрешно напишан линк.', en: 'This page may not exist for this municipality. Usually the link is old or mistyped.' }, { mk: 'Оваа страница може да не постои за Градот. Најчесто причината е стар или погрешно напишан линк.', en: 'This page may not exist for the City. Usually the link is old or mistyped.' }) : { mk: 'Најчесто причината е стар или погрешно напишан линк.', en: 'Usually the link is old or mistyped.' } : byBody(
        { mk: 'Знаеме колку нервира. Токму вакви страници броиме на сајтот на општината: копче што не води никаде. Најчесто причината е стар или погрешно напишан линк.', en: 'We know the feeling. These are exactly the pages we count on the municipality’s site: a button that leads nowhere. Usually the link is old or mistyped.' },
        { mk: 'Знаеме како е. Токму такви страници ги броиме на сајтот на градот: копче што води никаде. Најчесто линкот е стар или напишан погрешно.', en: 'We know the feeling. These are exactly the pages we count on the City’s site: a button that leads nowhere. Usually the link is old or mistyped.' },
      ))}</p>
      {hasPlace() && <>
        <p>{t({ mk: 'Од каде можете да продолжите:', en: 'Where you can go from here:' })}</p>
        <ul className="linklist">
          <li><a href="#/naodi">{t({ mk: 'Сите наоди, со пребарување', en: 'All findings, with search' })}</a></li>
          <li><a href="#/naodi#po-institucija">{t({ mk: 'Институции: кој е одговорен', en: 'Institutions: who is responsible' })}</a></li>
        </ul>
      </>}
      <p><NlButton variant="ghost" href="#/">← {t({ mk: 'На почетна', en: 'Home' })}</NlButton></p>
    </div>
  )
}
