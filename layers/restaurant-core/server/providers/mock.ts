import type { ReservationInput, ReservationProvider, ReservationResult } from '../../app/types/reservation'

export const mockReservationProvider: ReservationProvider = {
  async createReservation(input: ReservationInput): Promise<ReservationResult> {
    // Simulate network latency for a realistic demo
    await new Promise(resolve => setTimeout(resolve, 700))

    const id = `req_${Date.now().toString(36)}`

    console.info('[reservation:mock]', {
      id,
      date: input.date,
      time: input.time,
      guests: input.guests,
      seating: input.seating,
      occasion: input.occasion,
      name: input.name,
      phone: input.phone,
    })

    return {
      ok: true,
      id,
      message: 'Your request has been received. The restaurant will contact you to confirm availability.',
    }
  },
}
