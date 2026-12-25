# Writing Macedonian on this site

The reader is an ordinary resident, often on a phone. Write what a careful person would
say to a neighbour: plain, complete, correct. This guide was written after the rewrite of 16 December
2026. A native editor has not yet checked the guide or the text.

## 1. Voice

- **Address the reader as „вие“.** Buttons and instructions take the plural imperative: „Пребарајте“,
  „Затворете“, „Прикажете“. Never mix in „ти“ forms.
- **The project speaks as „ние“** when it says what it did: „Проверивме“, „не најдовме“, „Наодите ги
  обновуваме еднаш неделно“. Exception: the cards on the Obligations page use no first person
  („не се пронајдени“), as decided earlier.
- **Full sentences.** A heading or a label may be a fragment. Running text may not.
- **Join ideas.** Two or three clipped sentences in a row sound translated. Use „а“, „па“, „туку“,
  „бидејќи“, „затоа што“.
- Never write the Macedonian by following the English word by word. Say the idea again in Macedonian.

## 2. One word per idea

| Idea | Write | Not |
|---|---|---|
| a whole website | сајт | веб-страница |
| one page of it | страница | |
| the home page | насловна (страница) | почетна, except the menu and breadcrumb „Почетна“ |
| a hyperlink | линк | врска (keep врска for a connection) |
| a readable edition of a document | читлива верзија | читливо издание (издание is a gazette issue) |
| a tool | алатка | алат |
| a try-out, not real | пробен, прототип | демо |
| scanned | скениран | „скен“ as a noun |
| up to date, current | актуелен, ажурен, важечки | тековен (except legal and budget terms) |
| management of an organisation | раководство | менаџмент |
| deaf and hard of hearing | глувите и наглувите | слушачите |
| blind | слепи и слабовидни | |
| too slow to open | се отвораа предолго | истекоа од време |
| possible honest reasons | можни оправдани причини | невини објаснувања |
| clear (a form) | Избришете | Исчистете |
| found / partly / not found | Пронајдено / Делумно пронајдено / Не е пронајдено | не постои |

„Веб-страница“ stays where a law, a plan or a contract uses it, or where the text quotes them.

## 3. Grammar to watch

| Rule | Wrong | Right |
|---|---|---|
| „никаде, никој, ништо, ниту“ need „не“ | копче што води никаде | копче што не води никаде |
| Numbers ending in 1 (not 11) take the singular | 1 не се повторно проверени | 1 не е повторно проверен |
| Double the definite or named object with a clitic | Секој жител да може да најде документот | Секој жител да може да го најде документот |
| A transitive verb needs its object | Општината има обврска да покаже | Општината е должна да ви покаже |
| A plural subject takes a plural verb | некои луѓе потешко може | некои луѓе потешко можат |
| One „се“ per verb | се пребарани се текстот | пребаран е текстот |

## 4. Habits that read as machine-written

Counted before the rewrite, in 2,733 separate Macedonian strings for one place and the shared pages.

| Habit | How often | Example | Write instead |
|---|---|---|---|
| Two sentences, „X не значи дека A. Значи дека B.“ | 68 | Ова не значи дека буџетот е таен. Значи дека не може да се пребара. | Ова не значи дека буџетот е таен, туку дека не може да се пребара. |
| The English tail „X, not Y“ as „X, не Y“ | 68 | Прашање, не заклучок. | Тоа е прашање, а не заклучок. |
| A slogan where a sentence is needed | | Големите пари, јасно | Големите пари, објаснети јасно |
| A borrowed English phrase | | Претпријатието вели англиски | на сајтот пишува дека јазикот е англиски |
| An idiom that says something else | | Оставете го сам | Оставете го да стои само |
| An unfinished phrase | | Како би можело | Како може подобро |

## 5. Punctuation and numbers

- Quotation marks are „…“. Names of companies and institutions that are names take them: „Паркови и зеленило“.
- A list item and a heading have no full stop.
- Thousands take a point and decimals a comma: 1.872.000 денари, 37,3 MB.
- A date in running text: 14 декември 2026. Short form: 9.11 во 14:06.

## 6. What a rewrite never changes

Facts, figures, dates and how certain a claim is („не најдовме“ never becomes „не постои“); names of
laws, articles and institutions; anything quoted from the municipality or another source; the rule that
names of private individuals are never published. A notice keeps its kind unless its meaning changes.

## 7. Before you save

1. Read the sentence aloud. If you would not say it, rewrite it.
2. Check that the English half still says the same thing.
3. Look at the page on a computer and at 375 px.
4. Run `npm test`, `npm run test:pages`, `npm run test:style` and `npm run lint`.

The text changed on 16 December 2026 is listed, old beside new, in
[review/macedonian-text.csv](review/macedonian-text.csv) for an editor to mark up.
