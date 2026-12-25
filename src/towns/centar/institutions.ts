/**
 * Findings whose institutions are set by hand, not read from their wording (src/agencies.ts). Drafted 17 Dec 2026 (piece 3a): each entry
 * lists only the bodies the finding's own text names (the parking company, Jadro, the schools). Only the institution tag changes here;
 * no wording, fact, number or source of a finding does. Findings 70 to 73 speak of "14 bodies" or "8 schools" without naming all of them,
 * so they are not listed here (see QUESTIONS).
 */
export const INSTITUTIONS: Record<number, string[]> = {
  81: ['oou-kiro-gligorov', 'oou-11-oktomvri', 'oou-goce-delcev'],
  82: ['poc'],
  83: ['poc', 'jadro'],
  98: ['council'],
  99: ['council'],
}
