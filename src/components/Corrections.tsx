import { useT } from '../i18n'
import { MODE, TOWN } from '../town'
import { byBody } from '../town/words'

/** The address for corrections, as a link. Nothing where the town has none. */
export function CorrectionsLink() {
  return TOWN.corrections ? <a className="intext" href={`mailto:${TOWN.corrections}`}>{TOWN.corrections}</a> : null
}

/** One sentence inviting a correction, the municipality's included. */
export function CorrectionsLine({ className }: { className?: string }) {
  const t = useT()
  if (!TOWN.corrections) return null
  return (
    <p className={className}>
      {t(MODE === 'area'
        ? { mk: 'Погрешен наод или нешто ново? Градот, општините и секој друг може да пишат на ', en: 'A wrong finding, or something new? The City, the municipalities, or anyone else, can write to ' }
        : byBody(
          { mk: 'Погрешен наод или нешто ново? Општината и секој друг може да пише на ', en: 'A wrong finding, or something new? The municipality, or anyone else, can write to ' },
          { mk: 'Погрешен наод или нешто ново? Градот и секој друг може да пише на ', en: 'A wrong finding, or something new? The City, or anyone else, can write to ' },
        ))}
      <CorrectionsLink />.
    </p>
  )
}
