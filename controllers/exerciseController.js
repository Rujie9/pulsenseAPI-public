import { validateExercise, validatePartialExercise } from '../schemas/exerciseSchema.js'

export class ExerciseController {
  constructor ({ exerciseModel }) {
    this.exerciseModel = exerciseModel
  }

  getAll = async (req, res) => {
    const exercises = await this.exerciseModel.getAll(req.token)
    res.json(exercises)
  }

  getById = async (req, res) => {
    const { id } = req.params
    const result = await this.exerciseModel.getById({ id, accessToken: req.token })
    if (result) return res.json(result)
    res.status(404).json({ message: 'Exercise not found' })
  }

  create = async (req, res) => {
    const result = validateExercise(req.body)
    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    try {
      const newExercise = await this.exerciseModel.create({ input: result.data, accessToken: req.token })
      res.status(201).json(newExercise)
    } catch (e) {
      res.status(500).json({ message: 'Error creating exercise', error: e.message })
    }
  }

  update = async (req, res) => {
    const { id } = req.params
    const result = validatePartialExercise(req.body)
    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    try {
      const updatedExercise = await this.exerciseModel.update({ id, input: result.data, accessToken: req.token })
      res.status(200).json(updatedExercise)
    } catch (e) {
      res.status(500).json({ message: 'Error updating exercise', error: e.message })
    }
  }

  delete = async (req, res) => {
    const { id } = req.params
    try {
      const success = await this.exerciseModel.delete({ id, accessToken: req.token })
      if (!success) {
        return res.status(404).json({ message: 'Exercise not found' })
      }
      res.status(204).send()
    } catch (e) {
      res.status(500).json({ message: 'Error deleting exercise', error: e.message })
    }
  }
}
