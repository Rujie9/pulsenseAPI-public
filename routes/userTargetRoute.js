import { Router } from 'express'
import { UserTargetController } from '../controllers/userTargetController.js'
import { authenticateToken } from '../middlewares/auth.js'

export const createUserTargetRouter = ({ userTargetModel }) => {
  const userTargetRouter = Router()
  const userTargetController = new UserTargetController({ userTargetModel })

  // Todas las rutas requieren autenticación
  userTargetRouter.get('/', authenticateToken, userTargetController.getAll)
  userTargetRouter.get('/:id', authenticateToken, userTargetController.getById)
  userTargetRouter.get('/user/:userId', authenticateToken, userTargetController.getByUserId)
  userTargetRouter.get('/user/:userId/active', authenticateToken, userTargetController.getActiveByUserId)
  userTargetRouter.post('/', authenticateToken, userTargetController.create)
  userTargetRouter.patch('/:id', authenticateToken, userTargetController.update)
  userTargetRouter.delete('/:id', authenticateToken, userTargetController.delete)
  userTargetRouter.put('/:userId/deactivate', authenticateToken, userTargetController.deactivateUserTargets)

  return userTargetRouter
}
