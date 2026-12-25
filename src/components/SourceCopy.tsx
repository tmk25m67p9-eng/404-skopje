import { TOWN, townFile } from '../town'
import { useT, type T } from '../i18n'

// copies of cited documents, saved 3 Dec 2026 (docs/evidence/sources-2026-12-03.md); the two laws are national, so every place serves them; a programme is a place's own (townFile)
const DOCS: Record<'programme' | 'budget' | 'access', { file: string; label: T }> = {
  programme: { file: '2026-12-03-programme-active-transparency-2026.pdf', label: { mk: 'Зачувана копија на програмата (PDF, 3 декември 2026)', en: 'Saved copy of the programme (PDF, 3 December 2026)' } },
  budget: { file: '2026-12-03-law-on-budgets.pdf', label: { mk: 'Зачувана копија на Законот за буџетите (PDF, 3 декември 2026)', en: 'Saved copy of the Law on Budgets (PDF, 3 December 2026)' } },
  access: { file: '2026-12-03-law-free-access-101-2019.pdf', label: { mk: 'Зачувана копија на законот (PDF, 3 декември 2026)', en: 'Saved copy of the law (PDF, 3 December 2026)' } },
}

export function SourceCopy({ doc }: { doc: keyof typeof DOCS }) {
  const t = useT()
  if (doc === 'programme' && !TOWN.programmeCopy) return null
  return <a href={doc === 'programme' ? townFile(`sources/${DOCS[doc].file}`) : `laws/${DOCS[doc].file}`}>{t(DOCS[doc].label)}</a>
}
