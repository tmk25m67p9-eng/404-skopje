import { useT } from '../i18n'

/** The line that stands above a request. */
export function Tagline() {
  const t = useT()
  return <p className="tagline">{t({ mk: 'Не го најдовме, па затоа прашуваме.', en: 'Not found. So we ask.' })}</p>
}
