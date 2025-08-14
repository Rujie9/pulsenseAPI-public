import { z } from 'zod'

const aiRoutineSchema = z.object({
  user_id: z.string().uuid(),
  sex: z.enum(['male', 'female', 'other']),
  age: z.number().min(0).max(120),
  height: z.number().min(0).max(300),
  weight: z.number().min(0).max(500),
  activity_level: z.enum(['sedentary', 'lightly_active', 'moderately_active', 'very_active']),
  time_available: z.enum(['<30m', '30-60m', '>60m']),
  days_per_week: z.number().min(1).max(7),
  total_days: z.number().min(1).max(365),
  goal: z.enum(['weight_loss', 'muscle_gain', 'maintenance', 'recompositioning']),
  focus: z.string().optional(),
  equipment: z.array(z.enum(['dumbbells', 'barbell', 'kettlebell', 'resistance_bands', 'bodyweight', 'machines', 'none'])).optional()

})

export function validateAiRoutine (data) {
  return aiRoutineSchema.safeParse(data)
}
