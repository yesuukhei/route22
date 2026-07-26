import { reservationSchema, formatReservationErrors } from '../../app/features/reservation/schemas'
import { createReservation } from '../services/reservation'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const parsed = reservationSchema.safeParse(body)

  if (!parsed.success) {
    setResponseStatus(event, 400)
    return {
      ok: false,
      message: 'Please check the highlighted fields.',
      errors: formatReservationErrors(parsed.error),
    }
  }

  const config = useRuntimeConfig(event)
  const result = await createReservation(config.reservationProvider || 'mock', {
    ...parsed.data,
    email: parsed.data.email || undefined,
    notes: parsed.data.notes || undefined,
  })

  if (!result.ok) {
    setResponseStatus(event, 502)
  }

  return result
})
