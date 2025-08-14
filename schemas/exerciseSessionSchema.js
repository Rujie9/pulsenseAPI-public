import { z } from 'zod'

const exerciseSessionSchema = z.object({
  exercise_session_id: z.number().int().positive().optional(),
  gym_session_id: z.number().int(),
  exercise_id: z.number().int(),
  notes: z.string().min(1).max(255).optional(),
  order: z.number().int().positive()
})

export function validateExerciseSession (input) {
  return exerciseSessionSchema.safeParse(input)
}
export function validatePartialExerciseSession (input) {
  return exerciseSessionSchema.partial().safeParse(input)
}
