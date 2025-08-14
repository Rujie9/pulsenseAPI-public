import { validateAiRoutine } from '../schemas/aiRoutineSchema.js'

export class AiRoutineController {
  constructor ({ aiRoutineModel }) {
    this.aiRoutineModel = aiRoutineModel
  }

  create = async (req, res) => {
    const result = validateAiRoutine(req.body)
    if (!result.success) {
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    try {
      const newAiRoutine = await this.aiRoutineModel.create({ input: result.data, accessToken: req.token })
      res.status(201).json(newAiRoutine)
    } catch (e) {
      res.status(500).json({ message: 'Error creating AI routine', error: e.message })
    }
  }
}
