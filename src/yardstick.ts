import type { T } from './i18n'

type AreaCode = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' | 'K' | 'L' | 'M' | 'N'

/** The fourteen areas a citizen should be able to expect from a municipality's online presence (docs/BENCHMARK.md). */
export const AREAS: { k: AreaCode; t: T; q: T }[] = [
  { k: 'A', t: { mk: 'Пристапност', en: 'Accessibility' }, q: { mk: 'Секоја страница да може да се користи со читач на екран, тастатура и зголемување. Да има изјава за пристапност и начин да се пријави пречка.', en: 'Every page usable with a screen reader, keyboard and zoom. An accessibility statement and a way to report a barrier.' } },
  { k: 'B', t: { mk: 'Основите работат', en: 'The basics work' }, q: { mk: 'Линковите водат таму каде што треба, содржината е ажурна, сајтот работи на телефон и се вчитува доволно брзо.', en: 'Links go somewhere, content is current, it works on a phone and loads in reasonable time.' } },
  { k: 'C', t: { mk: 'Вистински онлајн услуги', en: 'Real online services' }, q: { mk: 'Услугата да се заврши онлајн од почеток до крај, да се плати и да се следи, без да се печати формулар.', en: 'A service can be finished online from start to end, paid for and tracked, without printing a form.' } },
  { k: 'D', t: { mk: 'Право на информација', en: 'Information rights' }, q: { mk: 'Листа на јавни информации, службено лице за информации, начин да се побара и годишна статистика.', en: 'A list of public information, an information officer, a way to ask and annual statistics.' } },
  { k: 'E', t: { mk: 'Пари и набавки', en: 'Money and procurement' }, q: { mk: 'Буџет во машински читлив облик, како е потрошен, секој договор, плановите и чии се фирмите што добиваат договори.', en: 'The budget in a machine-readable form, how it was spent, every contract, plans, and who owns the companies that win.' } },
  { k: 'F', t: { mk: 'Одлуки', en: 'Decisions' }, q: { mk: 'Дневен ред пред седниците, записници, одлуки и гласање по нив, снимки со титлови и јавни расправи најавени доволно однапред.', en: 'Agendas, minutes, decisions and votes before and after sessions, with captions, and public consultations with enough notice.' } },
  { k: 'G', t: { mk: 'Отчетност', en: 'Accountability' }, q: { mk: 'Службени адреси за контакт со функционерите, јасно кој за што е одговорен и начин да се поднесе жалба.', en: 'An official address for reaching officials, clarity on who is responsible for what, and a way to complain.' } },
  { k: 'H', t: { mk: 'Приватност', en: 'Privacy' }, q: { mk: 'Јасно кои податоци се собираат и од кого, и без следење од трети страни без согласност.', en: 'Clarity on what data is collected and by whom, with no third-party trackers by default.' } },
  { k: 'I', t: { mk: 'Безбедност', en: 'Security hygiene' }, q: { mk: 'HTTPS, обновен софтвер, заштитена пошта и јасна ознака дека сајтот е официјален.', en: 'HTTPS, patched software, protected email, and clarity that the site is the official one.' } },
  { k: 'J', t: { mk: 'Квалитет на содржина', en: 'Content quality' }, q: { mk: 'Точна, ажурна содржина на точниот јазик, без пробен текст од шаблон.', en: 'Accurate, current content in the right language, with no sample text from a template.' } },
  { k: 'K', t: { mk: 'Документи и податоци', en: 'Documents and data' }, q: { mk: 'Документ што може да се отвори, да се пребара и да се користи повторно, не скениран PDF.', en: 'A document that can be opened, searched and reused, not a scanned PDF.' } },
  { k: 'L', t: { mk: 'Кој ги води страниците', en: 'Who runs the sites' }, q: { mk: 'Јавно да пишува кој ги направил сајтовите и кој ги одржува, колку чини тоа и каде се сместени.', en: 'Public clarity on who built and maintains the sites, what it costs and where they are hosted.' } },
  { k: 'M', t: { mk: 'Вонредни состојби', en: 'Emergencies' }, q: { mk: 'Предупредувања и известувања за прекини по повеќе канали, не само на Фејсбук.', en: 'Warnings and outage notices through more than one channel, not only on Facebook.' } },
  { k: 'N', t: { mk: 'Вклученост', en: 'Inclusion' }, q: { mk: 'Да можат да го користат и постарите, жителите на селата и оние без паметен телефон или со слаб интернет.', en: 'Usable by older people, in villages, without a smartphone or with a poor connection.' } },
]

export type Coverage = 'tested' | 'partial' | 'not-yet'
export const COVERAGE: Record<Coverage, T> = {
  tested: { mk: 'Проверено', en: 'Tested' },
  partial: { mk: 'Делумно', en: 'Partly' },
  'not-yet': { mk: 'Уште не', en: 'Not yet' },
}
