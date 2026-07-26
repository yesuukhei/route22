import type { ReservationProvider, ReservationResult } from '../../app/types/reservation'

/**
 * Placeholder webhook provider.
 * Set RESERVATION_WEBHOOK_URL when ready to forward requests.
 */
export const webhookReservationProvider: ReservationProvider = {
  async createReservation(): Promise<ReservationResult> {
    return {
      ok: false,
      message: 'Webhook provider is not configured for this demo.',
    }
  },
}
