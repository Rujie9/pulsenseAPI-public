import { validateUser, validatePartialUser } from '../schemas/userSchema.js'

export class UserController {
  constructor ({ userModel }) {
    this.userModel = userModel
  }

  getAll = async (req, res) => {
    const users = await this.userModel.getAll(req.token)
    res.json(users)
  }

  getById = async (req, res) => {
    const { id } = req.params
    const userData = await this.userModel.getById({ id, accessToken: req.token })
    if (userData) return res.json(userData)
    res.status(404).json({ message: 'User not found' })
  }

  getByUserName = async (req, res) => {
    const { user_name } = req.params// eslint-disable-line camelcase
    const userData = await this.userModel.getByUserName({ user_name, accessToken: req.token })// eslint-disable-line camelcase
    if (userData) return res.json(userData)
    res.status(404).json({ message: 'User not found' })
  }

  getByEmail = async (req, res) => {
    const { email } = req.params
    const userData = await this.userModel.getByEmail({ email, accessToken: req.token })
    if (userData) return res.json(userData)
    res.status(404).json({ message: 'User not found' })
  }

  getByAuthUserId = async (req, res) => {
    const { auth_user_id } = req.params // eslint-disable-line camelcase
    const userData = await this.userModel.getByAuthUserId({ auth_user_id, accessToken: req.token })// eslint-disable-line camelcase
    if (userData) return res.json(userData)
    res.status(404).json({ message: 'User not found' })
  }

  create = async (req, res) => {
    const result = validateUser(req.body)
    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    const newUser = await this.userModel.create({ input: result.data, accessToken: req.token })

    res.status(201).json(newUser)
  }

  update = async (req, res) => {
    const result = validatePartialUser(req.body)
    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    const { id } = req.params
    const userData = await this.userModel.update({ id, input: result.data, accessToken: req.token })
    if (!userData) {
      return res.status(404).json({ message: 'User not found' })
    }
    res.status(200).json(userData)
  }

  delete = async (req, res) => {
    const { id } = req.params
    const success = await this.userModel.delete({ id, accessToken: req.token })
    if (!success) {
      return res.status(404).json({ message: 'User not found' })
    }
    res.status(204).end()
  }
}
