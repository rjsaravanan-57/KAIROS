import cors from 'cors'
import express from 'express'
import { env } from './config/env.js'
import { errorHandler } from './middleware/errorHandler.js'
import { notFound } from './middleware/notFound.js'
import healthRoutes from './routes/healthRoutes.js'
import authRoutes from './routes/authRoutes.js'

export const app = express()

app.use(cors({
  origin: env.corsOrigin,
  credentials: true,
}))
app.use(express.json())

app.use('/api', healthRoutes)
app.use('/api/auth', authRoutes)

app.use(notFound)
app.use(errorHandler)
