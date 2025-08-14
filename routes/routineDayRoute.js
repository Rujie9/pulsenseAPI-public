import { Router } from 'express'
import { RoutineDayController } from '../controllers/routineDayController.js'
import { authenticateToken } from '../middlewares/auth.js'
export const createRoutineDayRouter = ({ routineDayModel }) => {
  const routineDayRouter = Router()
  const routineDayController = new RoutineDayController({ routineDayModel })
  routineDayRouter.get('/', authenticateToken, routineDayController.getAll)
  routineDayRouter.get('/:id', authenticateToken, routineDayController.getById)
  routineDayRouter.get('/routine/:routineId', authenticateToken, routineDayController.getByRoutineId)
  routineDayRouter.get('/day/:routineId/:day', authenticateToken, routineDayController.getByRoutineDay)
  routineDayRouter.get('/date/:routineId/:date', authenticateToken, routineDayController.getByRoutineDate)
  routineDayRouter.post('/', authenticateToken, routineDayController.create)
  routineDayRouter.patch('/:id', authenticateToken, routineDayController.update)
  routineDayRouter.delete('/:id', authenticateToken, routineDayController.delete)
  return routineDayRouter
}
