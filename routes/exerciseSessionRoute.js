import { Router } from 'express'
import { ExerciseSessionController } from '../controllers/exerciseSessionController.js'
import { authenticateToken } from '../middlewares/auth.js'
export const createExerciseSessionRouter = ({ exerciseSessionModel }) => {
  const exerciseSessionRouter = Router()
  const exerciseSessionController = new ExerciseSessionController({ exerciseSessionModel })

  exerciseSessionRouter.get('/', authenticateToken, exerciseSessionController.getAll)
  exerciseSessionRouter.get('/:id', authenticateToken, exerciseSessionController.getById)
  exerciseSessionRouter.get('/gymSession/:gymSessionId', authenticateToken, exerciseSessionController.getByGymSessionId)

  exerciseSessionRouter.post('/', authenticateToken, exerciseSessionController.create)

  exerciseSessionRouter.patch('/:id', authenticateToken, exerciseSessionController.update)

  exerciseSessionRouter.delete('/:id', authenticateToken, exerciseSessionController.delete)

  return exerciseSessionRouter
}
