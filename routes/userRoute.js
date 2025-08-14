import { Router } from 'express'
import { UserController } from '../controllers/userControler.js'
import { authenticateToken, optionalAuth } from '../middlewares/auth.js'

export const createUserRouter = ({ userModel }) => {
  const userRouter = Router()
  const userController = new UserController({ userModel })

  // Rutas que requieren autenticación
  userRouter.get('/', authenticateToken, userController.getAll)
  userRouter.get('/:id', authenticateToken, userController.getById)
  userRouter.patch('/:id', authenticateToken, userController.update)
  userRouter.delete('/:id', authenticateToken, userController.delete)

  // Rutas que pueden funcionar sin autenticación (para registro, etc.)
  userRouter.get('/username/:user_name', optionalAuth, userController.getByUserName)
  userRouter.get('/email/:email', optionalAuth, userController.getByEmail)
  userRouter.get('/auth/:auth_user_id', optionalAuth, userController.getByAuthUserId)
  userRouter.post('/', optionalAuth, userController.create)

  return userRouter
}
