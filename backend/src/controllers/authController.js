import { AppError } from '../utils/AppError.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { validateRegistrationInput, normalizeEmail } from '../utils/authValidation.js'
import {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
} from '../services/authService.js'

export const register = asyncHandler(async (request, response) => {
  const validationError = validateRegistrationInput(request.body)
  if (validationError) throw new AppError(validationError, 400)

  const result = await registerUser(request.body)
  response.status(201).json({
    success: true,
    message: 'Registration successful',
    data: result,
  })
})

export const login = asyncHandler(async (request, response) => {
  const email = normalizeEmail(request.body?.email)
  const password = typeof request.body?.password === 'string' ? request.body.password : ''
  if (!email || !password) {
    throw new AppError('Email and password are required', 400)
  }

  const result = await loginUser(email, password)
  response.status(200).json({
    success: true,
    message: 'Login successful',
    data: result,
  })
})

export const logout = asyncHandler(async (_request, response) => {
  response.status(200).json({
    success: true,
    message: 'Logout successful; clear the token on the client',
  })
})

export const getMe = asyncHandler(async (request, response) => {
  const result = await getUserProfile(request.user._id)
  response.status(200).json({
    success: true,
    data: result,
  })
})

export const updateMe = asyncHandler(async (request, response) => {
  if (!request.body || typeof request.body !== 'object' || Array.isArray(request.body)) {
    throw new AppError('Update data is required', 400)
  }

  const prohibitedFields = ['role', 'accountStatus', 'verificationStatus', '_id', 'id']
  for (const field of prohibitedFields) {
    if (Object.prototype.hasOwnProperty.call(request.body, field)) {
      throw new AppError(`${field} cannot be changed by the user`, 403)
    }
  }

  if (request.body.profile && typeof request.body.profile !== 'object') {
    throw new AppError('Profile update must be an object', 400)
  }
  if (request.body.profile) {
    for (const field of ['user', '_id', 'id']) {
      if (Object.prototype.hasOwnProperty.call(request.body.profile, field)) {
        throw new AppError(`${field} cannot be changed in the profile`, 403)
      }
    }
  }

  const result = await updateUserProfile(request.user._id, request.body)
  response.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    data: result,
  })
})
