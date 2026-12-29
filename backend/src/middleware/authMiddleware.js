import jwt from 'jsonwebtoken'
import mongoose from 'mongoose'
import { env } from '../config/env.js'
import User from '../models/User.js'
import { AppError } from '../utils/AppError.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const authenticate = asyncHandler(async (request, _response, next) => {
  if (!env.jwtSecret) throw new AppError('JWT configuration is missing', 500)

  const authorization = request.headers.authorization
  if (!authorization || !authorization.startsWith('Bearer ')) {
    throw new AppError('Authentication token is required', 401)
  }

  const token = authorization.slice(7).trim()
  if (!token) throw new AppError('Authentication token is required', 401)

  let payload
  try {
    payload = jwt.verify(token, env.jwtSecret)
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw new AppError('Authentication token has expired', 401)
    }
    throw new AppError('Invalid authentication token', 401)
  }

  if (!payload.sub || !mongoose.Types.ObjectId.isValid(payload.sub)) {
    throw new AppError('Invalid authentication token', 401)
  }

  const user = await User.findById(payload.sub)
  if (!user) throw new AppError('User not found', 401)
  if (user.accountStatus !== 'active') {
    throw new AppError('Account is not active', 403)
  }

  request.user = user
  next()
})

export function authorize(...allowedRoles) {
  return function authorizeRoles(request, _response, next) {
    if (!request.user) return next(new AppError('Authentication required', 401))
    if (!allowedRoles.includes(request.user.role)) {
      return next(new AppError('Insufficient permissions', 403))
    }
    next()
  }
}
