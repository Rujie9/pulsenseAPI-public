import z from 'zod'

const userSchema = z.object({
  user_id: z.string().uuid().optional(),
  name: z.string(),
  gender: z.enum(['male', 'female', 'other']),
  height_cm: z.number(),
  weight_kg: z.number(),
  user_name: z.string().min(3, {
    message: 'Username must be at least 3 characters long'
  }),
  password_hash: z.string().min(6, {
    message: 'Password must be at least 6 characters long'
  }),
  birthday: z.string().regex(
    /^\d{4}-\d{2}-\d{2}$/,
    { message: 'date format must be YYYY-MM-DD' }
  ),
  activity: z.enum(['sedentary', 'moderate', 'active', 'very active']),
  email: z.string().email({
    message: 'Invalid email address'
  }),
  auth_user_id: z.string().optional()
})

export function validateUser (input) {
  return userSchema.safeParse(input)
}
export function validatePartialUser (input) {
  return userSchema.partial().safeParse(input)
}
