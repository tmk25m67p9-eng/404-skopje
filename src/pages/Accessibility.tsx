import { CorrectionsLink } from '../components/Corrections'
import { TOWN } from '../town'
import { useT } from '../i18n'
import { PageHead } from '../components/ui'

const TESTED = '22.12.2026'

export function Accessibility() {
  const t = useT()
  return (
    <>
      <div className="k-container page prose-page">
      <PageHead
        trail={[{ href: '#/za-proektot', label: { mk: 'За проектот', en: 'About the project' } }, { label: { mk: 'Пристапност', en: 'Accessibility' } }]}
        eyebrow={{ mk: 'Пристапност', en: 'Accessibility' }}
        title={{ mk: 'Изјава за пристапност', en: 'Accessibility statement' }}
        lead={{ mk: 'Овде критикуваме страници што не се пристапни за сите, па затоа прво ја проверивме оваа.', en: 'Sites that are not usable by everyone are criticised here. So this one was checked first.' }}
      />
      <div className="stack prose">
        <section className="stack-sm" aria-labelledby="a-goal">
          <h2 id="a-goal">{t({ mk: 'Цел', en: 'Goal' })}</h2>
          <p>{t({ mk: 'Целта е WCAG 2.2, ниво АА. Не тврдиме дека стандардот е целосно исполнет: ова не е независна ревизија.', en: 'The aim is WCAG 2.2 level AA. Compliance is not claimed: this is not an independent audit.' })}</p>
        </section>
        <section className="stack-sm" aria-labelledby="a-tested">
          <h2 id="a-tested">{t({ mk: `Што е проверено (${TESTED})`, en: `What was tested (${TESTED})` })}</h2>
          <ul className="list">
            <li>{t({ mk: 'Автоматски, со axe-core 4.14.1 (отворен код): правилата WCAG 2.0, 2.1 и 2.2 ниво A и AA, плус добри практики.', en: 'Automatically, with axe-core 4.14.1 (open source): WCAG 2.0, 2.1 and 2.2 level A and AA rules, plus best practices.' })}</li>
            <li>{t({ mk: '25.11.2026, на 40 страници и прегледи (сите адреси на сајтот плус по еден пример за наод, тема, институција и документ), на македонски и на англиски на широк екран, а на македонски и на ширина на телефон (375 пиксели).', en: '25 Nov 2026, on 40 pages and views (every address on the site plus one example each of a finding, a topic, an institution and a document), in Macedonian and English at desktop width, and in Macedonian at phone width (375 pixels).' })}</li>
            <li>{t({ mk: '29.11.2026, откако страницата почна да држи повеќе општини: списокот, непроверените општини и страниците за проектот на македонски и англиски, на ширина на телефон и компјутер; страниците на градот со податоци на македонски на ширина на телефон; и неговите алатки. Најдена и поправена е една грешка (лентата со името на општината не беше во ориентир на страницата). Потоа алатката не пријави повреди.', en: '29 Nov 2026, after the site was changed to hold several municipalities: the list, those not yet checked and the pages about the project in Macedonian and English, at phone and computer width; the pages of the town with data in Macedonian at phone width; and its tools. One fault was found and fixed (the band naming the open municipality was not inside a page landmark). The tool then reported no violations.' })}</li>
            <li>{t({ mk: '22.12.2026, повторно, на 153 прегледи: почетната страница и страниците за проектот на македонски и англиски, на телефон и на компјутер; четири страници за секоја општина; сите страници за три од нив; и три од алатките. Алатката не пријави повреди и ниту една страница не се лизга настрана.', en: '22 Dec 2026, again, on 153 views: the home page and the pages about the project in Macedonian and English, on a phone and on a desktop; four pages of every municipality; all pages of three of them; and three of the tools. The tool reported no violations and no page scrolls sideways.' })}</li>
            <li>{t({ mk: 'Рачно: контраст на текст врз градиент, редослед на наслови, јазик на страницата и видлив фокус со тастатура.', en: 'By hand: text contrast on gradients, heading order, page language and visible keyboard focus.' })}</li>
          </ul>
        </section>
        <section className="stack-sm" aria-labelledby="a-limits">
          <h2 id="a-limits">{t({ mk: 'Што не е проверено', en: 'What is not covered' })}</h2>
          <ul className="list">
            <li>{t({ mk: 'Автоматските алатки откриваат само дел од проблемите. Страницата не е тестирана ни со читач на екран ни со лица со попреченост.', en: 'Automatic tools find only part of the problems. It has not been tested with a screen reader, nor with people with disabilities.' })}</li>
            <li>{t({ mk: 'Картата во „Пријавете проблем“ не е проверена со читач на екран. Место може да се означи и со копче, без допирање на картата.', en: 'The map in “Report a problem” has not been checked with a screen reader. A spot can also be marked with a button, without tapping the map.' })}</li>
            <li>{t({ mk: 'Листовите за печатење не се проверени за пристапност.', en: 'The printable sheets have not been checked for accessibility.' })}</li>
          </ul>
        </section>
        <section className="stack-sm" aria-labelledby="a-report">
          <h2 id="a-report">{t({ mk: 'Ако наидете на пречка', en: 'If you meet a barrier' })}</h2>
          {TOWN.corrections
            ? <p>{t({ mk: 'Пишете на ', en: 'Write to ' })}<CorrectionsLink />.</p>
            : <p>{t({ mk: 'Оваа страница нема контакт. Пречка ќе се поправи само ако некој одржува копија на проектот. Ако го копирате проектот, оставете начин за пријавување пречки.', en: 'This site has no contact channel. A barrier is only fixed if someone maintains a copy of the project. If you copy the project, add a way for barriers to be reported to you.' })}</p>}
        </section>
        <p className="small muted">{t({ mk: 'Истиот метод се користи и за страниците на општините, со исти правила за сите. Може да се повтори со „npm run a11y“.', en: 'The same method is used on the municipality’s sites, with the same rules for everyone. To repeat it: “npm run a11y”.' })}</p>
      </div></div>
    </>
  )
}
