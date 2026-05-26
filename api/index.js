import { Router } from 'express'

import lodgingsRouter from './lodgings.js'
import reservationsRouter from './reservations.js'
import usersRouter from './users.js'

const apiRouter = Router()

apiRouter.use('/lodgings', lodgingsRouter)
apiRouter.use('/reservations', reservationsRouter)
apiRouter.use('/users', usersRouter)

export default apiRouter
