import { PageHead } from '../components/ui'
import { UnreadLine } from '../components/ReadBy'
import { MODE, MULTI, PLACES, TOWN, townFile } from '../town'
import { useT, type T } from '../i18n'

/** Every data download in one place, each with one line on what is in it. */
export function Data() {
  const t = useT()
  const files: { name: string; text: T }[] = [
    ...(TOWN.findings ? [
      { name: 'findings.csv', text: { mk: 'Сите наоди, како табела.', en: 'All findings, as a table.' } },
      { name: 'findings.json', text: { mk: 'Сите наоди, како JSON.', en: 'All findings, as JSON.' } },
    ] : []),
    ...(TOWN.contractsAll ? [
      { name: 'contracts.csv', text: { mk: 'Договорите, како табела.', en: 'The contracts, as a table.' } },
      { name: 'contracts.json', text: { mk: 'Договорите, како JSON.', en: 'The contracts, as JSON.' } },
    ] : []),
  ]
  return (
    <div className="k-container page prose-page">
      <PageHead
        trail={[{ href: '#/za-proektot', label: { mk: 'За проектот', en: 'About the project' } }, { label: { mk: 'Податоци', en: 'Data' } }]}
        title={{ mk: 'Податоци', en: 'Data' }}
        lead={{ mk: 'Датотеките за преземање, на едно место.', en: 'The files to download, in one place.' }}
      />
      <UnreadLine />
      {files.length === 0 && !MULTI && <p>{t({ mk: 'Нема податоци.', en: 'No data.' })}</p>}
      {/* with several places and none open, each place with published findings has its own downloads */}
      {MODE === 'unchecked' && <p>{t(TOWN.law ? { mk: `Наодите за ${TOWN.fullName.mk} уште не се објавени, па нема ни податоци.`, en: `The findings for the ${TOWN.fullName.en} are not published yet, so there is no data about it.` } : { mk: `За ${TOWN.fullName.mk} уште нема објавени наоди, па нема ни податоци.`, en: `No findings are published yet for the ${TOWN.fullName.en}, so there is no data about it.` })}</p>}
      {files.length === 0 && MULTI && <>
        <p>{t({ mk: 'Податоците се по општина:', en: 'The data is listed by municipality:' })}</p>
        <ul className="plain-list">
          {PLACES.filter((p) => p.load).map((p) => <li key={p.slug}><a href={`#/${p.slug}/za-proektot/podatoci`}>{t(p.name)}</a></li>)}
        </ul>
      </>}
      <ul className="plain-list">
        {files.map((f) => <li key={f.name}><a href={townFile(`data/${TOWN.slug}-${f.name}`)} download>{TOWN.slug}-{f.name}</a>: {t(f.text)}</li>)}
      </ul>
    </div>
  )
}
