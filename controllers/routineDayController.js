import { validateRoutineDay, validatePartialRoutineDay } from '../schemas/routineDaySchema.js'

export class RoutineDayController {
  constructor ({ routineDayModel }) {
    this.routineDayModel = routineDayModel
  }

  getAll = async (req, res) => {
    const result = await this.routineDayModel.getAll(req.token)
    res.json(result)
  }

  getById = async (req, res) => {
    const { id } = req.params
    const result = await this.routineDayModel.getById({ id, accessToken: req.token })
    if (result) return res.json(result)
    res.status(404).json({ message: 'Routine day not found' })
  }

  getByRoutineId = async (req, res) => {
    const { routineId } = req.params
    try {
      const result = await this.routineDayModel.getByRoutineId({ routineId, accessToken: req.token })
      res.json(result)
    } catch (err) {
      res.status(500).json({ message: 'Error fetching user routine days', error: err.message })
    }
  }

  getByRoutineDay = async (req, res) => {
    const { routineId, day } = req.params
    try {
      const result = await this.routineDayModel.getByRoutineDay({ routineId, day, accessToken: req.token })
      res.json(result)
    } catch (err) {
      res.status(500).json({ message: 'Error fetching user routine days', error: err.message })
    }
  }

  getByRoutineDate = async (req, res) => {
    const { routineId, date } = req.params
    try {
      const result = await this.routineDayModel.getByRoutineDate({ routineId, date, accessToken: req.token })
      res.json(result)
    } catch (err) {
      res.status(500).json({ message: 'Error fetching user routine days', error: err.message })
    }
  }

  create = async (req, res) => {
    const result = validateRoutineDay(req.body)
    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    try {
      const newRoutineDay = await this.routineDayModel.create({ input: result.data, accessToken: req.token })
      res.status(201).json(newRoutineDay)
    } catch (e) {
      res.status(500).json({ message: 'Error creating routine day', error: e.message })
    }
  }

  update = async (req, res) => {
    const { id } = req.params
    const result = validatePartialRoutineDay(req.body)
    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    try {
      const updatedRoutineDay = await this.routineDayModel.update({ id, input: result.data, accessToken: req.token })
      if (!updatedRoutineDay) {
        return res.status(404).json({ message: 'Routine day not found' })
      }
      res.status(200).json(updatedRoutineDay)
    } catch (e) {
      res.status(500).json({ message: 'Error updating routine day', error: e.message })
    }
  }

  delete = async (req, res) => {
    const { id } = req.params
    try {
      const success = await this.routineDayModel.delete({ id, accessToken: req.token })
      if (!success) {
        return res.status(404).json({ message: 'Routine day not found' })
      }
      res.status(204).end()
    } catch (e) {
      res.status(500).json({ message: 'Error deleting routine day', error: e.message })
    }
  }
}
