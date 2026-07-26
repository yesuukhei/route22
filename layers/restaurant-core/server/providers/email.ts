import type { ReservationProvider, ReservationResult } from '../../app/types/reservation'

/**
 * Placeholder email provider.
 * Wire a real transporter only when credentials are configured.
 */
export const emailReservationProvider: ReservationProvider = {
  async createReservation(): Promise<ReservationResult> {
    return {
      ok: false,
      message: 'Email provider is not configured for this demo.',
    }
  },
}
