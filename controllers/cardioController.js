import { validateCardio, validatePartialCardio } from '../schemas/cardioSchema.js'

export class CardioController {
  constructor ({ cardioModel }) {
    this.cardioModel = cardioModel
  }

  getAll = async (req, res) => {
    const users = await this.cardioModel.getAll(req.token)
    res.json(users)
  }

  getById = async (req, res) => {
    const { id } = req.params
    const result = await this.cardioModel.getById({ id, accessToken: req.token })
    if (result) return res.json(result)
    res.status(404).json({ message: 'Cardio not found' })
  }

  getByRoutineDayId = async (req, res) => {
    const { routineDayId } = req.params
    const result = await this.cardioModel.getByRoutineDayId({ routineDayId, accessToken: req.token })
    if (result) return res.json(result)
    res.status(404).json({ message: 'Cardio not found' })
  }

  create = async (req, res) => {
    const result = validateCardio(req.body)
    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    try {
      const newCardio = await this.cardioModel.create({ input: result.data, accessToken: req.token })
      res.status(201).json(newCardio)
    } catch (e) {
      res.status(500).json({ message: 'Error creating cardio', error: e.message })
    }
  }

  update = async (req, res) => {
    const { id } = req.params
    const result = validatePartialCardio(req.body)
    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    try {
      const updatedCardio = await this.cardioModel.update({ id, input: result.data, accessToken: req.token })
      res.status(200).json(updatedCardio)
    } catch (e) {
      res.status(500).json({ message: 'Error updating cardio', error: e.message })
    }
  }

  delete = async (req, res) => {
    const { id } = req.params
    try {
      const success = await this.cardioModel.delete({ id, accessToken: req.token })
      if (!success) {
        return res.status(404).json({ message: 'cardio not found' })
      }
      res.status(204).end()
    } catch (e) {
      res.status(500).json({ message: 'Error deleting cardio', error: e.message })
    }
  }
}
