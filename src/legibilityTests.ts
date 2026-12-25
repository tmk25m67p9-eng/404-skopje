import type { T } from './i18n'

/** The five legibility tests, explained on the method page; the results table uses their numbers. */
export const TESTS: { k: string; name: T; passes: T }[] = [
  { k: 'T1', name: { mk: 'Исходот за 30 секунди', en: 'The outcome in 30 seconds' }, passes: { mk: 'Човек што никогаш не ја видел страницата може за 30 секунди да дознае што е одлучено или што пишува во документот, без да отвора видео или долга датотека.', en: 'A person who has never seen the site can find what was decided, or what the document says, within 30 seconds, without opening a video or a long file.' } },
  { k: 'T2', name: { mk: 'Вистински текст', en: 'Real text' }, passes: { mk: 'Документот може да се пребара, означи и копира. Скенираните страници (слики) и текстот со погрешни букви не го поминуваат тестот.', en: 'The document can be searched, selected and copied. Scanned pages (pictures) and text with the wrong letters fail the test.' } },
  { k: 'T3', name: { mk: 'Поделено на делови', en: 'Broken down' }, passes: { mk: 'Има резиме на разбирлив јазик и броевите се достапни како податоци (табела, CSV или JSON), не само како страници за печатење.', en: 'There is a plain-language summary and the numbers are available as data (a table, CSV or JSON), not only as pages of print.' } },
  { k: 'T4', name: { mk: 'Може да се прелистува', en: 'Navigable' }, passes: { mk: 'Наслови или содржина, пребарување, линкови до секој дел и постојани адреси. За седница подолга од 30 минути има транскрипт или временски означени одлуки.', en: 'Headings or an index, a search, links to any part, stable addresses. A meeting longer than 30 minutes has a transcript or timed outcomes.' } },
  { k: 'T5', name: { mk: 'Навремено', en: 'Timely' }, passes: { mk: 'Што е одлучено на седницата се објавува во рок од 2 работни дена, пред целиот запис.', en: 'The outcome of a meeting is published within 2 working days, in front of the full record.' } },
]
