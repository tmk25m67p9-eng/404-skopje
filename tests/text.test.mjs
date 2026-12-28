// How a text is shown: names, links, addresses and quotations found in it, and how a finding's history is read. No town's data is needed.
import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { openSource } from '../scripts/towns.mjs'

const source = await openSource()
after(() => source.close())
const load = (path) => source.ssrLoadModule(path)
const { findNames } = await load('/src/text/names.ts')
const { marked } = await load('/src/text/mark.ts')
const { jsx } = await load('/src/text/jsx-runtime.ts')
const { findQuotes } = await load('/src/text/quotes.ts')
const { asLatin } = await load('/src/text/latin.ts')
const { cut } = await load('/src/text/urls.ts')
const { repairs, seenAgain, disputes } = await load('/src/fixed.ts')

test('documents, laws and pages called by name are found in a text, and nothing else is', () => {
  const names = (text) => findNames(text).map(([a, b]) => text.slice(a, b))
  assert.deepEqual(names('Буџетот за 2026: 1 од 39 страници. Ребалансот од 24.9.2026: 1 од 49. Службениот гласник бр. 10 од 2026: 61 од 108, а бр. 1: 193 од 232.'), ['Буџетот за 2026', 'Ребалансот од 24.9.2026', 'Службениот гласник бр. 10 од 2026', 'бр. 1'])
  assert.deepEqual(names('Службениот гласник на Општина Бутел бр. 15 и 16 од 2025'), ['Службениот гласник на Општина Бутел бр. 15 и 16 од 2025'])
  assert.deepEqual(names('Во гласниците „бр. 9“ ја отвора датотеката на бр. 7; бр. 15 и 16 ги нема.'), ['бр. 9', 'бр. 7', 'бр. 15 и 16'])
  assert.deepEqual(names('The 2025 final account: 3 of 102. The revision of 24 Sep 2026: 1 of 49.'), ['2025 final account', 'revision of 24 Sep 2026'])
  assert.deepEqual(names('На страницата „Буџет“ и „Контакт“, според Законот за слободен пристап'), ['Буџет', 'Контакт', 'Законот за слободен пристап'])
  assert.deepEqual(names('The “Contact” page answers “not found”.'), ['Contact'])
  assert.deepEqual(names('Општината објави буџет. Пребарување на „буџет“ не го наоѓа. Видено на 21.12.2026, 38 од 2026 страници.'), [])
})

test('a link among the words of a sentence is quiet; the main link of a block is not', () => {
  const a = (key) => jsx('a', { href: '#', children: 'наод' }, key)
  const looks = (type, children) => [marked(type, { children }).children].flat().filter((c) => c?.type === 'a').map((c) => c.props.className)
  assert.deepEqual(looks('p', ['Повеќе за ова пишува во ', a('1'), '.']), ['intext'])
  assert.deepEqual(looks('p', [a('1'), ' ']), [undefined], 'a link alone in its line')
  assert.deepEqual(looks('li', [a('1'), ' делумно пронајдено на сајтот ', a('2')]), [undefined, 'intext'], 'the name that opens a row')
})

test('a finding is disputed until a later entry settles it', () => {
  const e = (finding, status, date) => ({ finding, status, date, by: 'outside', evidence: 'https://x.mk/' })
  const got = disputes({
    findings: [
      e(1, 'disputed', '2027-01-04'),
      e(2, 'disputed', '2027-01-04'),
      e(2, 'confirmed', '2027-01-11'),
      e(3, 'disputed', '2027-01-04'),
      e(4, 'confirmed', '2027-01-04'),
      e(4, 'disputed', '2027-02-01'),
    ],
    method: [{ date: '2027-01-11', wrong: { findings: [3], as: 'withdrawn', by: 'outside' } }],
  })
  assert.deepEqual(got.map((x) => x.finding), [4, 1])
  assert.deepEqual(repairs({ method: [], findings: [e(5, 'fixed', '2027-01-04'), e(5, 'disputed', '2027-01-11')] }).map((x) => x.finding), [5])
})

test('the page of fixed findings holds each finding once, by its last change', () => {
  const e = (finding, status, date) => ({ finding, status, date, evidence: 'https://x.mk/' })
  const got = repairs({
    method: [],
    findings: [
      e(1, 'partly', '2027-01-04'),
      e(1, 'fixed', '2027-02-01'),
      e(2, 'fixed', '2027-01-04'),
      e(2, 'worse', '2027-02-01'),
      e(3, 'partly', '2027-02-08'),
      e(3, 'corrected', '2027-02-15'),
    ],
  })
  assert.deepEqual(got.map((x) => [x.finding, x.status]), [[3, 'partly'], [1, 'fixed']])
})

test('a repair seen again is not shown as a new one', () => {
  const e = (finding, status, date) => ({ finding, status, date, evidence: 'https://x.mk/' })
  const findings = [
    e(1, 'fixed', '2027-01-04'),
    e(1, 'fixed', '2027-01-11'),
    e(2, 'partly', '2027-01-04'),
    e(2, 'fixed', '2027-01-11'),
    e(3, 'fixed', '2027-01-04'),
    e(3, 'worse', '2027-01-11'),
    e(3, 'fixed', '2027-01-18'),
    e(4, 'partly', '2027-01-04'),
    e(4, 'corrected', '2027-01-11'),
    e(4, 'partly', '2027-01-18'),
  ]
  const again = findings.filter((x) => seenAgain(x, { method: [], findings })).map((x) => [x.finding, x.date])
  assert.deepEqual(again, [[1, '2027-01-11'], [4, '2027-01-18']])
})

test('words in quotation marks are found, and stand apart in a text', () => {
  const said = (text) => findQuotes(text).map(([a, b]) => text.slice(a, b))
  assert.deepEqual(said('блок „display: none“, со текст како „betpark“ и „bettilt“.'), ['„display: none“', '„betpark“', '„bettilt“'])
  assert.deepEqual(said('The “Contact” page answers “not found”; it names „Буџет“.'), ['“Contact”', '“not found”', '„Буџет“'])
  assert.deepEqual(said('пишува „види „Буџет“ тука“, а „ова нема крај'), ['„види „Буџет“ тука“'])
  const looks = (children, type = 'p') => {
    const all = []
    const walk = (c) => {
      if (Array.isArray(c)) c.forEach(walk)
      else if (c?.props) {
        if (c.props.className) all.push(c.props.className)
        walk(c.props.children)
      }
    }
    walk(marked(type, { children }).children)
    return all
  }
  assert.deepEqual(looks('На страницата „Буџет“ нема ништо.'), ['said'])
  assert.deepEqual(looks(['Пребарување на „', 'буџет', '“ не наоѓа ништо.']), ['said'], 'a quotation in pieces')
  assert.deepEqual(looks('почнува со „http://“'), ['url'], 'an address alone in quotation marks')
  assert.deepEqual(looks('„Буџет“'), [], 'the whole text is the quotation')
  assert.deepEqual(looks('„Копчето „Пријави“ не отвора ништо.“'), ['said'], 'a quotation inside one that is the whole text')
})

test('web addresses inside a text are found, and nothing else is', () => {
  const urls = (text) => cut(text).filter((_, i) => i % 2)
  assert.deepEqual(urls('адресата /mk/naslovna/prijavi-problem/ одговара (404).'), ['/mk/naslovna/prijavi-problem/'])
  assert.deepEqual(urls('Види cair.gov.mk, (www.skopje.gov.mk) и php.net/eol.php.'), ['cair.gov.mk', 'www.skopje.gov.mk', 'php.net/eol.php'])
  assert.deepEqual(urls('почнува со „http://“, а не со „https://“'), ['http://', 'https://'])
  assert.deepEqual(urls('и/или, km/h, 24/7, бр. 5/2026, ime@skopje.gov.mk, budzet-2026.pdf, 1.234.567 ден.'), [])
  assert.equal(cut('Види cair.gov.mk.').join(''), 'Види cair.gov.mk.')
})

test('a Macedonian word is found also when it is typed in Latin letters', () => {
  for (const typed of ['буџет', 'budžet', 'budzhet', 'budzet', 'BUDZET']) assert.equal(asLatin(typed), 'budzet')
  for (const [mk, typed] of [['Ѓорче Петров', 'Gjorce Petrov'], ['седници', 'sednici'], ['Чаир', 'Chair'], ['прашања', 'prasanja'], ['куќа', 'kukja'], ['љубов', 'ljubov']]) assert.equal(asLatin(typed), asLatin(mk))
})
