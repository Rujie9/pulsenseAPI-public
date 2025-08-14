import { Router } from 'express'
import { RoutineController } from '../controllers/routineController.js'
import { authenticateToken } from '../middlewares/auth.js'

export const createRoutineRouter = ({ routineModel }) => {
  const routineRouter = Router()
  const routineController = new RoutineController({ routineModel })

  // Todas las rutas requieren autenticación
  routineRouter.get('/', authenticateToken, routineController.getAll)
  routineRouter.get('/:id', authenticateToken, routineController.getById)
  routineRouter.get('/user/:userId', authenticateToken, routineController.getByUserId)
  routineRouter.post('/', authenticateToken, routineController.create)
  routineRouter.patch('/:id', authenticateToken, routineController.update)
  routineRouter.delete('/:id', authenticateToken, routineController.delete)

  return routineRouter
}
