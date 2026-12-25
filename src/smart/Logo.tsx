import { useT } from '../i18n'
import { BRAND } from '../brand'

/** The project's own mark: „404“ on a blue tile with a green offset shadow, the same mark as the wiki. */
export function Logo() {
  const t = useT()
  return <span className="sm-mark"><span>{t(BRAND.name)}</span></span>
}
