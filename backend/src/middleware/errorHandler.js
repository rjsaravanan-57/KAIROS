export function errorHandler(error, _request, response, _next) {
  let statusCode = error.statusCode || 500
  let message = error.message || 'Internal server error'

  if (error.name === 'ValidationError') {
    statusCode = 400
    message = 'Validation failed'
  }

  if (error.code === 11000) {
    statusCode = 409
    message = 'An account with that email or phone already exists'
  }

  if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
    statusCode = 401
  }

  response.status(statusCode).json({
    success: false,
    message,
  })
}
