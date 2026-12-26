import { useT, type T } from '../../i18n'
import { AREA } from '../../town'
import { NlIcon } from '../../ui/nl'
import { scrollToId } from '../Hero'

/** What people come to a municipality's site for. Each with its mark. */
const SHOULD: [string, T][] = [
  ['coins-hand', { mk: 'да видите каде одат парите', en: 'see where the money goes' }],
  ['chat-left-text', { mk: 'да дознаете што одлучил Советот', en: 'learn what the council decided' }],
  ['file-text', { mk: 'да најдете образец', en: 'find a form' }],
  ['wrench', { mk: 'да пријавите проблем', en: 'report a problem' }],
]

/**
 * The opening of the home page of a list of places: a question to the reader and what the site is, then what should be possible on every
 * municipality's site. It says what the site is before any finding is shown, because first-time visitors did not understand it otherwise.
 */
export function Opening({ docTitle }: { /** the browser's and search engines' title, which says what the site is */ docTitle: string }) {
  const t = useT()
  return (
    <>
      <section className="ah-top" aria-labelledby="top-h">
        <div className="k-container">
          <h1 id="top-h" data-doc-title={docTitle}>{t({ mk: 'Го наоѓате ли она што ви треба на сајтот на вашата општина?', en: 'Can you find what you need on your municipality’s website?' })}</h1>
          <p className="ah-top__lead">{t({ mk: `Ова е независна и неофицијална проверка на ${AREA.scope.mk}. Покажуваме што не работи и како може подобро. Направена така што секој град може да ја копира.`, en: `This is an independent, unofficial check of ${AREA.scope.en}. It shows what does not work and how it could be better. Made so that any city can copy it.` })}</p>
          <p className="ah-top__act">
            <button type="button" className="sm-btn sm-btn--green" onClick={() => scrollToId('places-h')}>{t({ mk: 'Проверете за вашата општина', en: 'Check your own municipality' })} <span aria-hidden="true">↓</span></button>
            <a href="#/za-proektot">{t({ mk: 'Повеќе за проектот', en: 'More about the project' })} <span aria-hidden="true">→</span></a>
          </p>
        </div>
      </section>
      <section className="ah-should" aria-labelledby="should-h">
        <div className="k-container">
          <h2 id="should-h">{t({ mk: 'На сајтот на општината треба да можете:', en: 'On a municipality’s website you should be able to:' })}</h2>
          <ul>{SHOULD.map(([icon, text]) => <li key={icon}><NlIcon name={icon} size="lg" /><span>{t(text)}</span></li>)}</ul>
          <p className="ah-should__checked">{t({ mk: 'Проверивме дали можете.', en: 'We checked whether you can.' })}</p>
        </div>
      </section>
    </>
  )
}
