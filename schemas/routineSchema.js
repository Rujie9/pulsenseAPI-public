import { z } from 'zod'

const routineSchema = z.object({
  routine_id: z.number().int().positive().optional(),
  user_id: z.string().uuid(),
  description: z.string().min(1).max(100),
  start: z.string().date().default(() => new Date()),
  end: z.string().date().optional(),
  total_days: z.number().int().min(1).max(1000)
})

export function validateRoutine (routine) {
  return routineSchema.safeParse(routine)
}

export function validatePartialRoutine (routine) {
  return routineSchema.partial().safeParse(routine)
}
