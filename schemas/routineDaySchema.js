import z from 'zod'

const routineDaySchema = z.object({
  routine_day_id: z.number().int().positive().optional(),
  routine_id: z.number().int().positive(),
  routine_day_title: z.string().min(0).max(50),
  routine_day_description: z.string().min(0).max(200),
  date: z.date().default(() => new Date()),
  status_id: z.number().int().positive().default(3),
  day: z.number().int().default(1)
})

export function validateRoutineDay (input) {
  return routineDaySchema.safeParse(input)
}

export function validatePartialRoutineDay (input) {
  return routineDaySchema.partial().safeParse(input)
}
