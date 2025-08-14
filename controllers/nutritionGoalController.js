import { validateNutritionGoal, validatePartialNutritionGoal } from '../schemas/nutritionGoalSchema.js'

export class NutritionGoalController {
  constructor ({ nutritionGoalModel }) {
    this.nutritionGoalModel = nutritionGoalModel
  }

  getAll = async (req, res) => {
    const result = await this.nutritionGoalModel.getAll(req.token)
    res.json(result)
  }

  getById = async (req, res) => {
    const { id } = req.params
    const result = await this.nutritionGoalModel.getById({ id, accessToken: req.token })
    if (result) return res.json(result)
    res.status(404).json({ message: 'Nutrition goal not found' })
  }

  getByUserId = async (req, res) => {
    const { userId } = req.params
    const result = await this.nutritionGoalModel.getByUserId({ userId, accessToken: req.token })
    if (result) return res.json(result)
    res.status(404).json({ message: 'Nutrition goal not found' })
  }

  getByRoutineDayId = async (req, res) => {
    const { routineDayId } = req.params
    try {
      const result = await this.nutritionGoalModel.getByRoutineDayId({ routineDayId, accessToken: req.token })
      res.json(result)
    } catch (err) {
      res.status(500).json({ message: 'Error fetching nutrition goals', error: err.message })
    }
  }

  create = async (req, res) => {
    const result = validateNutritionGoal(req.body)
    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    try {
      const newNutritionGoal = await this.nutritionGoalModel.create({ input: result.data, accessToken: req.token })
      res.status(201).json(newNutritionGoal)
    } catch (e) {
      res.status(500).json({ message: 'Error creating nutrition goal', error: e.message })
    }
  }

  update = async (req, res) => {
    const { id } = req.params
    const result = validatePartialNutritionGoal(req.body)
    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    try {
      const updatedNutritionGoal = await this.nutritionGoalModel.update({ id, input: result.data, accessToken: req.token })
      res.status(200).json(updatedNutritionGoal)
    } catch (e) {
      res.status(500).json({ message: 'Error updating nutrition goal', error: e.message })
    }
  }

  delete = async (req, res) => {
    const { id } = req.params
    try {
      const success = await this.nutritionGoalModel.delete({ id, accessToken: req.token })
      if (!success) {
        return res.status(404).json({ message: 'Nutrition goal not found' })
      }
      res.status(204).send()
    } catch (e) {
      res.status(500).json({ message: 'Error deleting nutrition goal', error: e.message })
    }
  }
}
