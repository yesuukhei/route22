import type { ReservationInput, ReservationProvider, ReservationResult } from '../../app/types/reservation'
import { emailReservationProvider } from '../providers/email'
import { mockReservationProvider } from '../providers/mock'
import { webhookReservationProvider } from '../providers/webhook'

export function getReservationProvider(name: string): ReservationProvider {
  switch (name) {
    case 'email':
      return emailReservationProvider
    case 'webhook':
      return webhookReservationProvider
    case 'mock':
    default:
      return mockReservationProvider
  }
}

export async function createReservation(
  providerName: string,
  input: ReservationInput,
): Promise<ReservationResult> {
  const provider = getReservationProvider(providerName)
  return provider.createReservation(input)
}
