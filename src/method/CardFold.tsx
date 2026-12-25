import { useEffect, useState } from 'react'
import { useT } from '../i18n'
import { TOWN } from '../town'
import { Fold } from '../components/Fold'
import matrix from '../../data/matrix.json'
import { checkCard, findingCard } from './card'
import { CardView } from './CardView'
import type { CardsFile, Matrix } from './types'

const FILES = import.meta.glob<{ default: CardsFile }>('../towns/*/cards.json')
const M = matrix as unknown as Matrix

/** Preview only: the issue card under a finding. */
export default function CardFold({ n }: { n: number }) {
  const t = useT()
  const [file, setFile] = useState<CardsFile>()
  useEffect(() => {
    let live = true
    FILES[`../towns/${TOWN.slug}/cards.json`]?.().then((f) => { if (live) setFile(f.default) })
    return () => { live = false }
  }, [])
  const entry = file?.findings[n]
  if (!entry) return null
  const card = findingCard(M, TOWN, n, entry, file.findingsReviewedUpTo)
  const check = checkCard(M, M.checks.find((c) => c.id === entry.check)!)
  return (
    <section>
      <Fold title={t({ mk: 'Картичка на проблемот (преглед)', en: 'Issue card (preview)' })} id="karton">
        <p className="icard__note">{t({ mk: 'Нацрт за преглед, не е дел од сајтот. Текстот на картичката уште не е прегледан.', en: 'A draft for review, not part of the site. The card text is not yet reviewed.' })}{card.reviewed === false && ` ${t({ mk: 'Ни самиот наод уште не е прегледан.', en: 'The finding itself is not yet reviewed either.' })}`} <a href="#/metod">{t({ mk: 'Како проверуваме', en: 'How we check' })}</a></p>
        {card.proposed && <div className="icard__proposed"><p><strong>{t({ mk: 'Предложен поточен текст, не е применет', en: 'Proposed more exact wording, not applied' })}</strong></p><p><strong>{t(card.proposed.headline)}.</strong> {t(card.proposed.why)}</p><p>{t(card.proposed.note)}</p></div>}
        <CardView check={check} finding={card} />
      </Fold>
    </section>
  )
}
