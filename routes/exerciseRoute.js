import { Router } from 'express'
import { ExerciseController } from '../controllers/exerciseController.js'
import { authenticateToken } from '../middlewares/auth.js'
export const createExerciseRouter = ({ exerciseModel }) => {
  const exerciseRouter = Router()
  const exerciseController = new ExerciseController({ exerciseModel })

  exerciseRouter.get('/', authenticateToken, exerciseController.getAll)
  exerciseRouter.get('/:id', authenticateToken, exerciseController.getById)

  exerciseRouter.post('/', authenticateToken, exerciseController.create)

  exerciseRouter.patch('/:id', authenticateToken, exerciseController.update)

  exerciseRouter.delete('/:id', authenticateToken, exerciseController.delete)

  return exerciseRouter
}
