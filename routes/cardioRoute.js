import { Router } from 'express'
import { CardioController } from '../controllers/cardioController.js'
import { authenticateToken } from '../middlewares/auth.js'
export const createCardioRouter = ({ cardioModel }) => {
  const cardioRouter = Router()
  const cardioController = new CardioController({ cardioModel })

  cardioRouter.get('/', authenticateToken, cardioController.getAll)
  cardioRouter.get('/:id', authenticateToken, cardioController.getById)
  cardioRouter.get('/routineDay/:routineDayId', authenticateToken, cardioController.getByRoutineDayId)

  cardioRouter.post('/', authenticateToken, cardioController.create)

  cardioRouter.patch('/:id', authenticateToken, cardioController.update)

  cardioRouter.delete('/:id', authenticateToken, cardioController.delete)

  return cardioRouter
}
