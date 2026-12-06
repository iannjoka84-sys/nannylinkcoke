export const kes = (n: number) => `KES ${n.toLocaleString('en-KE')}`

export function experienceBand(years: number) {
  if (years < 2) return 'Under 2 years'
  if (years < 5) return '2–4 years'
  if (years < 10) return '5–9 years'
  return '10+ years'
}

export function shortDate(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: 'numeric' })
}
