import mongoose from 'mongoose'
import { sanitizeString } from './authValidation.js'

const protectedFields = new Set([
  'role',
  'accountStatus',
  'verificationStatus',
  'password',
  'passwordHash',
  'user',
  '_id',
  'id',
  '__v',
  'createdAt',
  'updatedAt',
])

const farmerFields = new Set([
  'farmName',
  'location',
  'district',
  'state',
  'farmSize',
  'cropsGrown',
  'irrigationTypes',
  'isOrganic',
])

const buyerFields = new Set([
  'businessName',
  'buyerType',
  'location',
  'district',
  'state',
  'preferredCrops',
  'preferredUnits',
  'preferredDeliveryLocations',
])

const irrigationTypes = ['rain_fed', 'canal', 'borewell', 'drip', 'sprinkler', 'other']
const units = ['kg', 'quintal', 'tonne', 'piece', 'dozen', 'bunch', 'bag', 'bale']
const buyerTypes = ['individual', 'retailer', 'wholesaler', 'processor', 'exporter', 'institution', 'other']
const fieldLimits = {
  farmName: 160,
  businessName: 160,
  location: 240,
  district: 100,
  state: 100,
}

function failure(message, protectedField = false) {
  return { message, protectedField }
}

function validateString(value, field, { required = false } = {}) {
  if (typeof value !== 'string') return `${field} must be a string`
  const normalized = sanitizeString(value)
  if (required && !normalized) return `${field} cannot be empty`
  if (normalized.length > fieldLimits[field]) {
    return `${field} must be no more than ${fieldLimits[field]} characters`
  }
  return null
}

function validateStringArray(value, field, allowedValues) {
  if (!Array.isArray(value)) return `${field} must be an array`
  for (const item of value) {
    if (typeof item !== 'string') return `${field} must contain only strings`
    if (allowedValues && !allowedValues.includes(item)) {
      return `${field} contains an unsupported value`
    }
    if (!allowedValues && sanitizeString(item).length > 240) {
      return `${field} entries must be no more than 240 characters`
    }
  }
  return null
}

function validateObjectIdArray(value, field) {
  if (!Array.isArray(value)) return `${field} must be an array`
  if (value.some((item) => typeof item !== 'string' || !mongoose.Types.ObjectId.isValid(item))) {
    return `${field} must contain valid crop identifiers`
  }
  return null
}

function validateFarmSize(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return 'farmSize must be an object'
  }
  for (const key of Object.keys(value)) {
    if (!['value', 'unit'].includes(key)) return `farmSize.${key} cannot be changed`
  }
  if (Object.keys(value).length === 0) return 'farmSize must include a value or unit'
  if (value.value !== undefined
    && (typeof value.value !== 'number' || !Number.isFinite(value.value) || value.value < 0)) {
    return 'farmSize.value must be a non-negative number'
  }
  if (value.unit !== undefined && !['acre', 'hectare'].includes(value.unit)) {
    return 'farmSize.unit must be acre or hectare'
  }
  return null
}

function validateUpdate(body, allowedFields, kind) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return failure('Update data is required')
  }

  const keys = Object.keys(body)
  for (const field of keys) {
    if (protectedFields.has(field)) {
      return failure(`${field} cannot be changed by the user`, true)
    }
  }
  if (keys.length === 0) return failure('At least one profile field is required')
  for (const field of keys) {
    if (!allowedFields.has(field)) return failure(`${field} is not a permitted profile field`)
  }

  const data = { ...body }
  for (const [field, value] of Object.entries(data)) {
    let error = null
    if (field === 'farmSize') {
      error = validateFarmSize(value)
    } else if (['cropsGrown', 'preferredCrops'].includes(field)) {
      error = validateObjectIdArray(value, field)
    } else if (field === 'irrigationTypes') {
      error = validateStringArray(value, field, irrigationTypes)
    } else if (field === 'preferredUnits') {
      error = validateStringArray(value, field, units)
    } else if (field === 'preferredDeliveryLocations') {
      error = validateStringArray(value, field)
    } else if (field === 'buyerType') {
      if (!buyerTypes.includes(value)) error = 'buyerType is not supported'
    } else if (field === 'isOrganic') {
      if (typeof value !== 'boolean') error = 'isOrganic must be a boolean'
    } else {
      error = validateString(value, field, {
        required: ['farmName', 'businessName', 'location', 'district', 'state'].includes(field)
          && (kind === 'farmer' || ['businessName', 'location'].includes(field)),
      })
    }
    if (error) return failure(error)
    if (typeof value === 'string') data[field] = sanitizeString(value)
    if (field === 'preferredDeliveryLocations') {
      data[field] = value.map((location) => sanitizeString(location))
    }
  }

  return { data }
}

export function validateFarmerProfileUpdate(body) {
  return validateUpdate(body, farmerFields, 'farmer')
}

export function validateBuyerProfileUpdate(body) {
  return validateUpdate(body, buyerFields, 'buyer')
}
