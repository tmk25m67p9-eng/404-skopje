/**
 * Findings whose institutions are set by hand, not read from their wording (src/agencies.ts). Decided 6 Dec 2026 (question 10): finding 53
 * names the ten primary schools and the four kindergartens, but its wording matched only the schools. Only the institution tag changes here;
 * no wording, fact, number or source of the finding does.
 */
export const INSTITUTIONS: Record<number, string[]> = {
  53: ['oou-pisevski', 'oou-bratstvo', 'oou-trena', 'oou-tasevski', 'oou-cernodrinski', 'oou-dimov', 'oou-komenski', 'oou-trpovski', 'oou-arsov', 'oou-htkarpos', 'jodg-majskicvet', 'jodg-nikolov', 'jodg-prolet', 'jodg-mladost'],
}
