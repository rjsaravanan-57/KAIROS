import { getDatabaseStatus } from '../services/database.js'

export function getHealth(_request, response) {
  response.status(200).json({
    success: true,
    message: 'KAIROS backend is healthy',
    timestamp: new Date().toISOString(),
    database: getDatabaseStatus(),
  })
}
