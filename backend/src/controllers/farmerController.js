import { AppError } from '../utils/AppError.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { validateFarmerProfileUpdate } from '../utils/profileValidation.js'
import {
  getFarmerDashboard as loadFarmerDashboard,
  getFarmerProfile,
  updateFarmerProfile,
} from '../services/profileService.js'

export const getFarmerMe = asyncHandler(async (request, response) => {
  const data = await getFarmerProfile(request.user)
  response.status(200).json({ success: true, data })
})

export const updateFarmerMe = asyncHandler(async (request, response) => {
  const validationError = validateFarmerProfileUpdate(request.body)
  if (validationError?.message) {
    const statusCode = validationError.protectedField ? 403 : 400
    throw new AppError(validationError.message, statusCode)
  }

  const data = await updateFarmerProfile(request.user, validationError.data)
  response.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    data,
  })
})

export const getFarmerDashboard = asyncHandler(async (request, response) => {
  const data = await loadFarmerDashboard(request.user._id)
  response.status(200).json({ success: true, data })
})
