import { useT, type T } from './i18n'
import { AREA } from './town'

/**
 * Where the public code is: "code" in site.json. Without it every page says that the code is not published, so that the site
 * never claims it before the address answers. A copy for another town starts without one.
 */
const CODE = AREA.code

/** One short sentence for the footers. */
export const CODE_STATE: T = CODE
  ? { mk: 'Кодот е објавен и слободен за копирање.', en: 'The code is public and free to copy.' }
  : { mk: 'Кодот уште не е објавен.', en: 'The code is not published yet.' }

/** For whoever may want a copy. */
export const CODE_OFFER: T = CODE
  ? { mk: 'Кодот е објавен. Преземете го, сменете го и направете свој сајт, без да барате дозвола.', en: 'The code is public. Take it, change it and make your own site, without asking.' }
  : { mk: 'Кодот уште не е објавен. Кога ќе се објави, ќе може да се копира без да барате дозвола.', en: 'The code is not published yet. Once it is, you can copy it without asking.' }

/** The address itself, on the pages that say how to make a copy. */
export function CodeAddress() {
  const t = useT()
  if (!CODE) return <p>{t({ mk: 'Кодот уште не е објавен. Кога ќе се објави, адресата ќе стои овде.', en: 'The code is not published yet. When it is, its address will be listed here.' })}</p>
  return <p>{t({ mk: 'Кодот е објавен на ', en: 'The code is published at ' })}<a className="intext" href={CODE} target="_blank" rel="noreferrer">{CODE.replace(/^https:\/\//, '')}</a>{t({ mk: '. Преземете го како ZIP: копчето „Fork“ ја поврзува копијата со вашата сметка, јавно.', en: '. Download it as a ZIP: the “Fork” button ties the copy to your account, in public.' })}</p>
}
