import type { T } from '../i18n'

export type Chapter = { id: string; title: T; summary: T; do: T[]; watch: T[] }

/** The playbook: how to do this in another town. Plain steps, grounded in how this project was made. */
export const CHAPTERS: Chapter[] = [
  {
    id: 'expect',
    title: { mk: '1. Одлучете што очекува еден граѓанин', en: '1. Decide what a citizen should expect' },
    summary: { mk: 'Без мерило секоја критика е само мислење. Со мерило секој наод ја покажува разликата меѓу очекуваното и она што сајтот навистина го прави.', en: 'Without a yardstick, every criticism is an opinion. With one, every finding is a gap between an expectation and what the site does.' },
    do: [
      { mk: 'Тргнете од мерилото со четиринаесет подрачја (делот „Мерилото“ на страницата „Како е проверено“). Избришете или додадете подрачја за вашиот град.', en: 'Take the fourteen-area yardstick (the “Yardstick” section of “How it was checked”) as a start. Remove or add areas for your town.' },
      { mk: 'Мерете според држава со добар закон за дигитална управа (ЕУ, Велика Британија), а не според она што е вообичаено кај вас.', en: 'Measure against a country with strong digital-government law (the EU, the UK), not against what is usual where you live.' },
      { mk: 'Не цитирајте закон додека не го прочитате неговиот важечки текст. Наодот е „не го исполнува очекувањето“, никогаш „го крши законот“.', en: 'Do not cite a law until you have read the text of the current law. A finding says “does not meet the expectation”, never “breaks the law”.' },
    ],
    watch: [
      { mk: 'Мерилото не е закон. Ако некому му го претставите како закон, губите кредибилитет.', en: 'The yardstick is not law. Presenting it as law costs you credibility.' },
    ],
  },
  {
    id: 'try',
    title: { mk: '2. Пробајте како обичен жител', en: '2. Try it as an ordinary resident' },
    summary: { mk: 'Најдобриот наод е нешто што секој може да го повтори за две минути.', en: 'The best finding is something anyone can repeat in two minutes.' },
    do: [
      { mk: 'Составете список на сите сајтови на општината, на нејзините јавни претпријатија и установи, и на туризмот.', en: 'List every site the municipality and its public enterprises, institutions and tourism office run.' },
      { mk: 'Обидете се да завршите осум секојдневни работи: пријавете проблем, најдете формулар, платете, прочитајте што одлучил Советот, прочитајте го буџетот, побарајте информација, најдете известување, отворете го сајтот на телефон.', en: 'Try to finish eight ordinary things: report a problem, find a form, pay, read what the council decided, read the budget, ask for information, find a notice, use it on a phone.' },
      { mk: 'Секогаш кога нешто нема да успее, запишете ја страницата (линкот), што очекувавте, што се случило и датумот. Направете снимка на екранот.', en: 'For each failure write down: the page (link), what you expected, what happened and the date. Take a screenshot.' },
      { mk: 'Проверете и на телефон со слаб интернет и со зголемени букви. Замолете некој постар да проба.', en: 'Also try on a phone with a weak connection, and with enlarged text. Ask an older person to try.' },
    ],
    watch: [
      { mk: 'Пробајте повторно друг ден. Ако страницата не работи само еднаш, можеби е привремено.', en: 'Try again on another day. A page that fails once may be temporary.' },
      { mk: 'Не пополнувајте формулари со вистински лични податоци само за тест.', en: 'Do not fill in forms with real personal data just to test them.' },
    ],
  },
  {
    id: 'audit',
    title: { mk: '3. Извршете ја алатката за проверка', en: '3. Run the audit tool' },
    summary: { mk: 'Алатката ги пронаоѓа проблемите што се повторуваат на сите страници, а човек треба да ги провери и да ги опише.', en: 'A machine finds the repeatable problems on every page; a person should check them and write them up.' },
    do: [
      { mk: 'Една команда за вашата општина: „npm run new-town <име>“. Таа чита само јавни страници, една по една, со пауза меѓу нив.', en: 'One command for your municipality: “npm run new-town <name>”. It reads only public pages, one at a time, with a pause.' },
      { mk: 'Автоматски наоѓа: слики без опис, погрешно означен или неозначен јазик на страницата, приватни поштенски сандачиња, пробен текст од шаблони (lorem ipsum, „123 Street“), празни страници, повеќе насловни страници, мешани латински и кирилични букви, седници само како видео.', en: 'It finds automatically: images with no description, wrong or missing page language, private mailboxes, template sample text (lorem ipsum, “123 Street”), empty pages, several home pages, mixed Latin and Cyrillic letters, council sessions posted as video only.' },
      { mk: 'Секој автоматски наод проверете го рачно на самата страница пред да го објавите.', en: 'Check every automatic finding by hand on the page itself before you publish it.' },
      { mk: 'Впишете ги сите сајтови на општината во „kit/sites/<име>.json“ и извршете „npm run check <име>“. Во вистински прелистувач ги мери пристапноста (axe-core), приватноста (надворешни барања, колачиња), безбедноста (HTTPS, заглавија, сертификат, заштита на поштата), вонредните состојби и вклученоста (јазик, телефон, големина на страница).', en: 'List all the municipality’s sites in “kit/sites/<name>.json” and run “npm run check <name>”. In a real browser it measures accessibility (axe-core), privacy (outside requests, cookies), security (HTTPS, headers, certificate, mail protection), emergencies and inclusion (language, phone, page weight).' },
      { mk: 'Мерењата не се наоди. Човек треба да ги прочита, да ги провери на самата страница и да ги напише според правилата за пишување. Потоа „npm run evidence <име>“ ја архивира секоја цитирана страница.', en: 'The measurements are not findings. A person reads them, checks them on the page and writes them under the writing rules. Then “npm run evidence <name>” archives each cited page.' },
    ],
    watch: [
      { mk: 'Автоматските алатки наоѓаат само дел од проблемите. „Нема наод“ не значи „во ред“.', en: 'Automatic tools find only part of the problems. “No finding” does not mean “fine”.' },
      { mk: 'Алатката за проверка бара Chromium што се инсталира со Playwright (npx playwright install chromium).', en: 'The check tool needs Chromium, installed with Playwright (npx playwright install chromium).' },
      { mk: 'Не ги оптоварувајте серверите: по едно барање, без паралелно преземање.', en: 'Be gentle with their servers: one request at a time, no parallel crawling.' },
    ],
  },
  {
    id: 'money',
    title: { mk: '4. Прочитајте ги парите', en: '4. Read the money' },
    summary: { mk: 'Парите најлесно се проверуваат кога има јавен запис. Ако нема запис, тоа е прашање, а не заклучок.', en: 'Money is easiest to check when there is a public record. The absence of a record is a question, not a conclusion.' },
    do: [
      { mk: 'Отворете го јавниот систем за набавки (e-nabavki.gov.mk), „Склучени договори“. Изберете ја вашата општина во „Договорен орган“ и прегледајте ги сите договори.', en: 'Open the public procurement system (e-nabavki.gov.mk), “Concluded contracts”. Choose your municipality in “Contracting authority” and go through all its contracts.' },
      { mk: 'Барајте предмети што спомнуваат веб, сајт, хостинг, софтвер или информатика. Запишете добавувач, регистарски број, износ и датум. Проверете дали воопшто постои договор за сајтовите.', en: 'Look for subjects mentioning web, website, hosting, software, IT. Note the supplier, the registry number, the amount and the date. Check whether a contract for the websites exists at all.' },
      { mk: 'Споредете со други општини (страницата „Пари и договори“ покажува пример).', en: 'Compare with other municipalities (the “Money and contracts” page shows an example).' },
      { mk: 'Извршете „npm run contracts <име> "<точно име на институцијата>"“: ги презема сите објавени договори и ги групира по категории. Така добивате страница „Големите пари“ што може да се пребарува и податоци за преземање.', en: 'Run “npm run contracts <name> "<exact institution name>"”: it fetches every published contract and groups them by category. That gives you a searchable “Big money” page and downloadable data.' },
      { mk: 'Буџетот: проверете дали е објавен како скениран PDF или како податоци што може да се пребаруваат. Запишете ја големината и форматот.', en: 'The budget: check whether it is published as a scanned PDF or as searchable data. Note the size and the format.' },
      { mk: 'Ако нема запис, поставете барање за слободен пристап (поглавје 5).', en: 'If there is no record, send a freedom-of-information request (chapter 5).' },
    ],
    watch: [
      { mk: 'Порталот содржи договори само од одреден период. Запишете го периодот.', en: 'The portal holds contracts only from a certain period. Note the period.' },
      { mk: 'На мал пазар е вообичаено ист добавувач да работи за повеќе општини. Не е доказ за ништо.', en: 'The same supplier in several municipalities is usual in a small market. It is not evidence of anything.' },
      { mk: 'Не објавувајте имиња на приватни лица. Фирми и институции може да се именуваат кога јавен запис ги именува.', en: 'Do not publish names of private individuals. Companies and institutions may be named when a public record names them.' },
    ],
  },
  {
    id: 'ask',
    title: { mk: '5. Прашајте јавно', en: '5. Ask in public' },
    summary: { mk: 'Она што не може да се прочита на сајтот, може да се побара според законот.', en: 'What cannot be read on the site can be requested by law.' },
    do: [
      { mk: 'Составете писмо со страницата „Пратете барање“ (или образецот во „Обрасци“). Во писмото ставете го своето име и адреса, не во јавниот текст.', en: 'Compose a letter with the “Send a request” page (or the template in “Templates”). Put your name and address in the letter, not in any public text.' },
      { mk: 'Испратете го по е-пошта или препорачано. Чувајте доказ за испраќањето и датумот.', en: 'Send by email or registered mail. Keep proof of sending and the date.' },
      { mk: 'Рокот за одговор е во Законот за слободен пристап до информации од јавен карактер: 20 дена (чл. 21) во текстот од 2019, но проверете го важечкиот текст. Ако не добиете одговор, следниот чекор е жалба до Агенцијата за слободен пристап до информации (чл. 27).', en: 'The reply deadline is in the Law on Free Access to Public Information: 20 days (Art. 21) in the 2019 text, but check the current text. If there is no reply, the next step is a complaint to the commission responsible for free access to information.' },
      { mk: 'Објавете го одговорот (или молкот) како наод само со датумите: „барање испратено на X, одговор не е добиен до Y“.', en: 'Publish the reply (or the silence) as a finding only with the dates: “request sent on X, no reply received by Y”.' },
    ],
    watch: [
      { mk: 'Никогаш не објавувајте го своето писмо со личните податоци.', en: 'Never publish your letter with your personal details.' },
      { mk: 'Прашајте за факти и документи, не за мислења.', en: 'Ask for facts and documents, not opinions.' },
    ],
  },
  {
    id: 'write',
    title: { mk: '6. Пишувајте фер', en: '6. Write fairly' },
    summary: { mk: 'Фер пишувањето ги штити и читателот и авторот.', en: 'Writing fairly protects both the reader and the writer.' },
    do: [
      { mk: 'Секој наод: четири ознаки (тема, институција, важност, вид на проблем), еден јавен извор, еден датум и начин секој сам да провери.', en: 'Every finding: four labels (topic, institution, importance, kind of problem), one public source, one date and a way for anyone to check.' },
      { mk: 'Следете ги осумте правила за пишување на страницата „Како е проверено“: опишувајте, а не оценувајте; без претпоставки за намера; без „нелегално“ и „корумпирано“; без имиња на приватни лица; никого не обвинувајте.', en: 'Follow the eight writing rules on the “How it was checked” page: describe, do not characterise; no intent; no “illegal” or “corrupt”; no private names; accuse no one.' },
      { mk: 'Пред објава, проверете дали во текстот има забранети зборови и прочитајте го на глас.', en: 'Before publishing, search all the text for forbidden words and read it aloud.' },
      { mk: 'Архивирајте го доказот во моментот на проверката: сочувајте ја страницата (PDF), снимка на екранот и датум. ArchiveBox е алатка со отворен код за тоа.', en: 'Archive the evidence at the moment of checking: save the page (PDF), a screenshot and the date. ArchiveBox is an open tool for this.' },
    ],
    watch: [
      { mk: 'Ако погрешите, поправете или отстранете го наодот и оставете трага во историјата.', en: 'If you are wrong, correct or remove it and leave a trace in the history.' },
    ],
  },
  {
    id: 'publish',
    title: { mk: '7. Објавете', en: '7. Publish' },
    summary: { mk: 'Сајтот е статичен: поставете го каде било, без сервер што мора постојано да работи.', en: 'The site is static: host it anywhere, with no server that has to keep running.' },
    do: [
      { mk: 'Изградете го со „npm run build“. Резултатот е папка „dist“ што може да се стави на секој хостинг за статични страници.', en: 'Build: “npm run build”. The result is a “dist” folder that can go on any static host.' },
      { mk: 'Отворените податоци (JSON и CSV) се создаваат автоматски при градењето.', en: 'The open data (JSON and CSV) is produced automatically when you build.' },
      { mk: 'Променете го името, текстот и датумите. Ставете го датумот на последната проверка во датотеката за градот: од него зависи предупредувањето „Не се одржува“.', en: 'Change the name, wording and dates. Put the date of the last check in the town file: the “Not maintained” warning depends on it.' },
      { mk: 'Одлучете дали ќе останете анонимни и пред да отворите сметка или да купите домен, прочитајте го списокот за анонимност.', en: 'Decide whether to stay anonymous, and read the anonymity checklist before you make an account or buy a domain.' },
      { mk: 'Не додавајте анализа на посети, колачиња или надворешни фонтови. Овој сајт ги нема, и тоа придонесува за довербата.', en: 'Do not add analytics, cookies or external fonts. The site has none, and that is part of the trust.' },
    ],
    watch: [
      { mk: 'Напуштен домен што сè уште покажува стари наоди е полош од никаков сајт.', en: 'A domain that lapses while showing out-of-date findings is worse than no site.' },
      { mk: 'Сервер регистриран на ваше име води до вас. Ако сакате анонимност, не го користете.', en: 'A server in your own name is a link to you. If you want anonymity, do not use it.' },
    ],
  },
  {
    id: 'letgo',
    title: { mk: '8. Оставете го да стои само', en: '8. Let go' },
    summary: { mk: 'Проектот е добар кога може да опстане и без вас. Не ветувајте ништо.', en: 'The project is good when it can be left alone. Promise nothing.' },
    do: [
      { mk: 'Не ветувајте дека ќе го обновувате, дека ќе одговарате или дека ќе помагате. Сајтот сам покажува кога е проверен и по 180 дена предупредува.', en: 'Promise no updates, replies or support. The site shows when it was checked and warns after 180 days.' },
      { mk: 'Целиот код и податоците оставете ги јавни, за некој друг да може да продолжи.', en: 'Leave all the code and data public so someone else can carry on.' },
      { mk: 'Ако престанете, не го бришете сајтот: состојбата со датум и извори и понатаму е вредна.', en: 'If you stop, do not delete it: a dated snapshot with its sources is still worth something.' },
      { mk: 'Ако ништо не се случи, и тоа е во ред.', en: 'If nothing happens, that is acceptable.' },
    ],
    watch: [
      { mk: 'Не станувајте „организација“: состаноците, членовите и контактот ве прават одговорни за луѓе и ветувања.', en: 'Do not become an “organisation”: meetings, members and a contact make you answerable for people and promises.' },
    ],
  },
]
