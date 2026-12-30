import { AppError } from '../utils/AppError.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { validateBuyerProfileUpdate } from '../utils/profileValidation.js'
import {
  getBuyerDashboard as loadBuyerDashboard,
  getBuyerProfile,
  updateBuyerProfile,
} from '../services/profileService.js'

export const getBuyerMe = asyncHandler(async (request, response) => {
  const data = await getBuyerProfile(request.user)
  response.status(200).json({ success: true, data })
})

export const updateBuyerMe = asyncHandler(async (request, response) => {
  const validationError = validateBuyerProfileUpdate(request.body)
  if (validationError?.message) {
    const statusCode = validationError.protectedField ? 403 : 400
    throw new AppError(validationError.message, statusCode)
  }

  const data = await updateBuyerProfile(request.user, validationError.data)
  response.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    data,
  })
})

export const getBuyerDashboard = asyncHandler(async (request, response) => {
  const data = await loadBuyerDashboard(request.user._id)
  response.status(200).json({ success: true, data })
})
