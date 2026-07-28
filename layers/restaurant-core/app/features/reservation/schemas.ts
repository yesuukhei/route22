import { z } from 'zod'

/** Message values are i18n keys resolved in ReservationSection. */
export const reservationSchema = z.object({
  date: z.string().min(1, 'reservation.errors.date'),
  time: z.string().min(1, 'reservation.errors.time'),
  guests: z.coerce
    .number()
    .int()
    .min(1, 'reservation.errors.guests')
    .max(20, 'reservation.errors.guestsMax'),
  seating: z.enum(['terrace', 'indoor', 'no-preference']),
  occasion: z.enum(['none', 'date-night', 'celebration', 'private', 'other']),
  name: z.string().trim().min(2, 'reservation.errors.name'),
  phone: z.string().trim().min(6, 'reservation.errors.phone'),
  email: z.string().trim().email('reservation.errors.email').optional().or(z.literal('')),
  notes: z.string().trim().max(500, 'reservation.errors.notes').optional().or(z.literal('')),
  consent: z.literal(true, {
    errorMap: () => ({
      message: 'reservation.errors.consent',
    }),
  }),
})

export type ReservationSchemaInput = z.infer<typeof reservationSchema>

export function formatReservationErrors(error: z.ZodError): Record<string, string> {
  const result: Record<string, string> = {}
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form')
    if (!result[key]) result[key] = issue.message
  }
  return result
}
