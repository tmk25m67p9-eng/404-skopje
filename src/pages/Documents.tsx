import { Notice } from '../components/Notice'
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { PageHead } from '../components/ui'
import { Loading } from '../components/Loading'
import { NlIcon } from '../ui/nl'
import { Calc, Disclosure, jump } from '../smart/tool'
import { Art } from '../smart/Art'
import { Legal } from '../laws'
import { SHOW_DRAFTS } from '../town'
import { townFile, TOWN } from '../town'
import { useJson } from '../useJson'
import { longDate, useLang, useT } from '../i18n'

type Page = { n: number; text: string }
type Doc = {
  meta: {
    slug: string
    title: string
    source: string
    pages: number
    engine: string
    made: string
    dpi?: number /** turned from Latin codes, not machine-read */
    converted?: boolean
    /** places corrected from the page picture (kit/fixes) */
    fixed?: number
  }
  pages: Page[]
}

function useQ() {
  const read = () => new URLSearchParams(window.location.hash.split('?')[1] ?? '')
  const [q, setQ] = useState(read)
  // biome-ignore lint/correctness/useExhaustiveDependencies: read() only reads the address, so subscribing once is enough
  useEffect(() => { const on = () => setQ(read()); window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on) }, [])
  return q
}

/** A page's heading is its first mostly-capital line; runs of pages with the same heading are chapters. */
function headingOf(text: string) {
  for (const l of text.split('\n').slice(0, 4)) {
    const letters = l.replace(/[^A-Za-zА-Яа-яЃѓЌќЏџЉљЊњЅѕЈј]/g, '')
    if (letters.length >= 8 && [...letters].filter((c) => c === c.toUpperCase()).length / letters.length > 0.8) return l.trim()
  }
  return ''
}
function chapters(pages: Page[]) {
  const out: { h: string; from: number; to: number }[] = []
  for (const p of pages) {
    const h = headingOf(p.text)
    const last = out[out.length - 1]
    if (last && (h === last.h || !h)) last.to = p.n
    else out.push({ h, from: p.n, to: p.n })
  }
  return out.map((c) => ({ ...c, h: c.h || '…' }))
}
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
function mark(text: string, q: string): ReactNode {
  if (!q.trim()) return text
  const parts = text.split(new RegExp(`(${esc(q.trim())})`, 'ig'))
  return parts.map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p))
}

export function Documents() {
  const t = useT()
  const slug = useQ().get('d')
  const list = (TOWN.documents ?? []).filter((d) => SHOW_DRAFTS || d.publish)
  if (slug) return <Reader slug={slug} />
  return (
    <div className="k-container page">
      <PageHead
        trail={[{ href: '#/dokumenti', label: { mk: 'Документи', en: 'Documents' } }, { label: { mk: 'Читливи верзии', en: 'Readable editions' } }]}
        eyebrow={{ mk: 'Како би требало да биде', en: 'As it should have been' }}
        title={{ mk: 'Документи во читлив облик', en: 'Documents, made readable' }}
        lead={TOWN.notes?.documentsLead ?? { mk: 'Документи што во оригиналот не се пребаруваат, бидејќи се скенирани (слики) или се пишувани со стар фонт. Овде имаат текст што се пребарува, поглавја и резиме. Од секоја страница може да се отвори оригиналната.', en: 'Documents that cannot be searched in the original, because they are scanned (pictures) or written in an old font. Here they have searchable text, chapters and a summary, and every page links to the original one.' }}
      />
      <Notice kind="care" title={t({ mk: 'Машински прочитан или претворен текст, а не оригинал', en: 'A machine reading or a conversion, not the original' })}>
        {t({ mk: 'Текстот е направен со програма: скенираните страници се прочитани машински, а буквите од стар фонт се претворени во кирилица. Може да има грешки, особено во броевите. Меродавен е само оригиналот, а секоја страница води до него.', en: 'The text was made by software: scanned pages were machine-read, and letters of an old font were turned into Cyrillic. It can contain mistakes, especially in numbers. Only the original is authoritative: every page links to it.' })}
      </Notice>
      <h2 className="sr-only">{t({ mk: 'Документи', en: 'Documents' })}</h2>
      {/* every edition may still be held back; the address is then reached only by typing it */}
      {!list.length && <p>{t({ mk: 'Засега нема објавени читливи верзии.', en: 'No readable editions are published yet.' })}</p>}
      <ul className="sm-toolgrid">
        {list.map((d) => (
          <li key={d.slug} className="sm-tool">
            <p className="sm-kicker">{t(d.kind)}{!d.publish && <> · <strong>{t({ mk: 'само локално', en: 'local only' })}</strong></>}</p>
            {/* the one link, on the title; its click area is stretched over the whole card, as on the tool cards */}
            <h3><a className="sm-tool__link" href={`#/dokumenti/izdanija?d=${d.slug}`}>{d.title ? t(d.title) : d.slug}</a></h3>
            <Art id="dokumenti" />
          </li>
        ))}
      </ul>
    </div>
  )
}

function Reader({ slug }: { slug: string }) {
  const t = useT()
  const { lang } = useLang()
  const info = (TOWN.documents ?? []).find((d) => d.slug === slug)
  const doc = useJson<Doc>(townFile(`documents/${slug}/pages.json`))
  const [q, setQ] = useState('')
  const [limit, setLimit] = useState(8)
  const [wide] = useState(() => window.matchMedia('(min-width: 960px)').matches)
  const chs = useMemo(() => (doc ? chapters(doc.pages) : []), [doc])
  if (!info || (!info.publish && !SHOW_DRAFTS)) return <div className="k-container page"><p>{t({ mk: 'Нема таков документ.', en: 'No such document.' })} <a href="#/dokumenti/izdanija">{t({ mk: 'Назад', en: 'Back' })}</a></p></div>
  if (doc === null) return <Loading trail={[{ href: '#/dokumenti', label: { mk: 'Документи', en: 'Documents' } }, { href: '#/dokumenti/izdanija', label: { mk: 'Читливи верзии', en: 'Readable editions' } }]} title={info.title ?? info.kind} />
  if (doc === false) return <div className="k-container page"><p>{t({ mk: 'Читливата верзија уште не е направена. Некои документи не се чуваат во складиштето бидејќи содржат имиња на приватни лица; читливите верзии се прават со:', en: 'The readable edition has not been made yet. Some editions are not stored in the repository, because they name private people; make them with:' })} <code>python3 kit/ocr.py &lt;PDF&gt; {slug}</code></p></div>
  const hits = q.trim() ? doc.pages.filter((p) => p.text.toLowerCase().includes(q.trim().toLowerCase())) : doc.pages
  const shown = q.trim() ? hits : hits.slice(0, limit)
  const orig = (n: number) => `${doc.meta.source}#page=${n}`
  const go = (n: number) => { setQ(''); setLimit((l) => Math.max(l, n + 2)); window.setTimeout(() => jump(`p-${n}`), 80) }
  return (
    <div className="k-container page">
      <PageHead
        trail={[{ href: '#/dokumenti', label: { mk: 'Документи', en: 'Documents' } }, { href: '#/dokumenti', label: { mk: 'Читливи верзии', en: 'Readable editions' } }, { label: { mk: doc.meta.title, en: doc.meta.title } }]}
        eyebrow={info.kind}
        title={{ mk: doc.meta.title, en: doc.meta.title }}
        lead={doc.meta.converted
          ? { mk: `${doc.meta.pages} страници, претворени во кирилица на ${longDate(doc.meta.made, 'mk')}.`, en: `${doc.meta.pages} pages, turned into Cyrillic on ${longDate(doc.meta.made, 'en')}.` }
          : { mk: `${doc.meta.pages} страници, прочитани машински на ${longDate(doc.meta.made, 'mk')}.`, en: `${doc.meta.pages} pages, machine-read on ${longDate(doc.meta.made, 'en')}.` }}
      />
      {info.hold && !info.publish && <Notice kind="stop" title={t({ mk: 'Само за локален преглед', en: 'Local viewing only' })}>{t(info.hold)}</Notice>}
      <Notice kind="care" title={t(doc.meta.converted ? { mk: 'Претворен текст, а не оригинал', en: 'Converted text, not the original' } : { mk: 'Машински прочитан текст, а не оригинал', en: 'A machine reading, not the original' })}>
        {t(doc.meta.converted ? { mk: 'Буквите се претворени од стар фонт, па редоследот на редовите и по некоја буква може да отстапуваат. Пред да се потпрете на некоја бројка, проверете ја на оригиналната страница.', en: 'The letters were converted from an old font, so the order of lines and the odd letter can differ. Check the original page before you rely on a figure.' } : { mk: 'Може да има грешки, особено во броевите. Пред да се потпрете на некоја бројка, проверете ја на оригиналната страница.', en: 'Mistakes are possible, especially in numbers. Check the original page before you rely on a figure.' })}
      </Notice>
      <div className="sm-reader">
        <aside className="sm-reader__side">
          <div className="sm-finder">
            <label htmlFor="doc-q">{t({ mk: 'Пребарување во документот', en: 'Search in the document' })}</label>
            <input id="doc-q" className="utrecht-textbox utrecht-textbox--html-input" type="search" value={q} placeholder={t({ mk: 'на пр. пат, плати', en: 'e.g. пат, плати' })} onChange={(e) => { setQ(e.target.value); if (e.target.value.trim().length > 2) window.requestAnimationFrame(() => { const h = document.getElementById('txt-h'); if (h && h.getBoundingClientRect().top > window.innerHeight * 0.6) h.scrollIntoView() }) }} />
            <p className="source" aria-live="polite">{q.trim() ? t({ mk: `${hits.length} страници содржат „${q}“`, en: `${hits.length} pages contain “${q}”` }) : t({ mk: `${doc.pages.length} страници`, en: `${doc.pages.length} pages` })}</p>
            <a className="sm-btn sm-btn--blue sm-btn--wide" href={doc.meta.source} target="_blank" rel="noreferrer"><NlIcon name="file-pdf" size="md" /> {t({ mk: 'Оригинален PDF', en: 'Original PDF' })}</a>
          </div>
          <Disclosure title={t({ mk: `Поглавја · ${chs.length}`, en: `Chapters · ${chs.length}` })} open={wide}>
            <ol className="sm-chapters">
              {chs.map((c, i) => <li key={i}><button type="button" onClick={() => go(c.from)}><span>{c.h}</span><small>{c.from === c.to ? t({ mk: `стр. ${c.from}`, en: `p. ${c.from}` }) : t({ mk: `стр. ${c.from} до ${c.to}`, en: `pp. ${c.from} to ${c.to}` })}</small></button></li>)}
            </ol>
          </Disclosure>
        </aside>
        <div className="sm-reader__main">
          {info.summary && !q.trim() && (
            <Calc id="sum-h" title={{ mk: 'Накратко', en: 'At a glance' }}>
              <ul className="sm-points">
                {info.summary.map((p, i) => (
                  <li key={i}>
                    <p><Legal>{t(p.text)}</Legal></p>
                    <div>
                      {p.checked && <span className="pill pill--success" title={t({ mk: 'Збирот на деловите е проверен', en: 'The parts were added up and match' })}><NlIcon name="check-circle" size="sm" /> {t({ mk: 'збирот се поклопува', en: 'adds up' })}</span>}
                      {p.page && <button type="button" className="sm-textbtn" onClick={() => go(p.page!)}>{t({ mk: `стр. ${p.page}`, en: `p. ${p.page}` })} <span aria-hidden="true">→</span></button>}
                    </div>
                  </li>
                ))}
              </ul>
              <Notice kind="note"><p>{t({ mk: 'Резимето го пишува проектот врз основа на текстот подолу. „Збирот се поклопува“ значи дека ги собравме деловите и збирот е еднаков на вкупниот износ.', en: 'The summary is written by the project from the text below. “Adds up” means the parts were added and equal the stated total.' })}</p></Notice>
            </Calc>
          )}
          <section aria-labelledby="txt-h">
            <h2 id="txt-h">{t({ mk: 'Текст по страници', en: 'Text by page' })}</h2>
            {!q.trim() && <p className="source">{t({ mk: `Прикажани ${shown.length} од ${doc.pages.length} страници`, en: `Showing ${shown.length} of ${doc.pages.length} pages` })}</p>}
            {q.trim() && hits.length === 0 && <p>{t({ mk: 'Нема резултати. Машинското читање понекогаш греши некоја буква, па пробајте со пократок збор.', en: 'Nothing found. A machine reading can get a letter wrong: try a shorter word.' })}</p>}
            {shown.map((p) => (
              <article key={p.n} id={`p-${p.n}`} className="k-ocrpage">
                <header className="k-ocrpage__h"><h3>{t({ mk: `Страница ${p.n}`, en: `Page ${p.n}` })}</h3><a href={orig(p.n)} target="_blank" rel="noreferrer">{t({ mk: 'Оригинал, страница', en: 'Original, page' })} {p.n} ↗</a></header>
                <pre className="k-ocrpage__t">{mark(p.text, q) || t({ mk: '(нема препознаен текст)', en: '(no text recognised)' })}</pre>
              </article>
            ))}
            {!q.trim() && shown.length < doc.pages.length && <p><button type="button" className="sm-btn sm-btn--blue" onClick={() => setLimit(limit + 12)}>{t({ mk: 'Уште резултати', en: 'Show more' })}</button></p>}
          </section>
        </div>
      </div>
      <p className="source">{t(doc.meta.converted
        ? { mk: 'Текстот од самата датотека, со буквите претворени во кирилица. Постапката е повторлива: kit/latin-codes.py.', en: 'The file’s own text, with the letters turned into Cyrillic. The method is repeatable: kit/latin-codes.py.' }
        : { mk: `Направено со ${doc.meta.engine}, ${doc.meta.dpi} dpi.${doc.meta.fixed ? ` Поправки според сликата на страницата: ${doc.meta.fixed}.` : ''} Постапката е повторлива: kit/ocr.py.`, en: `Made with ${doc.meta.engine} at ${doc.meta.dpi} dpi.${doc.meta.fixed ? ` Corrections from the page picture: ${doc.meta.fixed}.` : ''} The method is repeatable: kit/ocr.py.` })} ({lang === 'mk' ? 'отворен код' : 'open source'})</p>
    </div>
  )
}
