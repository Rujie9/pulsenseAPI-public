import { z } from 'zod'

const exerciseSchema = z.object({
  name: z.string().min(1).max(50),
  description: z.string().min(1).max(200).optional(),
  primary: z.array(z.enum(['chest', 'back', 'legs', 'shoulders', 'arms', 'core'])),
  secondary: z.array(z.enum(['chest', 'back', 'legs', 'shoulders', 'arms', 'core'])).optional(),
  equipment: z.enum(['dumbbell', 'barbell', 'machine', 'bodyweight', 'kettlebell']),
  image_url: z.string().url().optional()
})

export function validateExercise (input) {
  return exerciseSchema.safeParse(input)
}

export function validatePartialExercise (input) {
  return exerciseSchema.partial().safeParse(input)
}
