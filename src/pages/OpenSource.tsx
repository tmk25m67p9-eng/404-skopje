import { Trail } from '../components/ui'
import { useT, type T } from '../i18n'
import { PLACES } from '../town'
import lic from '../content/licenses.generated.json'
import manual from '../content/opensource.manual.json'

type Item = { name: string; license: string; url: string; what: T; note?: T }

function Table({ items }: { items: Item[] }) {
  const t = useT()
  return (
    <ul className="oss">
      {items.map((i) => (
        <li key={i.name} className="card oss__item">
          <p className="oss__name"><a  href={i.url} target="_blank" rel="noreferrer">{i.name}</a> <span className="chip">{i.license}</span></p>
          <p>{t(i.what)}</p>
          {i.note && <p className="small muted">{t(i.note)}</p>}
        </li>
      ))}
    </ul>
  )
}

export function OpenSource() {
  const t = useT()
  const photos: Item[] = PLACES.flatMap(({ name, photo }) => (photo ? [{ name: `${t(photo.caption)} (${photo.artist}, Wikimedia Commons)`, license: photo.license, url: photo.page, what: { mk: `На почетната страница: ${name.mk}. Намалена, без метаподатоци; на некои екрани и отсечена за да ја исполни рамката.`, en: `On the home page of ${name.en}. Made smaller, metadata removed; on some screens cropped to fill its frame.` } }] : []))
  const build = lic.direct.filter((d) => d.kind === 'build').length
  return (
    <div className="k-container page prose-page">
      <Trail trail={[{ href: '#/za-proektot', label: { mk: 'За проектот', en: 'About the project' } }, { label: { mk: 'Отворен код', en: 'Open source' } }]} />
      <header className="stack">
        <h1>{t({ mk: 'Отворен код што се користи', en: 'Open source in use' })}</h1>
        <p className="lead">{t({ mk: 'Сè што стои зад овој сајт: што прави и под која лиценца е. Ако нешто не е со отворен код, тоа е наведено.', en: 'Everything behind this site, with its licence and what it does. If something is not open source, it says so.' })}</p>
        <p className="small muted">{t({ mk: `Генерирано од инсталираните пакети на ${lic.generated}.`, en: `Generated from the installed packages on ${lic.generated}.` })}</p>
      </header>

      <section className="stack" aria-labelledby="ships">
        <h2 id="ships">{t({ mk: `Во самиот сајт: ${lic.shipped.length} пакети`, en: `Inside the site: ${lic.shipped.length} packages` })}</h2>
        <p>{t({ mk: 'Ова е точно она што го презема посетителот, измерено од изградената верзија.', en: 'This is exactly what a visitor downloads, measured from a build.' })}</p>
        <div className="table-wrap">
          <table className="log">
            <thead><tr><th scope="col">{t({ mk: 'Пакет', en: 'Package' })}</th><th scope="col">{t({ mk: 'Верзија', en: 'Version' })}</th><th scope="col">{t({ mk: 'Лиценца', en: 'Licence' })}</th></tr></thead>
            <tbody>{lic.shipped.map((p) => <tr key={p.name}><th scope="row"><a  href={p.repo} target="_blank" rel="noreferrer">{p.name}</a></th><td>{p.version}</td><td>{p.license}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="stack" aria-labelledby="found"><h2 id="found">{t({ mk: 'Дизајн-систем', en: 'Design foundations' })}</h2><Table items={manual.foundations as Item[]} /></section>
      <section className="stack" aria-labelledby="type"><h2 id="type">{t({ mk: 'Фонт и икони', en: 'Typography and icons' })}</h2><Table items={manual.typography as Item[]} /></section>

      {photos.length > 0 && <section className="stack" aria-labelledby="photos"><h2 id="photos">{t({ mk: 'Фотографии', en: 'Photographs' })}</h2><Table items={photos} /></section>}

      <section className="stack" aria-labelledby="tools">
        <h2 id="tools">{t({ mk: 'Алатки за градење и проверка', en: 'Tools to build and check' })}</h2>
        <p>{t({ mk: `Тие никогаш не стигнуваат до посетителот. Вкупно ${lic.allCount} инсталирани пакети (${build} директни за градење). Лиценци: ${Object.entries(lic.allLicences).map(([l, n]) => `${l} ${n}`).join(', ')}.`, en: `They never reach a visitor. ${lic.allCount} packages installed in total (${build} direct build dependencies). Licences: ${Object.entries(lic.allLicences).map(([l, n]) => `${l} ${n}`).join(', ')}.` })}</p>
        <Table items={manual.tools as Item[]} />
      </section>

      <section className="stack" aria-labelledby="model"><h2 id="model">{t({ mk: 'Проекти од кои учевме (без нивен код)', en: 'Projects learned from (no code used)' })}</h2><Table items={manual.modelled as Item[]} /></section>

      <section className="stack" aria-labelledby="notopen">
        <h2 id="notopen">{t({ mk: 'Што не е со отворен код, за да знаете', en: 'Not open source, so you know' })}</h2>
        <ul className="plain-list">{manual.notOpen.map((n) => <li key={n.name}><strong>{n.name}.</strong> {t(n.what as T)}</li>)}</ul>
      </section>

      <section className="stack" aria-labelledby="data"><h2 id="data">{t({ mk: 'Податоци', en: 'Data' })}</h2><p>{t(manual.data as T)}</p></section>
      <section className="stack" aria-labelledby="ours"><h2 id="ours">{t({ mk: 'Лиценца на овој проект', en: 'This project’s licence' })}</h2><p>{t(manual.ours as T)}</p></section>
    </div>
  )
}
