import { CodeAddress } from '../code'
import { CHOOSE } from '../smart/nav'
import { Notice } from '../components/Notice'
import { NlIcon } from '../ui/nl'
import { CopyBlock, Disclosure } from '../smart/tool'
import { NextLinks } from '../smart/NextLinks'
import { PageHead } from '../components/ui'
import { useT, type T } from '../i18n'
import { AREAS } from '../yardstick'
import { AREA, MULTI, TOWN } from '../town'

const STEPS: { h: T; p: T }[] = [
  { h: { mk: '1. Одлучете што очекува еден граѓанин', en: '1. Decide what a citizen should expect' }, p: { mk: 'Не мерете според она што е вообичаено кај вас, туку според она што би го очекувал граѓанин во земја со добар закон за дигитална управа (ЕУ). Мерилото се четиринаесетте подрачја подолу.', en: 'Do not measure against what is usual where you live, but against what a citizen of a country with strong digital-government law would expect (the EU). The fourteen areas below are the yardstick.' } },
  { h: { mk: '2. Пробајте како обичен жител', en: '2. Try it as an ordinary resident' }, p: { mk: 'Отворете го сајтот на вашата општина и обидете се да завршите нешто: да најдете формулар, да пријавите проблем, да прочитате што одлучил Советот. Запишете што не успеало, на која страница и кога.', en: 'Open your municipality’s sites and try to finish something: find a form, report a problem, read what the council decided. Write down what failed, with the page and the date.' } },
  { h: { mk: '3. Извршете ја алатката за проверка', en: '3. Run the audit tool' }, p: { mk: 'Комплетот има алатка што чита само јавни страници и пронаоѓа пробен текст, празни страници, слики без опис и приватни е-пошти. Се стартува со една команда за вашата општина.', en: 'The kit has a tool that reads only public pages and finds sample text, empty pages, images with no description and private email addresses. It runs with one command for your municipality.' } },
  { h: { mk: '4. Следете ги парите', en: '4. Read the money' }, p: { mk: 'Државниот систем за јавни набавки (e-nabavki.gov.mk) е јавен и може да се пребарува по институција и предмет. Побарајте ги договорите на вашата општина, особено оние за сајтовите. Ако нема договор, не извлекувајте заклучок, туку прашајте преку барање за слободен пристап.', en: 'The national public-procurement system (e-nabavki.gov.mk) is public and searchable by institution and subject. Look up your municipality’s contracts, especially for its websites. If there is no contract, that is a question for a freedom-of-information request, not a conclusion.' } },
  { h: { mk: '5. Прашајте јавно', en: '5. Ask in public' }, p: { mk: 'Страницата „Пратете барање“ составува писмо за барање за слободен пристап до информации. Пред да ги цитирате законот и роковите, проверете ги.', en: 'The “Send a request” page writes a freedom-of-information letter. Check the deadlines and the law before you quote them.' } },
  { h: { mk: '6. Пишувајте фер', en: '6. Write fairly' }, p: { mk: 'Опишувајте го она што се гледа и наведете јавен извор и датум. Не претпоставувајте намера, не користете зборови како „нелегално“ или „корумпирано“, не објавувајте имиња на приватни лица, не менувајте снимки на екран и чувајте ја архивата. Правилата се на страницата „Како е проверено“.', en: 'Describe what can be seen, with one public source and a date. Do not assume intent, do not use words like “illegal” or “corrupt”, do not publish private individuals’ names, never alter a screenshot, and keep the archive. The rules are on the “How it was checked” page.' } },
  { h: { mk: '7. Објавете', en: '7. Publish' }, p: { mk: 'Комплетот прави статичен сајт што може да се постави каде било. Одлучете дали сакате да останете анонимни и што е потребно за тоа.', en: 'The kit builds a static site that can be hosted anywhere. Decide whether to stay anonymous and what that takes.' } },
  { h: { mk: '8. Оставете го да стои само', en: '8. Let go' }, p: { mk: 'Сајтот сам покажува кога последен пат е проверен и по 180 дена предупредува дека не се одржува. Не ветувајте дека ќе го обновувате. Ако ништо не се случи, и тоа е во ред.', en: 'The site shows when it was last checked and, after 180 days, warns that it is not maintained. Do not promise updates. If nothing happens, that is acceptable.' } },
]

export function InYourTown() {
  const t = useT()
  return (
    <div className="k-container page prose-page">
      <PageHead
        trail={[{ href: '#/za-proektot', label: { mk: 'За проектот', en: 'About the project' } }, { label: { mk: 'Направете го во вашиот град', en: 'Do it in your town' } }]}
        eyebrow={{ mk: 'За другите општини', en: 'For other municipalities' }}
        title={{ mk: 'Направете го ова во вашиот град', en: 'Do this in your town' }}
        lead={{ mk: 'Ова е пример, а не организација. Преземете го, сменете го и направете свој. Не треба никого да прашувате, и никој не очекува да му се јавите.', en: 'This is an example, not an organisation. Take it, change it and make it your own. You do not need to ask anyone, and nobody expects a reply.' }}
      />
      <section className="stack" aria-labelledby="needs">
        <h2 id="needs">{t({ mk: 'Што е потребно', en: 'What it takes' })}</h2>
        <ul className="sm-needs">
          <li><NlIcon name="laptop" size="lg" /><p>{t({ mk: 'Неколку вечери, лаптоп и бесплатни алатки. Без пари и без дозвола.', en: 'A few evenings, a laptop and free tools. No money and no permission.' })}</p></li>
          <li><NlIcon name="search" size="lg" /><p>{t({ mk: 'Да умеете да читате јавни страници и документи. За комплетот помага основно познавање на компјутери, но не мора да знаете да програмирате.', en: 'The ability to read a public page and document. Basic computer skills help with the kit, but you do not need to be a programmer.' })}</p></li>
          <li><NlIcon name="shield-check" size="lg" /><p>{t({ mk: 'Одлука дали ќе останете анонимни. Анонимноста ја намалува изложеноста, но не ја отстранува целосно.', en: 'A decision on whether to stay anonymous. Anonymity reduces exposure but does not remove it.' })}</p></li>
        </ul>
      </section>
      {MULTI
        ? <p>{t({ mk: 'Сакате да видите за кого веќе има објавени наоди? ', en: 'Want to see which findings are already published? ' })}<a href={CHOOSE} data-area>{t(AREA.choose)} →</a></p>
        : <p>{t({ mk: `Сакате да видите што е веќе направено за ${TOWN.name.mk}? `, en: `Want to see what has already been made for ${TOWN.name.en}? ` })}<a href="#/kako-moze">{t({ mk: 'Како може подобро →', en: 'How it could be →' })}</a></p>}
      <NextLinks links={[
        { href: '#/za-proektot/vo-vashiot-grad/prirachnik', label: { mk: 'Прочитајте го прирачникот', en: 'Read the playbook' }, text: { mk: 'Осум поглавја, чекор по чекор.', en: 'Eight chapters, step by step.' } },
        { href: '#/za-proektot/vo-vashiot-grad/komplet', label: { mk: 'Комплетот', en: 'The kit' }, text: { mk: 'Командите и што каде е.', en: 'The commands and what is where.' } },
        { href: '#/za-proektot/vo-vashiot-grad/obrasci', label: { mk: 'Обрасци', en: 'Templates' }, text: { mk: 'Текстови за копирање.', en: 'Texts to copy.' } },
      ]} />
      <section className="stack" aria-labelledby="steps">
        <h2 id="steps">{t({ mk: 'Осум чекори', en: 'Eight steps' })}</h2>
        <div className="sm-discs">
          {STEPS.map((x, i) => <Disclosure key={i} title={t(x.h)} open={i === 0}><p>{t(x.p)}</p></Disclosure>)}
        </div>
      </section>
      <section className="stack" aria-labelledby="kit">
        <h2 id="kit">{t({ mk: 'Комплетот', en: 'The kit' })}</h2>
        <p>{t({ mk: 'Сè што важи само за една општина стои во една датотека и во податоците. Остатокот е заеднички. Нацрт за нова општина се прави со една команда:', en: 'Everything specific to one municipality lives in one file and in data. The rest is shared. One command makes a draft of a new municipality:' })}</p>
        <CopyBlock code label="Terminal" text={'npm run new-town strumica -- https://strumica.gov.mk --mk="Струмица" --en="Strumica"'} />
        <p>{t({ mk: 'Командата ја чита јавната страница на општината и запишува нацрт. Стои „Уште нема објавени наоди“ додека човек не ги напише и не ги провери. Потоа се стартува сама со „npm run dev:town strumica“, или се додава во списокот „site.json“ заедно со други градови.', en: 'The command reads the municipality’s public site and writes a draft. The town says “No findings published yet” until a person has written and checked them. Then it runs on its own with “npm run dev:town strumica”, or is added to the list in site.json beside other towns.' })}</p>
        {AREA.code ? <CodeAddress /> : <Notice kind="care"><CodeAddress /></Notice>}
      </section>
      <section className="stack" aria-labelledby="areas">
        <h2 id="areas">{t({ mk: 'Мерилото: четиринаесет подрачја', en: 'The yardstick: fourteen areas' })}</h2>
        <p>{t({ mk: 'Што треба да може да очекува еден граѓанин од сајтовите на општината.', en: 'What a citizen should be able to expect from a municipality’s websites.' })}</p>
        <div className="sm-discs">
          {AREAS.map((a) => <Disclosure key={a.k} title={<>{a.k}. {t(a.t)}</>}><p>{t(a.q)}</p></Disclosure>)}
        </div>
      </section>
    </div>
  )
}
