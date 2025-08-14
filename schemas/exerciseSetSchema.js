import { z } from 'zod'

const exerciseSetSchema = z.object({
  exercise_set_id: z.number().int().positive().optional(),
  exercise_session_id: z.number().int().positive(),
  order: z.number().int().positive(),
  reps: z.number().int().optional(),
  weight_kg: z.number().optional(),
  prev_reps: z.number().int().optional(),
  prev_weight: z.number().optional(),
  rest_seconds: z.number().int().default(0),
  status_id: z.number().int().default(3)
})

export function validateExerciseSet (input) {
  return exerciseSetSchema.safeParse(input)
}

export function validatePartialExerciseSet (input) {
  return exerciseSetSchema.partial().safeParse(input)
}
