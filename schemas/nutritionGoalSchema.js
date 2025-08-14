import { z } from 'zod'

const nutritionGoalSchema = z.object({
  routine_day_id: z.number().int().positive(),
  calories_target: z.number().int().positive(),
  proteins_target: z.number().positive(),
  carbs_target: z.number().positive(),
  fats_target: z.number().positive(),
  calories: z.number().optional(),
  proteins: z.number().optional(),
  carbs: z.number().optional(),
  fats: z.number().optional()
})

export function validateNutritionGoal (input) {
  return nutritionGoalSchema.safeParse(input)
}

export function validatePartialNutritionGoal (input) {
  return nutritionGoalSchema.partial().safeParse(input)
}
