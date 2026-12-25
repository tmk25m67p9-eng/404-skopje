import { Notice } from '../components/Notice'
import { PageHead } from '../components/ui'
import { CopyBlock } from '../smart/tool'
import { useT } from '../i18n'

const FOI_MK = `До: [институција]
Предмет: Барање за слободен пристап до информации од јавен карактер

Врз основа на Законот за слободен пристап до информации од јавен карактер, ја барам следната информација:

[Што точно се бара: документ, договор, број, период. Само факти.]

Информацијата ве молам да ми ја доставите по електронска пошта. Согласно законот, очекувам одговор најдоцна во рок од [проверете го роковите во актуелниот закон] дена.

[Име и презиме, адреса, е-пошта: само овде]`
const FOI_EN = `To: [institution]
Subject: Request for access to public information

Under the Law on Free Access to Public Information, I request the following information:

[Exactly what is asked: a document, a contract, a figure, a period. Facts only.]

Please send it to me by email. Under the law, I expect a reply within [check the deadline in the current law] days.

[Full name, address, email: only here]`
const FINDING = `number:
topic:        one of the closed list (money, decisions, services, ...)
kind:         one of the closed list (cant-open, cant-read, out-of-date, not-found, only-part, wrong, on-record; on the site on-record shows as “Информативно”)
importance:   substantial | important | small
institution:  one body, or the group when it concerns several
yardstick:    A to N (or none)
statement:    one sentence describing what can be seen. No intent. No loaded words.
source:       one public URL
date:         the day it was checked (not the day it was archived)
how to check: 1) open the URL  2) look for ...
evidence:     archived page (PDF) and screenshot, with the date
`
const NOTICE_MK = 'Неофицијално. Независно. Не е дел од Општина [име] и не е политичка партија.\nСостојба на [датум]. Никој не го обновува ова: пред да се потпрете на нешто, проверете го изворот.'
const NOTICE_EN = 'Unofficial. Independent. Not part of the Municipality of [name], and not a political party.\nA snapshot of [date]. Nobody is updating this: check the source before you rely on anything.'
const SCAN = `grep -inE "нелегал|корумп|измам|прикри|намерно|крадат|крадење|illegal|corrupt|fraud|unlawful|deliberate|cover[- ]?up|hides?|steal" src/towns/<town>/*.ts`

export function Templates() {
  const t = useT()
  return (
    <div className="k-container page prose-page">
      <PageHead
        trail={[{ href: '#/za-proektot', label: { mk: 'За проектот', en: 'About the project' } }, { href: '#/za-proektot/vo-vashiot-grad', label: { mk: 'Направете го во вашиот град', en: 'Do it in your town' } }, { label: { mk: 'Обрасци', en: 'Templates' } }]}
        title={{ mk: 'Обрасци за копирање', en: 'Templates to copy' }}
        lead={{ mk: 'Текстови што може да ги преземете и да ги прилагодите.', en: 'Texts you can take and adapt.' }}
      />
      <Notice kind="care"><p>{t({ mk: 'Ништо тука не е правен совет: проверете ги законите и роковите пред да ги цитирате.', en: 'Nothing here is legal advice: check the laws and the deadlines before you quote them.' })}</p></Notice>
      <section className="stack" aria-labelledby="foi">
        <h2 id="foi">{t({ mk: 'Писмо за слободен пристап до информации', en: 'Freedom-of-information letter' })}</h2>
        <p>{t({ mk: 'Своето име и адреса ставете ги само во писмото што го праќате, а никогаш во нешто што се објавува.', en: 'Put your name and address only in the letter you send, never in anything that is published.' })}</p>
        <CopyBlock label="Македонски" lang="mk" text={FOI_MK} />
        <CopyBlock label="English" lang="en" text={FOI_EN} />
      </section>
      <section className="stack" aria-labelledby="finding">
        <h2 id="finding">{t({ mk: 'Образец за наод', en: 'Finding template' })}</h2>
        <CopyBlock label={t({ mk: 'Полиња на еден наод', en: 'The fields of one finding' })} text={FINDING} />
      </section>
      <section className="stack" aria-labelledby="notice">
        <h2 id="notice">{t({ mk: 'Напомена и датум на состојбата', en: 'The notice and the snapshot line' })}</h2>
        <CopyBlock label="Македонски" lang="mk" text={NOTICE_MK} />
        <CopyBlock label="English" lang="en" text={NOTICE_EN} />
      </section>
      <section className="stack" aria-labelledby="scan">
        <h2 id="scan">{t({ mk: 'Пребарување на забранети зборови', en: 'Scan for forbidden words' })}</h2>
        <p>{t({ mk: 'Пред да објавите, извршете ја командата. Прочитајте секое совпаѓање и сменете го ако припишува намера или мотив или дава правна оценка.', en: 'Run this before you publish. Read every match and change it if it states intent, motive or a legal judgement.' })}</p>
        <CopyBlock code label="Terminal" text={SCAN} />
      </section>
    </div>
  )
}
