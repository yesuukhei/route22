export type SeatingPreference = 'terrace' | 'indoor' | 'no-preference'
export type Occasion = 'none' | 'date-night' | 'celebration' | 'private' | 'other'

export interface ReservationInput {
  date: string
  time: string
  guests: number
  seating: SeatingPreference
  occasion: Occasion
  name: string
  phone: string
  email?: string
  notes?: string
  consent: boolean
}

export interface ReservationResult {
  ok: boolean
  id?: string
  message: string
  errors?: Record<string, string>
}

export interface ReservationProvider {
  createReservation: (input: ReservationInput) => Promise<ReservationResult>
}
