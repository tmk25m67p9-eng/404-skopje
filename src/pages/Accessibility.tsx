import { CorrectionsLink } from '../components/Corrections'
import { TOWN } from '../town'
import { useT } from '../i18n'
import { PageHead } from '../components/ui'

/** The day `npm run a11y` last ran over the site and found nothing. */
const TESTED = { mk: '29.12.2026', en: '29 December 2026' }
const CHECKLIST = 'https://www.w3.org/WAI/WCAG22/quickref/'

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
          <h2 id="a-tested">{t({ mk: 'Што е проверено', en: 'What was tested' })}</h2>
          <p>{t({ mk: 'Се проверува според барањата на WCAG 2.2, нивоа А и АА. Сите се наведени во ', en: 'The site is checked against the requirements of WCAG 2.2, levels A and AA. All of them are listed in ' })}<a className="intext" href={CHECKLIST} target="_blank" rel="noreferrer">{t({ mk: 'листата за проверка на W3C', en: 'the W3C checklist' })}</a>{t({ mk: ' (на англиски).', en: '.' })}</p>
          <ul className="list">
            <li>{t({ mk: `Автоматски, со алатката axe-core (отворен код): страниците за проектот, главните страници на секоја општина и дел од алатките, на ширина на телефон и на компјутер. Последен пат на ${TESTED.mk}: алатката не најде проблеми.`, en: `Automatically, with the open-source tool axe-core: the pages about the project, the main pages of every municipality and some of the tools, at phone and desktop width. Last run on ${TESTED.en}: the tool found no problems.` })}</li>
            <li>{t({ mk: 'Рачно: контраст на текст врз градиент, редослед на наслови, јазик на страницата и видлив фокус со тастатура.', en: 'By hand: text contrast on gradients, heading order, page language and visible keyboard focus.' })}</li>
          </ul>
        </section>
        <section className="stack-sm" aria-labelledby="a-limits">
          <h2 id="a-limits">{t({ mk: 'Што не е проверено', en: 'What is not covered' })}</h2>
          <ul className="list">
            <li>{t({ mk: 'Барањата од листата не се проверени рачно едно по едно.', en: 'The requirements in the checklist have not been gone through by hand one by one.' })}</li>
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
