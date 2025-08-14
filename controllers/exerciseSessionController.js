import { validateExerciseSession, validatePartialExerciseSession } from '../schemas/exerciseSessionSchema.js'

export class ExerciseSessionController {
  constructor ({ exerciseSessionModel }) {
    this.exerciseSessionModel = exerciseSessionModel
  }

  getAll = async (req, res) => {
    const exerciseSessions = await this.exerciseSessionModel.getAll(req.token)
    res.json(exerciseSessions)
  }

  getById = async (req, res) => {
    const { id } = req.params
    const result = await this.exerciseSessionModel.getById({ id, accessToken: req.token })
    if (result) return res.json(result)
    res.status(404).json({ message: 'Exercise session not found' })
  }

  getByGymSessionId = async (req, res) => {
    const { gymSessionId } = req.params
    const result = await this.exerciseSessionModel.getByGymSessionId({ gymSessionId, accessToken: req.token })
    if (result) return res.json(result)
    res.status(404).json({ message: 'Exercise session not found' })
  }

  create = async (req, res) => {
    const result = validateExerciseSession(req.body)
    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    try {
      const newExerciseSession = await this.exerciseSessionModel.create({ input: result.data, accessToken: req.token })
      res.status(201).json(newExerciseSession)
    } catch (e) {
      res.status(500).json({ message: 'Error creating exercise session', error: e.message })
    }
  }

  update = async (req, res) => {
    const { id } = req.params
    const result = validatePartialExerciseSession(req.body)
    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    try {
      const updatedExerciseSession = await this.exerciseSessionModel.update({ id, input: result.data, accessToken: req.token })
      res.status(200).json(updatedExerciseSession)
    } catch (e) {
      res.status(500).json({ message: 'Error updating exercise session', error: e.message })
    }
  }

  delete = async (req, res) => {
    const { id } = req.params
    try {
      const success = await this.exerciseSessionModel.delete({ id, accessToken: req.token })
      if (!success) {
        return res.status(404).json({ message: 'Exercise session not found' })
      }
      res.status(204).send()
    } catch (e) {
      res.status(500).json({ message: 'Error deleting exercise session', error: e.message })
    }
  }
}
