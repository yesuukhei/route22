import { z } from 'zod'

export const reservationSchema = z.object({
  date: z.string().min(1, 'Please select a date.'),
  time: z.string().min(1, 'Please select a time.'),
  guests: z.coerce.number().int().min(1, 'At least 1 guest.').max(20, 'For parties over 20, call us.'),
  seating: z.enum(['terrace', 'indoor', 'no-preference']),
  occasion: z.enum(['none', 'date-night', 'celebration', 'private', 'other']),
  name: z.string().trim().min(2, 'Please enter your name.'),
  phone: z.string().trim().min(6, 'Please enter a valid phone number.'),
  email: z.string().trim().email('Please enter a valid email.').optional().or(z.literal('')),
  notes: z.string().trim().max(500, 'Notes are too long.').optional().or(z.literal('')),
  consent: z.literal(true, {
    errorMap: () => ({
      message: 'Please acknowledge that this is a request, not a confirmed booking.',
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
