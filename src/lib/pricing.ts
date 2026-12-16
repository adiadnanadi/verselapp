export const PRICE_KM = 5
export const TRIAL_HOURS = 24

export const PAYMENT_METHODS = [
  { id: 'aircash', name: 'AirCash', desc: 'Uplata na broj telefona' },
  { id: 'xbon', name: 'XBON', desc: 'Uplata na broj telefona' },
  { id: 'bank', name: 'Uplata na račun', desc: 'Bankovni transfer ili uplatnica' },
] as const

export const PAYMENT_NOTE =
  'Tačne podatke za uplatu (AirCash/XBON broj i broj računa) dobijaš od admina.'

export function schoolYearEnd(now: Date = new Date()): Date {
  const thisYearEnd = new Date(now.getFullYear(), 5, 30, 23, 59, 59, 999)
  if (now.getTime() > thisYearEnd.getTime()) {
    return new Date(now.getFullYear() + 1, 5, 30, 23, 59, 59, 999)
  }
  return thisYearEnd
}

export function schoolYearEndLabel(now: Date = new Date()): string {
  const end = schoolYearEnd(now)
  const p = (n: number) => String(n).padStart(2, '0')
  return `${p(end.getDate())}.${p(end.getMonth() + 1)}.${end.getFullYear()}.`
}
