import z from 'zod'

const cardioSchema = z.object({
  routine_day_id: z.number().positive().int(),
  exercise: z.string().min(0).max(50),
  notes: z.string().min(0).max(200).optional(),
  objective: z.number().positive().int(),
  current: z.number().int().default(0)
})

export function validateCardio (input) {
  return cardioSchema.safeParse(input)
}
export function validatePartialCardio (input) {
  return cardioSchema.partial().safeParse(input)
}
