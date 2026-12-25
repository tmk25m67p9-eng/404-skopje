
/**
 * Findings whose institutions are set by hand, not read from their wording (src/agencies.ts). Drafted 18 Dec 2026 by an unattended run:
 * each entry lists only the bodies the finding's own text names. Only the institution tag changes here; no wording, fact, number or source of a finding does.
 */
export const INSTITUTIONS: Record<number, string[]> = {
  2: ['council'], 3: ['council'], 5: ['council'], 6: ['council'], 15: ['council'], 20: ['council'], 22: ['council'],
  25: ['oou-25-maj', 'oou-gligor-prlicev'],
  26: ['oou-vera-jocic', 'oou-negos', 'oou-stiv-naumov', 'oou-krum-tosev', 'oou-kiril-metodij', 'oou-dane-krapcev', 'oou-naum-naumovski', 'oou-krste-misirkov', 'oou-gligor-prlicev', 'oou-25-maj', 'oou-naum-ohridski', 'dg-detska-radost', 'dg-25-maj'],
  27: ['oou-vera-jocic', 'oou-dane-krapcev', 'oou-25-maj'],
  56: ['council'], 57: ['council'], 58: ['council'], 59: ['council'], 60: ['council'], 61: ['council'], 62: ['council'],
  63: ['council'],
}
