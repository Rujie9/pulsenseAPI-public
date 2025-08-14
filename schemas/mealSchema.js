import { z } from 'zod'

const mealSchema = z.object({
  meal_id: z.number().int().positive(),
  nutrition_goal_id: z.number().int().positive(),
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  calories: z.number().positive(),
  proteins_g: z.number().nullish(),
  carbs_g: z.number().nullish(),
  fats_g: z.number().nullish(),
  image: z.string().nullish()
})

export function validateMeal (input) {
  return mealSchema.safeParse(input)
}
export function validatePartialMeal (input) {
  return mealSchema.partial().safeParse(input)
}
