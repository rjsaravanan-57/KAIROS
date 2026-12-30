import cors from 'cors'
import express from 'express'
import { env } from './config/env.js'
import { errorHandler } from './middleware/errorHandler.js'
import { notFound } from './middleware/notFound.js'
import healthRoutes from './routes/healthRoutes.js'
import authRoutes from './routes/authRoutes.js'
import farmerRoutes from './routes/farmerRoutes.js'
import buyerRoutes from './routes/buyerRoutes.js'

export const app = express()

app.use(cors({
  origin: env.corsOrigin,
  credentials: true,
}))
app.use(express.json())

app.use('/api', healthRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/farmers', farmerRoutes)
app.use('/api/buyers', buyerRoutes)

app.use(notFound)
app.use(errorHandler)
