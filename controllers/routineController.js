import { validateRoutine, validatePartialRoutine } from '../schemas/routineSchema.js'

export class RoutineController {
  constructor ({ routineModel }) {
    this.routineModel = routineModel
  }

  getAll = async (req, res) => {
    try {
      const routines = await this.routineModel.getAll(req.token)
      res.json(routines)
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  getById = async (req, res) => {
    try {
      const { id } = req.params
      const routine = await this.routineModel.getById({ id, accessToken: req.token })
      if (routine) return res.json(routine)
      res.status(404).json({ message: 'Routine not found' })
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  getByUserId = async (req, res) => {
    try {
      const { userId } = req.params
      const routine = await this.routineModel.getByUserId({ userId, accessToken: req.token })
      if (routine) return res.json(routine)
      res.status(404).json({ message: 'Routine not found' })
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  create = async (req, res) => {
    try {
      const result = validateRoutine(req.body)
      if (!result.success) {
        return res.status(400).json({ error: JSON.parse(result.error.message) })
      }
      const newRoutine = await this.routineModel.create({ input: result.data, accessToken: req.token })
      res.status(201).json(newRoutine)
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  update = async (req, res) => {
    try {
      const result = validatePartialRoutine(req.body)
      if (!result.success) {
        return res.status(400).json({ error: JSON.parse(result.error.message) })
      }
      const { id } = req.params
      const routine = await this.routineModel.update({ id, input: result.data, accessToken: req.token })
      if (!routine) {
        return res.status(404).json({ message: 'Routine not found' })
      }
      res.status(200).json(routine)
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  delete = async (req, res) => {
    try {
      const { id } = req.params
      const success = await this.routineModel.delete({ id, accessToken: req.token })
      if (!success) {
        return res.status(404).json({ message: 'Routine not found' })
      }
      res.status(204).end()
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }
}
