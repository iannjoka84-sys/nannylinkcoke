/** Normalises Kenyan mobile numbers (07…, 01…, +254…, 254…) to the 2547XXXXXXXX form Daraja expects. */
export function normaliseKenyanPhone(input: string): string | null {
  const d = input.replace(/[\s-]/g, '').replace(/^\+/, '')
  const m = d.match(/^(?:254|0)?([17]\d{8})$/)
  return m ? `254${m[1]}` : null
}
