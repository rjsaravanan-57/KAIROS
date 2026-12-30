import BuyerProfile from '../models/BuyerProfile.js'
import CropListing from '../models/CropListing.js'
import FarmerProfile from '../models/FarmerProfile.js'
import Order from '../models/Order.js'
import PurchaseRequest from '../models/PurchaseRequest.js'
import { AppError } from '../utils/AppError.js'
import { safeUser } from './authService.js'

async function getProfile(ProfileModel, user) {
  const profile = await ProfileModel.findOne({ user: user._id }).lean()
  if (!profile) throw new AppError('Profile not found', 404)
  return { user: safeUser(user), profile }
}

async function updateProfile(ProfileModel, user, updates) {
  const profile = await ProfileModel.findOneAndUpdate(
    { user: user._id },
    { $set: updates },
    { new: true, runValidators: true },
  ).lean()
  if (!profile) throw new AppError('Profile not found', 404)
  return { user: safeUser(user), profile }
}

export function getFarmerProfile(user) {
  return getProfile(FarmerProfile, user)
}

export function updateFarmerProfile(user, updates) {
  return updateProfile(FarmerProfile, user, updates)
}

export function getBuyerProfile(user) {
  return getProfile(BuyerProfile, user)
}

export function updateBuyerProfile(user, updates) {
  return updateProfile(BuyerProfile, user, updates)
}

export async function getFarmerDashboard(userId) {
  const [totalListings, activeListings, totalOrders, completedOrders, pendingOrders] = await Promise.all([
    CropListing.countDocuments({ farmer: userId }),
    CropListing.countDocuments({ farmer: userId, status: 'active' }),
    Order.countDocuments({ farmer: userId }),
    Order.countDocuments({ farmer: userId, status: 'completed' }),
    Order.countDocuments({ farmer: userId, status: 'pending' }),
  ])

  return {
    cropListings: { total: totalListings, active: activeListings },
    orders: {
      total: totalOrders,
      completed: completedOrders,
      pending: pendingOrders,
    },
  }
}

export async function getBuyerDashboard(userId) {
  const activeOrderStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered']
  const requestStatuses = ['open', 'matched', 'fulfilled', 'cancelled', 'expired']
  const orderCounts = Promise.all([
    Order.countDocuments({ buyer: userId }),
    Order.countDocuments({ buyer: userId, status: { $in: activeOrderStatuses } }),
    Order.countDocuments({ buyer: userId, status: 'completed' }),
  ])
  const requestCounts = Promise.all([
    PurchaseRequest.countDocuments({ buyer: userId }),
    ...requestStatuses.map((status) => PurchaseRequest.countDocuments({ buyer: userId, status })),
  ])
  const [[totalOrders, activeOrders, completedOrders], [totalRequests, ...statusCounts]] = await Promise.all([
    orderCounts,
    requestCounts,
  ])

  return {
    orders: {
      total: totalOrders,
      active: activeOrders,
      completed: completedOrders,
    },
    purchaseRequests: {
      total: totalRequests,
      ...Object.fromEntries(requestStatuses.map((status, index) => [status, statusCounts[index]])),
    },
  }
}
