import { validateExerciseSet, validatePartialExerciseSet } from '../schemas/exerciseSetSchema.js'

export class ExerciseSetController {
  constructor ({ exerciseSetModel }) {
    this.exerciseSetModel = exerciseSetModel
  }

  getAll = async (req, res) => {
    const exerciseSets = await this.exerciseSetModel.getAll(req.token)
    res.json(exerciseSets)
  }

  getById = async (req, res) => {
    const { id } = req.params
    const result = await this.exerciseSetModel.getById({ id, accessToken: req.token })
    if (result) return res.json(result)
    res.status(404).json({ message: 'Exercise set not found' })
  }

  getByExerciseSessionId = async (req, res) => {
    const { exerciseSessionId } = req.params
    const result = await this.exerciseSetModel.getByExerciseSessionId({ exerciseSessionId, accessToken: req.token })
    if (result) return res.json(result)
    res.status(404).json({ message: 'Exercise set not found' })
  }

  create = async (req, res) => {
    const result = validateExerciseSet(req.body)
    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    try {
      const newExerciseSet = await this.exerciseSetModel.create({ input: result.data, accessToken: req.token })
      res.status(201).json(newExerciseSet)
    } catch (e) {
      res.status(500).json({ message: 'Error creating exercise set', error: e.message })
    }
  }

  update = async (req, res) => {
    const { id } = req.params
    const result = validatePartialExerciseSet(req.body)
    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    try {
      const updatedExerciseSet = await this.exerciseSetModel.update({ id, input: result.data, accessToken: req.token })
      res.status(200).json(updatedExerciseSet)
    } catch (e) {
      res.status(500).json({ message: 'Error updating exercise set', error: e.message })
    }
  }

  delete = async (req, res) => {
    const { id } = req.params
    try {
      const success = await this.exerciseSetModel.delete({ id, accessToken: req.token })
      if (!success) {
        return res.status(404).json({ message: 'Exercise set not found' })
      }
      res.status(204).end()
    } catch (e) {
      res.status(500).json({ message: 'Error deleting exercise set', error: e.message })
    }
  }
}
