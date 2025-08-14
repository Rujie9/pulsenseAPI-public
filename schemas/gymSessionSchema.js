import { z } from 'zod'

const getCurrentTime = () => {
  const now = new Date()
  const hours = String(now.getHours()).padStart(2, '0') // Horas con dos dígitos
  const minutes = String(now.getMinutes()).padStart(2, '0') // Minutos con dos dígitos
  const seconds = String(now.getSeconds()).padStart(2, '0') // Segundos con dos dígitos

  return `${hours}:${minutes}:${seconds}`
}

const gymSessionSchema = z.object({
  gym_session_id: z.number().int().positive().optional(),
  routine_day_id: z.number().int().positive().optional(),
  title: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  user_id: z.string().uuid().optional(),
  active: z.number().int().default(1),
  start_time: z.string().regex(
    /^\d{2}:\d{2}:\d{2}$/,
    'Invalid time format. Expected format: HH:mm:ss').default(getCurrentTime),
  end_time: z.string().regex(
    /^\d{2}:\d{2}:\d{2}$/,
    'Invalid time format. Expected format: HH:mm:ss').default(getCurrentTime),
  status_id: z.number().positive().int().default(3),
  total_time: z.number().int().default(0)
})

export function validateGymSession (input) {
  return gymSessionSchema.safeParse(input)
}
export function validatePartialGymSession (input) {
  return gymSessionSchema.partial().safeParse(input)
}
