import { CorrectionsLine } from '../components/Corrections'
import { MOSTLY_UNREAD, READ_BY } from '../components/ReadBy'
import { PageHead } from '../components/ui'
import { NlAccordion, NlAccordionItem } from '../ui/nl'
import { useT } from '../i18n'
import { AREA, MULTI, TOWN } from '../town'

export function About() {
  const t = useT()
  type T = { mk: string; en: string }
  // the many-places site speaks for the City and its municipalities; the single-town site keeps its own wording
  const pick = (one: T, many: T) => (MULTI ? many : one)
  const faq = [
    { q: pick({ mk: 'Дали е ова дел од општината или од некоја партија?', en: 'Is this part of the municipality or a party?' }, { mk: 'Дали е ова дел од Градот, од некоја општина или од некоја партија?', en: 'Is this part of the City, a municipality or a party?' }), a: pick({ mk: 'Не. Проектот е независен и неофицијален и не е поврзан ни со општината ни со која било партија.', en: 'No. It is independent and unofficial. It is not connected to the municipality or to any party.' }, { mk: 'Не. Независно е и неофицијално. Не е поврзано со Градот, со општините, ниту со партија.', en: 'No. It is independent and unofficial. It is not connected to the City, to the municipalities or to any party.' }) },
    { q: { mk: 'Дали некого обвинува?', en: 'Does it accuse anyone?' }, a: { mk: 'Не. Само опишува што може да се види на јавните сајтови, со извор и датум. Имиња на приватни лица не објавуваме.', en: 'No. It describes what can be seen on public pages, with a source and a date. The names of private individuals are not published.' } },
    ...(MOSTLY_UNREAD ? [{ q: { mk: 'Дали човек ги прочитал наодите?', en: 'Has a person read the findings?' }, a: READ_BY }] : []),
    { q: { mk: 'Што ако нешто е погрешно?', en: 'What if something is wrong?' }, a: pick({ mk: 'Кај секој наод пишува како сами да го проверите, па секој може да докаже ако е погрешен. Погрешен наод се поправа или се отстранува. Секој, па и општината, може јавно да одговори, каде што сака.', en: 'Every finding shows how to check it yourself, so anyone can show a wrong one wrong. A wrong finding is corrected or removed. Anyone, the municipality included, may publish a reply anywhere public.' }, { mk: 'Секој наод кажува како да го проверите сами, па секој може да покаже дека е погрешен. Погрешен наод се поправа или се отстранува. Секој, па и Градот и општините, може да објави одговор на кое било јавно место.', en: 'Every finding shows how to check it yourself, so anyone can show a wrong one wrong. A wrong finding is corrected or removed. Anyone, the City and the municipalities included, may publish a reply anywhere public.' }) },
    { q: { mk: 'Кој стои зад ова и како да пишам?', en: 'Who is behind this, and how do I get in touch?' }, a: TOWN.corrections
      ? { mk: `Проверката е анонимна и е направена за да може да се копира. За исправки и новини пишете на ${TOWN.corrections}.`, en: `The check is anonymous and made to be copied. For corrections and updates, write to ${TOWN.corrections}.` }
      : { mk: 'Проверката е анонимна и е направена за да може да се копира. Нема контакт. Работата треба да зборува сама за себе.', en: 'The check is anonymous and made to be copied. There is no contact. The work is meant to speak for itself.' } },
  ]
  return (
    <div className="k-container page prose-page">
      <PageHead
        trail={[{ label: { mk: 'За проектот', en: 'About the project' } }]}
        title={{ mk: 'Што е ова и што не е', en: 'What this is, and what it is not' }}
        lead={MULTI
          ? { mk: `Проверка на ${AREA.scope.mk}, направена за да може секој друг град да ја копира.`, en: `A check of ${AREA.scope.en}, made so that any other town can copy it.` }
          : { mk: `Проверка на сајтовите на ${TOWN.fullName.mk}, направена за да може секој друг град да ја копира.`, en: `A check of the websites of the ${TOWN.fullName.en}, made so that any other town can copy it.` }}
      />
      <section className="stack" aria-labelledby="problem">
        <h2 id="problem">{t({ mk: 'Проблемот', en: 'The problem' })}</h2>
        <p>{t(pick({ mk: 'Општината има неколку сајтови и услуги преку интернет. Преку нив треба да може да се најде документ, да се пријави проблем и да се види каде одат парите и што одлучил Советот.', en: 'The municipality runs several websites and online services. Through them you should be able to find a form, report a problem, see where the money goes and what the council decided.' }, { mk: 'Градот и општините имаат сајтови и услуги преку интернет. Преку нив треба да може да се најде образец, да се пријави проблем, да се види каде одат парите и што одлучил Советот.', en: 'The City and the municipalities run websites and online services. Through them you should be able to find a form, report a problem, see where the money goes and what the council decided.' }))}</p>
        <p>{t(pick({ mk: 'Кога тие не работат, никој не забележува. Линк што не води никаде, текст што никој не го прочитал, документ што не може да се отвори: сето тоа поминува незабележано. А најмногу им пречи на постарите, на слепите, на оние што живеат во селата и на сите што немаат време да одат на шалтер.', en: 'When they do not work, nobody says so. A link that goes nowhere, text nobody has read, a document that cannot be opened: all of it stays unnoticed. It matters most to older people, to blind residents, to people in the villages and to anyone with no time to queue at a counter.' }, { mk: 'Кога тие не работат, никој не го забележува тоа. Линк што не води никаде, текст што никој не го прочитал, документ што не може да се отвори: сето тоа останува неприметено. Најмногу им пречи на постарите лица, на слепите и на сите што немаат време да одат на шалтер.', en: 'When they do not work, nobody says so. A link that goes nowhere, text nobody has read, a document that cannot be opened: all of it stays unnoticed. It matters most to older people, to blind residents and to anyone with no time to queue at a counter.' }))}</p>
        <p>{t({ mk: 'При тоа, никое независно тело не проверува и не објавува дали овие сајтови работат. Ова е обид да се промени тоа.', en: 'And no independent body checks and publishes whether these sites work. This is an attempt to change that.' })}</p>
      </section>
      <section className="stack" aria-labelledby="is">
        <h2 id="is">{t({ mk: 'Што е', en: 'What it is' })}</h2>
        <ul className="plain-list">
          <li>{t({ mk: 'Пример: една проверка направена што подетално, со извор и датум за секој факт.', en: 'An example: one check made as deeply as possible, with a source and a date for every fact.' })}</li>
          <li>{t({ mk: 'Комплет: сè што важи само за една општина е во една датотека со податоци, а остатокот е заеднички и отворен.', en: 'A kit: everything specific to one municipality is in one file and data, and the rest is shared and open.' })}</li>
          <li>{t({ mk: 'Мерило: она што граѓанинот би го очекувал од сајтовите на општината во земја со добар закон за дигитална управа.', en: 'A yardstick: what a citizen would expect from a municipality’s websites in a country with strong digital-government law.' })}</li>
          {MULTI && <li>{t({ mk: 'Едно мерило за сите: секоја општина се проверува по истите прашања, па општините може да се споредуваат. Ако за некоја општина уште нема објавени наоди, тоа јасно пишува.', en: 'One yardstick for all: every municipality is checked against the same questions, so municipalities can be compared. Where no findings are published yet, the page says so plainly.' })}</li>}
        </ul>
      </section>
      <section className="stack" aria-labelledby="isnt">
        <h2 id="isnt">{t({ mk: 'Што не е', en: 'What it is not' })}</h2>
        <ul className="plain-list">
          <li>{t({ mk: 'Не е организација, движење, мрежа, членство или кампања.', en: 'Not an organisation, a movement, a network, a membership or a campaign.' })}</li>
          <li>{t({ mk: 'Нема средби, настани ни хакатони, и никого не повикуваме да се придружи.', en: 'No meetings, no events, no hackathons, and no call to join.' })}</li>
          <li>{t(TOWN.weekly ? { mk: 'Без потпис. Наодите ги обновуваме еднаш неделно, но не ветуваме одговор ни поддршка.', en: 'Unsigned. The findings are updated once a week; no replies or support are promised.' } : TOWN.corrections ? { mk: 'Без потпис. Не ветуваме ажурирање, одговор ни поддршка.', en: 'Unsigned. No updates, replies or support are promised.' } : { mk: 'Без контакт и без потпис. Не е ветено ажурирање, одговор или поддршка.', en: 'No contact and unsigned. No promise of updates, replies or support.' })}</li>
          <li>{t(pick({ mk: 'Не е дел од општината и не е политичка партија. Не суди за тоа кој е на власт, туку за тоа како работат сајтовите.', en: 'Not part of the municipality and not a political party. It does not judge who governs, only how the sites work.' }, { mk: `${AREA.notPartOf.mk} Не суди кој владее, туку како функционираат страниците.`, en: `${AREA.notPartOf.en} It does not judge who governs, only how the sites work.` }))}</li>
          <li>{t(pick({ mk: "Ова не е оценка за тоа колку добро се управува општината. Ги опишува само сајтовите и јавните документи; грешките на нив се знак, а не целата слика.", en: "It is not a rating of how well the municipality is run. It describes the websites and public documents; faults on the pages are a sign, not the whole picture." }, { mk: "Не е оценка на тоа колку добро се управуваат Градот и општините. Ги опишува сајтовите и јавните документи; грешките на нив се знак, не целата слика.", en: "It is not a rating of how well the City and the municipalities are run. It describes the websites and public documents; faults on the pages are a sign, not the whole picture." }))}</li>
        </ul>
      </section>
      <section className="stack" aria-labelledby="why">
        <h2 id="why">{t({ mk: 'Зошто е така', en: 'Why it is like this' })}</h2>
        <p>{t({ mk: 'Идејата е едноставна: еден добар пример што секој може да го преземе, да го направи за својот град и да продолжи понатаму, без никој да го води или да му дава одобрение. Што ќе биде понатаму, ќе видиме. А ако не биде ништо, и тоа е во ред.', en: 'The idea is simple: one good example that anyone can take, make for their own town and carry on, with nobody leading or approving. Whatever happens next happens. If nothing happens, that is acceptable.' })}</p>
        <p>{t({ mk: 'Затоа сајтот не бара следбеници, не собира контакти и сам покажува кога последен пат е проверен.', en: 'That is why the site asks for no followers, collects no contact details and shows by itself when it was last checked.' })}</p>
      </section>
      <CorrectionsLine />
      <section className="stack" aria-labelledby="faq">
        <h2 id="faq">{t({ mk: 'Чести прашања', en: 'Common questions' })}</h2>
        <NlAccordion>
          {faq.map((f, i) => (
            <NlAccordionItem key={i} header={t(f.q)}>{t(f.a)}</NlAccordionItem>
          ))}
        </NlAccordion>
      </section>
    </div>
  )
}
