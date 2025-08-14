import { Router } from 'express'
import { MealController } from '../controllers/mealController.js'
import { authenticateToken } from '../middlewares/auth.js'

export const createMealRouter = ({ mealModel }) => {
  const mealRouter = Router()
  const mealController = new MealController({ mealModel })

  mealRouter.get('/', authenticateToken, mealController.getAll)
  mealRouter.get('/:id', authenticateToken, mealController.getById)
  mealRouter.get('/nutritionGoal/:nutritionGoalId', authenticateToken, mealController.getByNutritionGoalId)
  mealRouter.post('/', authenticateToken, mealController.create)
  mealRouter.patch('/:id', authenticateToken, mealController.update)
  mealRouter.delete('/:id', authenticateToken, mealController.delete)

  return mealRouter
}
