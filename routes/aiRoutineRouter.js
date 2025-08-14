import { Router } from 'express'
import { AiRoutineController } from '../controllers/aiRoutineController.js'
import { authenticateToken } from '../middlewares/auth.js'
export const createAiRoutineRouter = ({ aiRoutineModel }) => {
  const aiRoutineRouter = Router()
  const aiRoutineController = new AiRoutineController({ aiRoutineModel })

  aiRoutineRouter.post('/', authenticateToken, aiRoutineController.create)

  return aiRoutineRouter
}
