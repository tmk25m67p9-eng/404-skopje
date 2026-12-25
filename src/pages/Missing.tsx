import { Notice } from '../components/Notice'
import { PageHead } from '../components/ui'
import { Fold } from '../components/Fold'
import { Pill } from '../components/Pill'
import { NlButton } from '../ui/nl'
import { askHref } from '../components/AskCta'
import { Legal } from '../laws'
import { TOWN } from '../town'
import { longDate, useLang, useT } from '../i18n'
import type { Duty, DutyStatus } from '../town/types'
import { byBody } from '../town/words'
import { Tagline } from '../components/Tagline'

const ORDER: DutyStatus[] = ['missing', 'partly', 'unchecked', 'present', 'na']
const TONE: Record<DutyStatus, 'danger' | 'warning' | 'neutral' | 'success'> = { missing: 'danger', partly: 'warning', unchecked: 'neutral', present: 'success', na: 'neutral' }
const ICON: Record<DutyStatus, string> = { missing: 'slash-circle', partly: 'dash-circle', unchecked: 'question-circle', present: 'check-circle', na: 'info-circle' }
const LABEL = {
  missing: { mk: 'Не е пронајдено', en: 'Not found' },
  partly: { mk: 'Делумно пронајдено', en: 'Partly found' },
  unchecked: { mk: 'Не е проверено', en: 'Not checked' },
  present: { mk: 'Го има', en: 'Present' },
  na: { mk: 'Не се однесува', en: 'Does not apply' },
}
const HEAD = {
  missing: { mk: 'Законот бара, а го нема', en: 'The law requires it, and it is not there' },
  partly: { mk: 'Го има, но е нецелосно, застарено или не може да се чита', en: 'It is there, but incomplete, out of date or cannot be read' },
  unchecked: { mk: 'Не е проверено', en: 'Not checked' },
  present: { mk: 'Го има', en: 'Present' },
  na: { mk: 'Не се однесува', en: 'Does not apply' },
}

function DutyRow({ d }: { d: Duty }) {
  const t = useT()
  // an obligation with a letter of its own uses it on every page
  const letter = d.letter ? TOWN.callouts?.letters?.[d.letter] : undefined
  return (
    <li className={`k-duty k-duty--${d.status}`}>
      <div className="k-duty__top"><Pill tone={TONE[d.status]} icon={ICON[d.status]}>{t(LABEL[d.status])}</Pill><span className="source"><Legal>{t(d.basis)}</Legal></span></div>
      <h3 className="k-duty__what">{t(d.what)}</h3>
      <p className="k-duty__note">{t(d.note)}</p>
      <div className="k-duty__foot">
        {d.evidence?.map((e, i) => (/^https?:/.test(e.href) ? <a key={i} href={e.href} target="_blank" rel="noreferrer">{t(e.label)} ↗</a> : <a key={i} href={e.href}>{t(e.label)} →</a>))}
        {d.status !== 'present' && d.status !== 'na' && (
          <NlButton size="sm" variant="outline" href={askHref(letter ? t(letter.text) : t({ mk: `Врз основа на ${t(d.basis)}, барам да ми доставите или да ми кажете каде е објавено следново: ${t(d.what)}.`, en: `On the basis of ${t(d.basis)}, I ask you to send me, or tell me where it is published: ${t(d.what)}.` }), '#/obvrski/zakon')}>{letter ? t(letter.button) : t({ mk: 'Побарајте го', en: 'Ask for it' })}</NlButton>
        )}
      </div>
    </li>
  )
}

export function Missing() {
  const t = useT()
  const { lang } = useLang()
  const duties = TOWN.duties ?? []
  const by = (s: DutyStatus) => duties.filter((d) => d.status === s)
  return (
    <div className="k-container page">
      <PageHead
        trail={[{ href: '#/obvrski', label: { mk: 'Обврски', en: 'Obligations' } }, { label: { mk: 'Што законот бара', en: 'What the law requires' } }]}
        title={{ mk: 'Што законот бара да биде јавно', en: 'What the law says must be public' }}
        docTitle={{ mk: 'Што законот бара', en: 'What the law requires' }}
        lead={byBody({ mk: `Законот ѝ наложува на општината да објавува определени информации на својата веб-страница. Еве го списокот и што од него го има на сајтот. ${TOWN.notes?.dutiesChecked?.mk ?? `Проверено ${longDate(TOWN.checked, 'mk')}.`}`, en: `The law obliges the municipality to publish certain information on its website. Here is the list, and how much of it is on the site. ${TOWN.notes?.dutiesChecked?.en ?? `Checked ${longDate(TOWN.checked, 'en')}.`}` }, { mk: `Законот му наложува на градот да објавува определени информации на својата веб-страница. Еве го списокот и што од него има на сајтот. ${TOWN.notes?.dutiesChecked?.mk ?? `Проверено ${longDate(TOWN.checked, 'mk')}.`}`, en: `The law obliges the City to publish certain information on its website. Here is the list, and how much of it is on the site. ${TOWN.notes?.dutiesChecked?.en ?? `Checked ${longDate(TOWN.checked, 'en')}.`}` })}
      />
      <Notice kind="note"><p>{t(TOWN.notes?.notFoundMeans ?? byBody({ mk: '„Не е пронајдено“ значи дека не е најдено на проверените страници на сајтот на општината. Не значи дека не постои никаде, ниту дека некој го крие. Проверете, па побарајте го.', en: '“Not found” means not found on the pages of the municipality’s site that we checked. It does not mean it exists nowhere, nor that anyone is hiding it. Check, then ask for it.' }, { mk: '„Не е пронајдено“ значи дека не е најдено на страниците што ги проверивме на сајтот на градот. Не значи дека не постои никаде, ниту дека некој го крие. Проверете, па побарајте го.', en: '“Not found” means not found on the pages of the City’s site that we checked. It does not mean it exists nowhere, nor that anyone is hiding it. Check, then ask for it.' }))}</p></Notice>
      <Tagline />
      <p>{t({ mk: 'Ако нешто од ова ви треба, побарајте го писмено: ', en: 'If you need something from this list, ask for it in writing: ' })}<a href="#/prashaj">{t({ mk: 'пратете барање', en: 'send a request' })}</a>{t({ mk: '. По закон мора да ви одговорат најдоцна за 20 дена.', en: '. The law requires an answer within 20 days.' })}</p>
      <div className="folds">
        {ORDER.map((s, i) => by(s).length > 0 && (
          <Fold key={s} id={`d-${s}`} open={i === 0} title={t(HEAD[s])} count={by(s).length}>
            <ul className="k-duties">{by(s).map((d) => <DutyRow key={d.id} d={d} />)}</ul>
          </Fold>
        ))}
      </div>
      <p className="source">{t({ mk: 'Основата е текстот на законите, прочитан на 23 ноември 2026 (линковите водат до точната страница). Списокот од членот 10(1) е пренесен онака како што стои во законот, без парафразирање.', en: 'The basis is the text of the laws, read on 23 Nov 2026 (the links open the exact page). The list from Article 10(1) follows the law; it is not paraphrased freely.' })} ({lang === 'mk' ? 'не е правен совет' : 'not legal advice'})</p>
    </div>
  )
}
