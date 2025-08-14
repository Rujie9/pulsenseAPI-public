import { Router } from 'express'
import { ExerciseSetController } from '../controllers/exerciseSetController.js'
import { authenticateToken } from '../middlewares/auth.js'
export const createExerciseSetRouter = ({ exerciseSetModel }) => {
  const exerciseSetRouter = Router()
  const exerciseSetController = new ExerciseSetController({ exerciseSetModel })

  exerciseSetRouter.get('/', authenticateToken, exerciseSetController.getAll)
  exerciseSetRouter.get('/:id', authenticateToken, exerciseSetController.getById)
  exerciseSetRouter.get('/exerciseSession/:exerciseSessionId', authenticateToken, exerciseSetController.getByExerciseSessionId)

  exerciseSetRouter.post('/', authenticateToken, exerciseSetController.create)

  exerciseSetRouter.patch('/:id', authenticateToken, exerciseSetController.update)

  exerciseSetRouter.delete('/:id', authenticateToken, exerciseSetController.delete)

  return exerciseSetRouter
}
