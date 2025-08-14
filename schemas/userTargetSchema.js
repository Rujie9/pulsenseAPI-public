import z from 'zod'

const userTargetSchema = z.object({
  target_id: z.string().uuid({
    message: 'target_id must be a valid UUID'
  }).optional(),
  user_id: z.string().uuid({
    message: 'user_id must be a valid UUID'
  }),
  calories_target: z.number().positive({
    message: 'calories_target must be a positive number'
  }).nullish(),
  proteins_target: z.number().positive({
    message: 'protein_target must be a positive number'
  }).nullish(),
  carbs_target: z.number().positive({
    message: 'carbs_target must be a positive number'
  }).nullish(),
  fats_target: z.number().positive({
    message: 'fats_target must be a positive number'
  }).nullish(),
  steps_target: z.number().int().positive({
    message: 'steps_target must be a positive integer'
  }).nullish(),
  workout_frequency: z.number().int().min(0).max(7, {
    message: 'workout_frequency must be between 0 and 7'
  }).nullish(),
  weight_target: z.number().positive({
    message: 'weight_target must be a positive number'
  }).nullish(),
  active_from: z.string().datetime({
    message: 'active_from must be a valid datetime'
  }).optional(),
  active_until: z.string().datetime({
    message: 'active_until must be a valid datetime'
  }).optional(),
  is_active: z.boolean().optional()
})

export function validateUserTarget (input) {
  return userTargetSchema.safeParse(input)
}

export function validatePartialUserTarget (input) {
  return userTargetSchema.partial().safeParse(input)
}
