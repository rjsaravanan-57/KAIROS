import mongoose from 'mongoose'
import { env } from '../config/env.js'

export async function connectDatabase() {
  if (!env.mongoUri) {
    console.warn('MongoDB not configured: set MONGODB_URI in backend/.env')
    return false
  }

  await mongoose.connect(env.mongoUri, {
    serverSelectionTimeoutMS: 5000,
  })
  console.log('MongoDB connected')
  return true
}

export function getDatabaseStatus() {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting']
  return states[mongoose.connection.readyState] || 'unknown'
}
