import { app } from './app.js'
import { env } from './config/env.js'
import { connectDatabase } from './services/database.js'

async function startServer() {
  try {
    await connectDatabase()
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`)
  }

  app.listen(env.port, () => {
    console.log(`KAIROS backend listening on http://localhost:${env.port}`)
  })
}

startServer()
