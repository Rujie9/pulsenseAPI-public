import { validateMeal, validatePartialMeal } from '../schemas/mealSchema.js'

export class MealController {
  constructor ({ mealModel }) {
    this.mealModel = mealModel
  }

  getAll = async (req, res) => {
    try {
      const result = await this.mealModel.getAll(req.token)
      res.json(result)
    } catch (err) {
      res.status(500).json({ message: 'Error fetching meals', error: err.message })
    }
  }

  getById = async (req, res) => {
    const { id } = req.params
    try {
      const result = await this.mealModel.getById({ id, accessToken: req.token })
      if (result) return res.json(result)
      res.status(404).json({ message: 'Meal not found' })
    } catch (err) {
      res.status(500).json({ message: 'Error fetching meal', error: err.message })
    }
  }

  getByNutritionGoalId = async (req, res) => {
    const { nutritionGoalId } = req.params
    try {
      const result = await this.mealModel.getByNutritionGoalId({ nutritionGoalId, accessToken: req.token })
      res.json(result)
    } catch (err) {
      res.status(500).json({ message: 'Error fetching meals', error: err.message })
    }
  }

  create = async (req, res) => {
    const result = validateMeal(req.body)
    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    try {
      const newMeal = await this.mealModel.create({ input: result.data, accessToken: req.token })
      res.status(201).json(newMeal)
    } catch (e) {
      res.status(500).json({ message: 'Error creating meal', error: e.message })
    }
  }

  update = async (req, res) => {
    const { id } = req.params
    const result = validatePartialMeal(req.body)
    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    try {
      const updatedMeal = await this.mealModel.update({ id, input: result.data, accessToken: req.token })
      res.status(200).json(updatedMeal)
    } catch (e) {
      res.status(500).json({ message: 'Error updating meal', error: e.message })
    }
  }

  delete = async (req, res) => {
    const { id } = req.params
    try {
      const success = await this.mealModel.delete({ id, accessToken: req.token })
      if (!success) {
        return res.status(404).json({ message: 'Meal not found' })
      }
      res.status(204).send()
    } catch (e) {
      res.status(500).json({ message: 'Error deleting meal', error: e.message })
    }
  }
}
