import { validateUserTarget, validatePartialUserTarget } from '../schemas/userTargetSchema.js'

export class UserTargetController {
  constructor ({ userTargetModel }) {
    this.userTargetModel = userTargetModel
  }

  getAll = async (req, res) => {
    try {
      const userTargets = await this.userTargetModel.getAll(req.token)
      res.json(userTargets)
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  getById = async (req, res) => {
    try {
      const { id } = req.params
      const userTarget = await this.userTargetModel.getById({ id, accessToken: req.token })
      if (userTarget) return res.json(userTarget)
      res.status(404).json({ message: 'User target not found' })
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  getByUserId = async (req, res) => {
    try {
      const { userId } = req.params
      const userTargets = await this.userTargetModel.getByUserId({ userId, accessToken: req.token })
      res.json(userTargets)
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  getActiveByUserId = async (req, res) => {
    try {
      const { userId } = req.params
      const activeTargets = await this.userTargetModel.getActiveByUserId({ userId, accessToken: req.token })
      res.json(activeTargets)
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  create = async (req, res) => {
    try {
      const result = validateUserTarget(req.body)
      if (!result.success) {
        return res.status(400).json({ error: JSON.parse(result.error.message) })
      }
      const newUserTarget = await this.userTargetModel.create({ input: result.data, accessToken: req.token })
      res.status(201).json(newUserTarget)
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  update = async (req, res) => {
    try {
      const result = validatePartialUserTarget(req.body)
      if (!result.success) {
        return res.status(400).json({ error: JSON.parse(result.error.message) })
      }
      const { id } = req.params
      const userTarget = await this.userTargetModel.update({ id, input: result.data, accessToken: req.token })
      if (!userTarget) {
        return res.status(404).json({ message: 'User target not found' })
      }
      res.status(200).json(userTarget)
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  delete = async (req, res) => {
    try {
      const { id } = req.params
      const success = await this.userTargetModel.delete({ id, accessToken: req.token })
      if (!success) {
        return res.status(404).json({ message: 'User target not found' })
      }
      res.status(204).end()
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }

  deactivateUserTargets = async (req, res) => {
    try {
      const { userId } = req.params
      const deactivatedTargets = await this.userTargetModel.deactivateUserTargets({ userId, accessToken: req.token })
      res.json({
        message: 'User targets deactivated successfully',
        deactivatedTargets
      })
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }
}
