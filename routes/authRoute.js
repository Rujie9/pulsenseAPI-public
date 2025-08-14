import { Router } from 'express'
import { AuthController } from '../controllers/authController.js'
import { authenticateToken } from '../middlewares/auth.js'

export const createAuthRouter = () => {
  const authRouter = Router()
  const authController = new AuthController()

  // Rutas públicas (no requieren autenticación)
  authRouter.post('/signup', authController.signUp)
  authRouter.post('/signin', authController.signIn)
  authRouter.post('/signout', authController.signOut)
  authRouter.post('/refresh', authController.refreshToken)
  authRouter.post('/reset-password', authController.resetPassword)

  // Rutas protegidas (requieren autenticación)
  authRouter.get('/me', authenticateToken, authController.getCurrentUser)
  authRouter.put('/update-password', authenticateToken, authController.updatePassword)

  return authRouter
}
