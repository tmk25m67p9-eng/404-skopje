import { Notice } from '../components/Notice'
import { CorrectionsLine } from '../components/Corrections'
import { NlDescription, NlDescriptionList, NlTable, NlTableCell, NlTableHead, NlTableRow } from '../ui/nl'
import { TESTS } from '../legibilityTests'
import { MOSTLY_UNREAD, ReadBySection } from '../components/ReadBy'
import { ReadingSection } from '../components/Reading'
import { PageHead } from '../components/ui'
import { useT } from '../i18n'
import { WEIGHTS } from '../priority'
import { TOPICS, PROBLEMS, EVIDENCE } from '../taxonomy'
import { TOWN } from '../town'
import { YardstickSection } from './Yardstick'
import { ProcurementSection } from './Procurement'

const TOC = [
  { id: 'procitano', label: { mk: 'Кој ги прочитал наодите', en: 'Who has read the findings' }, show: MOSTLY_UNREAD },
  { id: 'citanje', label: { mk: 'Како алатките ги читаат сајтовите', en: 'How the tools read the websites' } },
  { id: 'oznaki', label: { mk: 'Ознаките и што значат', en: 'The labels and what they mean' } },
  { id: 'pravila', label: { mk: 'Правила за пишување и исправки', en: 'Writing rules and corrections' } },
  { id: 'merilo', label: { mk: 'Мерилото', en: 'The yardstick' } },
  { id: 'citlivost', label: { mk: 'Петте теста за читливост', en: 'The five legibility tests' } },
  { id: 'nabavki', label: { mk: 'Јавни набавки и пријавување', en: 'Public procurement and reporting' }, show: !!TOWN.findings },
  { id: 'za-kopiranje', label: { mk: 'За тие што ќе го копираат', en: 'For anyone who copies it' } },
]

const RULES = [
  { mk: 'Опишувајте, а не оценувајте: што има на страницата, што се случува кога ќе кликнете, што има во датотеката.', en: 'Describe, do not characterise: what is on the page, what happens when you click, what the file contains.' },
  { mk: 'Никогаш не наведувајте и не навестувајте намера или мотив.', en: 'Never state or imply intent or motive.' },
  { mk: 'Не користете зборови како „нелегално“, „корумпирано“, „измама“.', en: 'Do not use words like “illegal”, “corrupt” or “fraud”.' },
  { mk: 'Без имиња или лични податоци на приватни лица, дури и кога ги објавува официјален извор. Институции и фирми може да се именуваат кога тоа го прави јавен запис. Единствен исклучок за име на лице е потписот што го бара лиценцата на фотографија.', en: 'No names or personal data of private individuals, even when an official source publishes them. Institutions and companies may be named when a public record names them. The one exception for a person’s name is the credit a photo’s licence requires.' },
  { mk: 'Никого не обвинувајте. Пишувајте за улоги и институции, а не за луѓе.', en: 'Accuse no one. Roles and institutions, not people.' },
  { mk: 'Никогаш не менувајте снимка на екран, цитат или број. Архивирајте ја страницата во моментот на проверката.', en: 'Never alter a screenshot, quote or figure. Archive the page at the time of checking.' },
  { mk: 'Не објавувајте совет што не може да се потврди од јавни извори.', en: 'Do not publish a tip that cannot be verified from public sources.' },
  { mk: 'Датирајте сè: тврдењето за „денес“ е тврдење за денот на проверката.', en: 'Date everything: a claim about “today” is a claim about the day of checking.' },
]

export function Method() {
  const t = useT()
  return (
    <div className="k-container page prose-page">
      <PageHead
        trail={[{ href: '#/za-proektot', label: { mk: 'За проектот', en: 'About the project' } }, { label: { mk: 'Како е проверено', en: 'How it was checked' } }]}
        title={{ mk: 'Како е проверено', en: 'How it was checked' }}
        lead={{ mk: 'Критиката вреди само ако може да се провери. Ова се правилата по кои е напишан овој пример. Секој што ќе го копира може да ги смени.', en: 'Criticism is only worth something if it can be checked. These are the rules this example is written by. Anyone who copies it may change them.' }}
      />
      <nav aria-label={t({ mk: 'На оваа страница', en: 'On this page' })}>
        <ul className="plain-list">
          {TOC.filter((x) => x.show !== false).map((x) => <li key={x.id}><a href={`#/za-proektot/metod#${x.id}`}>{t(x.label)}</a></li>)}
        </ul>
      </nav>
      <ReadBySection />
      <ReadingSection />
      <section className="stack" aria-labelledby="oznaki">
        <h2 id="oznaki">{t({ mk: 'Ознаките и што значат', en: 'The labels and what they mean' })}</h2>
        <p>{t({ mk: 'Читателот гледа само четири ознаки и секоја одговара на едно прашање. Други ознаки нема. Секој наод има и еден јавен извор, еден датум и упатство како секој сам да ја повтори проверката.', en: 'A reader sees four labels only, and each answers one question. There are no others. Every finding also has one public source, one date and a way for anyone to repeat the check.' })}</p>
        <h3>{t({ mk: 'Тема: за кој дел од животот станува збор?', en: 'Topic: what part of life does it touch?' })}</h3>
        <NlDescriptionList>
          {TOPICS.map((x) => (
            <NlDescription key={x.id} term={t(x.label)}>{t(x.means)}</NlDescription>
          ))}
        </NlDescriptionList>
        <p className="source">{t({ mk: 'Правило: секој наод има точно една главна тема, според тоа на што се однесува, а не според тоа на која страница е пронајден.', en: 'Rule: every finding has exactly one primary topic, by what it is about, not by the site it was found on.' })}</p>
        <h3>{t({ mk: 'Институција: кој е одговорен?', en: 'Institution: who is responsible?' })}</h3>
        <p>{t({ mk: 'Една институција по наод. Наод што се однесува на повеќе сајтови припаѓа на групата, а не на секоја институција поединечно.', en: 'One institution per finding. A finding about several sites together belongs to the group, not to each body.' })}</p>
        <h3>{t({ mk: 'Важност: колку е важно?', en: 'Importance: how much does it matter?' })}</h3>
        <NlDescriptionList>
          {([1, 2, 3] as const).map((w) => (
            <NlDescription key={w} term={t(WEIGHTS[w].label)}>{t(WEIGHTS[w].means)}</NlDescription>
          ))}
        </NlDescriptionList>
        <p className="source">{t({ mk: 'Правило: тргнувајќи одозгора, важи првото што одговара на прашањето што губи жителот.', en: 'Rule: the first ground that fits, read from the top, gives the level: what a resident loses.' })}</p>
        <h3>{t({ mk: 'Што не е во ред?', en: 'What is wrong?' })}</h3>
        <NlDescriptionList>
          {PROBLEMS.map((x) => (
            <NlDescription key={x.id} term={t(x.label)}>{t(x.means)}</NlDescription>
          ))}
        </NlDescriptionList>
        <p className="source">{t({ mk: 'Правило: една вредност по наод, првата што важи по овој редослед: не се отвора, не може да се чита, застарено, не е пронајдено, делумно пронајдено, погрешно. „Информативно“ е само за факт што не е грешка на сајтовите.', en: 'Rule: one value per finding, the first that is true in this order: will not open, cannot be read, out of date, not found, partly found, wrong. “For information” is only for a fact that is not a fault in the websites.' })}</p>
        <h3 id="sigurnost">{t({ mk: 'Линија за доказ: колку сме сигурни?', en: 'Evidence line: how sure are we?' })}</h3>
        <NlDescriptionList>
          {(Object.keys(EVIDENCE) as (keyof typeof EVIDENCE)[]).map((k) => (
            <NlDescription key={k} term={t(EVIDENCE[k].label)}>{t(EVIDENCE[k].means)}</NlDescription>
          ))}
        </NlDescriptionList>
        <p className="source">{t({ mk: 'Од регистарот на сигурност: 90 и повеќе, 80 до 89, под 80.', en: 'From the certainty register: 90 and over, 80 to 89, under 80.' })}</p>
        <p className="source">{t({ mk: 'Нова ознака се додава само ако одговара на прашање на кое ниедна постојна не одговара и ако има дефиниција, затворен список на вредности и правило за доделување. Една картичка носи најмногу три ознаки.', en: 'A new label is added only if it answers a question no existing label answers, and has a definition, a closed list of values and a rule for assigning it. A card carries at most three labels.' })}</p>
      </section>
      <section className="stack" aria-labelledby="pravila">
        <h2 id="pravila">{t({ mk: 'Правила за пишување', en: 'Writing rules' })}</h2>
        <ol className="plain-list">{RULES.map((r, i) => <li key={i}>{t(r)}</li>)}</ol>
      </section>
      <section className="stack" aria-labelledby="corr">
        <h2 id="corr">{t(TOWN.corrections ? { mk: 'Како се поправа', en: 'How corrections work' } : { mk: 'Како се поправа без контакт', en: 'How corrections work without a contact' })}</h2>
        {TOWN.weekly && <p>{t({ mk: 'Наодите ги обновуваме еднаш неделно.', en: 'The findings are updated once a week.' })}</p>}
        <CorrectionsLine />
        <p>{t(TOWN.corrections
          ? { mk: "Проектот е непотпишан. Наместо име, одговара записот: секој наод покажува како да се провери, секоја промена и исправка е запишана во „Што се промени“ со датум, а податоците можат да се преземат. Кодот ќе биде отворен. Секој одговор од институција се објавува во целост.", en: "The project is unsigned. The accountability is in the record: every finding shows how to check it, every change and correction is written in \"What changed\" with a date, and the data can be downloaded. The code will be open. Every answer from an institution is published in full." }
          : { mk: "Проектот нема контакт и е непотпишан. Затоа наместо име одговара записот: секој наод покажува како да се провери, секоја промена и исправка е запишана во „Што се промени“ со датум, а податоците можат да се преземат. Кодот ќе биде отворен. Секој може да покаже грешка јавно. Секој одговор од институција се објавува во целост.", en: "The project has no contact and is unsigned. So the accountability is in the record: every finding shows how to check it, every change and correction is written in \"What changed\" with a date, and the data can be downloaded. The code will be open. Anyone can point out a mistake in public. Every answer from an institution is published in full." })}</p>
        <p><a href="#/za-proektot/promeni">{t({ mk: 'Што се промени', en: 'What changed' })}</a></p>
      </section>
      <YardstickSection />
      <section className="stack" aria-labelledby="citlivost">
        <h2 id="citlivost">{t({ mk: 'Петте теста', en: 'The five tests' })}</h2>
        <div className="tablewrap" tabIndex={0}>
          <NlTable stack>
            <NlTableRow><NlTableHead>{t({ mk: 'Тест', en: 'Test' })}</NlTableHead><NlTableHead>{t({ mk: 'Поминува кога', en: 'Passes when' })}</NlTableHead></NlTableRow>
            {TESTS.map((x) => <NlTableRow key={x.k}><NlTableCell><strong>{x.k}</strong> {t(x.name)}</NlTableCell><NlTableCell>{t(x.passes)}</NlTableCell></NlTableRow>)}
          </NlTable>
        </div>
        <Notice kind="care"><p>{t({ mk: 'Ова е мерило на овој проект, а не закон. Секој што ќе го копира може да ги смени бројките.', en: 'This is the project’s own standard, not a law. Anyone who copies it may change the numbers.' })}</p></Notice>
      </section>

      {TOWN.findings && <ProcurementSection />}
      <section className="stack" aria-labelledby="za-kopiranje">
        <h2 id="za-kopiranje">{t({ mk: 'За тие што ќе го копираат', en: 'For anyone who copies it' })}</h2>
        <p>{t({ mk: 'Ова се препораки, а не обврски: не се кандидирајте на избори додека објавувате; не примајте пари или работа од општината, нејзините институции и добавувачи; објавете го секое финансирање; ако можете, пред објавување дајте друг човек да го провери наодот.', en: 'Recommendations, not obligations: do not stand for office while publishing; take no money or work from the municipality, its institutions or its suppliers; publish any funding; if you can, have a second person check a finding before it goes out.' })}</p>
        <p>{t({ mk: 'Ако може да ве контактираат, дајте ѝ на институцијата 7 дена да одговори пред да објавите сериозен наод, а одговорот објавете го во целост покрај наодот.', en: 'If you have a way to be contacted, give the institution 7 days to reply before you publish a serious finding, and publish the reply in full beside the finding.' })}</p>
        <Notice kind="care">{t({ mk: 'Нешто што личи на кривично дело се пријавува до надлежна институција, а не се објавува на веб-страница. Во Македонија тоа е Државната комисија за спречување на корупцијата (dksk.mk).', en: 'Anything that looks like a crime goes to the proper authority, not onto a website. In Macedonia that is the State Commission for Prevention of Corruption (dksk.mk).' })}</Notice>
      </section>
    </div>
  )
}
