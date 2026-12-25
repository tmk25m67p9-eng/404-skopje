import { useT } from '../i18n'
import { Legal } from '../laws'

/**
 * What the request button does and what happens next, said plainly. The deadlines are those of the Law on Free Access
 * to Public Information, as the letter page gives them (arts. 21, 22 and 27).
 */
export function AskSteps() {
  const t = useT()
  return (
    <>
      <p className="tagline">{t({ mk: 'Прашајте писмено. По закон мора да ви одговорат.', en: 'Ask in writing. The law requires an answer.' })}</p>
      <p>{t({ mk: 'Копчето отвора готово писмо за овој наод. Можете да го измените.', en: 'The button opens a letter already written for this finding, which you can change.' })}</p>
      <ol className="fe-steps">
        <li>{t({ mk: 'Прочитајте го писмото и допишете го своето име.', en: 'Read the letter and add your name.' })}</li>
        <li>{t({ mk: 'Копирајте го и пратете го самите. Овој сајт ништо не испраќа и не чува.', en: 'Copy it and send it yourself. This site sends and stores nothing.' })}</li>
        <li><Legal>{t({ mk: 'По Законот за слободен пристап до информации од јавен карактер, одговорот мора да стигне најдоцна за 20 дена (чл. 21), а рокот може да се продолжи до 30 дена (чл. 22). Ако ве одбијат, имате рок од 15 дена за жалба (чл. 27).', en: 'Under the Law on Free Access to Public Information, the answer is due within 20 days (art. 21), which can be extended to 30 (art. 22). If you are refused, you have 15 days to appeal (art. 27).' })}</Legal></li>
      </ol>
    </>
  )
}
