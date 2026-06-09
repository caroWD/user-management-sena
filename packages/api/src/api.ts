import express from 'express'
import cookieParser from 'cookie-parser'
import { PORT } from './config/config'
import { corsMiddleware } from './middlewares/cors-middleware'
import { errorHandlerMiddleware } from './middlewares/error-handler-middleware'
import { sessionMiddleware } from './middlewares/session-middleware'
import { tokenMiddleware } from './middlewares/token-middleware'
import { userRouter } from './modules/users/infrastructure/user-router'

const basePath = '/api/v01'

const api = express()

api.use(express.json())
api.use(corsMiddleware())
api.use(cookieParser())
api.use(sessionMiddleware())
api.use(tokenMiddleware)

api.use(`${basePath}/user`, userRouter)

api.use(errorHandlerMiddleware)

api.listen(PORT, () =>
  console.log(`Server listening at http:localhost:${PORT}`)
)
