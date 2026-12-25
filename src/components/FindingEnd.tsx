import type { ReactNode } from 'react'
import { useT, type T } from '../i18n'
import { Box } from './Box'
import './finding-end.css'

type Parts = { facts: { label: T; value: ReactNode }[]; proof: ReactNode; actions: ReactNode; correction: ReactNode; history: ReactNode }

/** The lower half of a finding's page: the proof, what to do, and the record. */
export function FindingEnd({ facts, proof, actions, correction, history }: Parts) {
  const t = useT()
  return (
    <div className="findingend">
      <Box icon="shield-check" title={t({ mk: 'Доказ', en: 'The evidence' })}>
        <dl className="fe-facts">{facts.map((f) => <div key={f.label.en}><dt>{t(f.label)}</dt><dd>{f.value}</dd></div>)}</dl>
        {proof}
      </Box>
      <Box icon="send" title={t({ mk: 'Што можете да направите', en: 'What you can do' })}>{actions}</Box>
      <Box icon="calendar-check" tone="quiet" title={t({ mk: 'Исправки и историја', en: 'Corrections and history' })}>{correction}{history}</Box>
    </div>
  )
}
