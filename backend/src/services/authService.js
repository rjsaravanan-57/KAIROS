import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
import User from '../models/User.js'
import FarmerProfile from '../models/FarmerProfile.js'
import BuyerProfile from '../models/BuyerProfile.js'
import { AppError } from '../utils/AppError.js'
import { normalizeEmail, normalizePhone, sanitizeString } from '../utils/authValidation.js'

function safeUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    accountStatus: user.accountStatus,
    verificationStatus: user.verificationStatus,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  }
}

function requireJwtSecret() {
  if (!env.jwtSecret) {
    throw new AppError('JWT configuration is missing', 500)
  }
}

export function createToken(user) {
  requireJwtSecret()
  return jwt.sign(
    { sub: user._id.toString(), role: user.role },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn },
  )
}

export async function registerUser(input) {
  const email = normalizeEmail(input.email)
  const phone = normalizePhone(input.phone)

  const existingUser = await User.findOne({
    $or: [{ email }, { phone }],
  }).lean()

  if (existingUser) {
    throw new AppError('An account with that email or phone already exists', 409)
  }

  const passwordHash = await bcrypt.hash(input.password, env.bcryptRounds)
  let user

  try {
    user = await User.create({
      name: sanitizeString(input.name),
      email,
      phone,
      passwordHash,
      role: input.role,
      accountStatus: 'active',
      verificationStatus: 'unverified',
    })

    if (input.role === 'farmer') {
      await FarmerProfile.create({
        user: user._id,
        farmName: sanitizeString(input.profile.farmName),
        location: sanitizeString(input.profile.location),
        district: sanitizeString(input.profile.district),
        state: sanitizeString(input.profile.state) || 'Tamil Nadu',
        farmSize: input.profile.farmSize,
        cropsGrown: input.profile.cropsGrown,
        irrigationTypes: input.profile.irrigationTypes,
        isOrganic: input.profile.isOrganic,
      })
    } else {
      await BuyerProfile.create({
        user: user._id,
        businessName: sanitizeString(input.profile.businessName),
        buyerType: sanitizeString(input.profile.buyerType),
        location: sanitizeString(input.profile.location),
        district: sanitizeString(input.profile.district),
        state: sanitizeString(input.profile.state) || 'Tamil Nadu',
        preferredCrops: input.profile.preferredCrops,
        preferredUnits: input.profile.preferredUnits,
        preferredDeliveryLocations: input.profile.preferredDeliveryLocations,
      })
    }
  } catch (error) {
    if (user) await User.deleteOne({ _id: user._id })
    throw error
  }

  const profile = input.role === 'farmer'
    ? await FarmerProfile.findOne({ user: user._id }).lean()
    : await BuyerProfile.findOne({ user: user._id }).lean()

  return {
    user: safeUser(user),
    profile,
    token: createToken(user),
  }
}

export async function loginUser(emailValue, password) {
  const email = normalizeEmail(emailValue)
  const user = await User.findOne({ email }).select('+passwordHash')

  if (!user) {
    throw new AppError('Invalid email or password', 401)
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash)
  if (!passwordMatches) {
    throw new AppError('Invalid email or password', 401)
  }

  if (user.accountStatus !== 'active') {
    throw new AppError('Account is not active', 403)
  }

  return {
    user: safeUser(user),
    token: createToken(user),
  }
}

export async function getUserProfile(userId) {
  const user = await User.findById(userId)
  if (!user) throw new AppError('User not found', 404)

  let profile = null
  if (user.role === 'farmer') {
    profile = await FarmerProfile.findOne({ user: user._id }).lean()
  } else if (user.role === 'buyer') {
    profile = await BuyerProfile.findOne({ user: user._id }).lean()
  }

  return { user: safeUser(user), profile }
}

export async function updateUserProfile(userId, input) {
  const user = await User.findById(userId)
  if (!user) throw new AppError('User not found', 404)

  const allowedAccountFields = ['name', 'email', 'phone']
  for (const field of allowedAccountFields) {
    if (input[field] !== undefined) {
      if (field === 'email') user.email = normalizeEmail(input[field])
      else if (field === 'phone') user.phone = normalizePhone(input[field])
      else user[field] = sanitizeString(input[field])
    }
  }

  if (input.password !== undefined) {
    if (typeof input.password !== 'string'
      || input.password.length < 8
      || input.password.length > 128) {
      throw new AppError('Password must be between 8 and 128 characters', 400)
    }
    user.passwordHash = await bcrypt.hash(input.password, env.bcryptRounds)
  }

  try {
    await user.save()
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError('An account with that email or phone already exists', 409)
    }
    throw error
  }

  if (input.profile !== undefined) {
    if (user.role === 'farmer') {
      await FarmerProfile.findOneAndUpdate(
        { user: user._id },
        { $set: input.profile },
        { new: true, runValidators: true },
      )
    } else if (user.role === 'buyer') {
      await BuyerProfile.findOneAndUpdate(
        { user: user._id },
        { $set: input.profile },
        { new: true, runValidators: true },
      )
    }
  }

  return getUserProfile(user._id)
}

export { safeUser }
