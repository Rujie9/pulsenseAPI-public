import { Router } from 'express'
import { GymSessionController } from '../controllers/gymSessionController.js'
import { authenticateToken } from '../middlewares/auth.js'
export const createGymSessionRouter = ({ gymSessionModel }) => {
  const gymSessionRouter = Router()
  const gymSessionController = new GymSessionController({ gymSessionModel })

  gymSessionRouter.get('/', authenticateToken, gymSessionController.getAll)
  gymSessionRouter.get('/:id', authenticateToken, gymSessionController.getById)
  gymSessionRouter.get('/routineDay/:routineDayId', authenticateToken, gymSessionController.getByRoutineDayId)
  gymSessionRouter.get('/user/:userId', authenticateToken, gymSessionController.getByUserId)
  gymSessionRouter.post('/', authenticateToken, gymSessionController.create)
  gymSessionRouter.patch('/:id', authenticateToken, gymSessionController.update)
  gymSessionRouter.delete('/:id', authenticateToken, gymSessionController.delete)

  return gymSessionRouter
}
