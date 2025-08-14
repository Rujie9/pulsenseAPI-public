import express, { json } from 'express'
import { corsMiddleware } from './middlewares/cors.js'

// MODELS
import { UserModel } from './models/userModel.js'
import { RoutineModel } from './models/routineModel.js'
import { RoutineDayModel } from './models/routineDayModel.js'
import { CardioModel } from './models/cardioModel.js'
import { GymSessionModel } from './models/gymSessionModel.js'
import { ExerciseSessionModel } from './models/exerciseSessionModel.js'
import { ExerciseModel } from './models/exerciseModel.js'
import { ExerciseSetModel } from './models/exerciseSetModel.js'
import { NutritionGoalModel } from './models/nutritionGoalModel.js'
import { AiRoutineModel } from './models/aiRoutineModel.js'
import { UserTargetModel } from './models/userTargetModel.js'
import { MealModel } from './models/mealModel.js'
// ROUTES
import { createUserRouter } from './routes/userRoute.js'
import { createRoutineRouter } from './routes/routineRoute.js'
import { createRoutineDayRouter } from './routes/routineDayRoute.js'
import { createCardioRouter } from './routes/cardioRoute.js'
import { createGymSessionRouter } from './routes/gymSessionRoute.js'
import { createExerciseSessionRouter } from './routes/exerciseSessionRoute.js'
import { createExerciseRouter } from './routes/exerciseRoute.js'
import { createExerciseSetRouter } from './routes/exerciseSetRoute.js'
import { createNutritionGoalRouter } from './routes/nutritionGoalRoute.js'
import { createAiRoutineRouter } from './routes/aiRoutineRouter.js'
import { createUserTargetRouter } from './routes/userTargetRoute.js'
import { createAuthRouter } from './routes/authRoute.js'
import { createMealRouter } from './routes/mealRoute.js'

import 'dotenv/config.js'
const app = express()
app.use(json())
app.use(corsMiddleware())
app.disable('x-powered-by')
app.get('/', (req, res) => {
  res.status(200).send('✅ API online workibg!')
})
app.use('/auth', createAuthRouter())
app.use('/user', createUserRouter({ userModel: UserModel }))
app.use('/routine', createRoutineRouter({ routineModel: RoutineModel }))
app.use('/routineDay', createRoutineDayRouter({ routineDayModel: RoutineDayModel }))
app.use('/cardio', createCardioRouter({ cardioModel: CardioModel }))
app.use('/gymSession', createGymSessionRouter({ gymSessionModel: GymSessionModel }))
app.use('/exerciseSession', createExerciseSessionRouter({ exerciseSessionModel: ExerciseSessionModel }))
app.use('/exercise', createExerciseRouter({ exerciseModel: ExerciseModel }))
app.use('/exerciseSet', createExerciseSetRouter({ exerciseSetModel: ExerciseSetModel }))
app.use('/nutritionGoal', createNutritionGoalRouter({ nutritionGoalModel: NutritionGoalModel }))
app.use('/meal', createMealRouter({ mealModel: MealModel }))
app.use('/aiRoutine', createAiRoutineRouter({ aiRoutineModel: AiRoutineModel }))
app.use('/userTarget', createUserTargetRouter({ userTargetModel: UserTargetModel }))

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
