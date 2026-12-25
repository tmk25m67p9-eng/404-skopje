/**
 * The places of this site, with their names. A place that is not here is started by giving its name and address:
 *   npm run new-town strumica -- https://strumica.gov.mk --mk="Струмица" --en="Strumica"
 */
export const MUNICIPALITIES = [
  ['aerodrom', 'Аеродром', 'Aerodrom'],
  ['butel', 'Бутел', 'Butel'],
  ['gazibaba', 'Гази Баба', 'Gazi Baba'],
  ['gpetrov', 'Ѓорче Петров', 'Gjorče Petrov'],
  ['karpos', 'Карпош', 'Karpoš'],
  ['kiselavoda', 'Кисела Вода', 'Kisela Voda'],
  ['saraj', 'Сарај', 'Saraj'],
  ['centar', 'Центар', 'Centar'],
  ['cair', 'Чаир', 'Čair'],
  ['sutoorizari', 'Шуто Оризари', 'Šuto Orizari'],
  ['skopje', 'Град Скопје', 'City of Skopje'],
].map(([slug, mk, en]) => ({ slug, name: { mk, en } }))

/** The name for a place: the one given with --mk= and --en=, else the one in the list above, else nothing. */
export function nameOf(slug, args = []) {
  const given = (k) => args.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3)
  const known = MUNICIPALITIES.find((m) => m.slug === slug)?.name
  const mk = given('mk') ?? known?.mk, en = given('en') ?? known?.en
  return mk || en ? { mk: mk ?? en, en: en ?? mk } : undefined
}
