import { validateGymSession, validatePartialGymSession } from '../schemas/gymSessionSchema.js'

export class GymSessionController {
  constructor ({ gymSessionModel }) {
    this.gymSessionModel = gymSessionModel
  }

  getAll = async (req, res) => {
    const gymSessions = await this.gymSessionModel.getAll(req.token)
    res.json(gymSessions)
  }

  getById = async (req, res) => {
    const { id } = req.params
    const result = await this.gymSessionModel.getById({ id, accessToken: req.token })
    if (result) return res.json(result)
    res.status(404).json({ message: 'Gym session not found' })
  }

  getByRoutineDayId = async (req, res) => {
    const { routineDayId } = req.params
    const result = await this.gymSessionModel.getByRoutineDayId({ routineDayId, accessToken: req.token })
    if (result) return res.json(result)
    res.status(404).json({ message: 'Gym session not found' })
  }

  getByUserId = async (req, res) => {
    const { userId } = req.params
    const result = await this.gymSessionModel.getByUserId({ userId, accessToken: req.token })
    if (result) return res.json(result)
    res.status(404).json({ message: 'Gym session not found' })
  }

  create = async (req, res) => {
    const result = validateGymSession(req.body)
    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    try {
      const newGymSession = await this.gymSessionModel.create({ input: result.data, accessToken: req.token })
      res.status(201).json(newGymSession)
    } catch (e) {
      res.status(500).json({ message: 'Error creating gym session', error: e.message })
    }
  }

  update = async (req, res) => {
    const { id } = req.params
    const result = validatePartialGymSession(req.body)
    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    try {
      const updatedGymSession = await this.gymSessionModel.update({ id, input: result.data, accessToken: req.token })
      res.status(200).json(updatedGymSession)
    } catch (e) {
      res.status(500).json({ message: 'Error updating gym session', error: e.message })
    }
  }

  delete = async (req, res) => {
    const { id } = req.params
    try {
      const success = await this.gymSessionModel.delete({ id, accessToken: req.token })
      if (!success) {
        return res.status(404).json({ message: 'Gym session not found' })
      }
      res.status(204).send()
    } catch (e) {
      res.status(500).json({ message: 'Error deleting gym session', error: e.message })
    }
  }
}
