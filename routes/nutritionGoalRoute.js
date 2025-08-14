import { Router } from 'express'
import { NutritionGoalController } from '../controllers/nutritionGoalController.js'
import { authenticateToken } from '../middlewares/auth.js'
export const createNutritionGoalRouter = ({ nutritionGoalModel }) => {
  const nutritionGoalRouter = Router()
  const nutritionGoalController = new NutritionGoalController({ nutritionGoalModel })

  nutritionGoalRouter.get('/', authenticateToken, nutritionGoalController.getAll)
  nutritionGoalRouter.get('/:id', authenticateToken, nutritionGoalController.getById)
  nutritionGoalRouter.get('/routineDay/:routineDayId', authenticateToken, nutritionGoalController.getByRoutineDayId)
  nutritionGoalRouter.post('/', authenticateToken, nutritionGoalController.create)
  nutritionGoalRouter.patch('/:id', authenticateToken, nutritionGoalController.update)
  nutritionGoalRouter.delete('/:id', authenticateToken, nutritionGoalController.delete)

  return nutritionGoalRouter
}
