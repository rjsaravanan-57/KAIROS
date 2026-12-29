import mongoose from 'mongoose'
import { isNonNegativeDecimal } from './schemaValidators.js'

const { Schema } = mongoose

const purchaseRequestSchema = new Schema({
  buyer: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  crop: {
    type: Schema.Types.ObjectId,
    ref: 'Crop',
    required: true,
  },
  requiredQuantity: {
    type: Number,
    required: true,
    validate: {
      validator: (value) => Number.isFinite(value) && value > 0,
      message: 'Required quantity must be greater than zero',
    },
  },
  unit: {
    type: String,
    required: true,
    enum: ['kg', 'quintal', 'tonne', 'piece', 'dozen', 'bunch', 'bag', 'bale'],
  },
  expectedPrice: {
    type: Schema.Types.Decimal128,
    validate: {
      validator: (value) => value == null || isNonNegativeDecimal(value),
      message: 'Expected price must be a non-negative decimal',
    },
  },
  currency: {
    type: String,
    required: true,
    uppercase: true,
    trim: true,
    default: 'INR',
    match: /^[A-Z]{3}$/,
  },
  qualityRequirements: {
    type: String,
    trim: true,
    maxlength: 2000,
  },
  location: {
    type: String,
    required: true,
    trim: true,
    maxlength: 240,
  },
  district: {
    type: String,
    trim: true,
    maxlength: 100,
  },
  state: {
    type: String,
    trim: true,
    default: 'Tamil Nadu',
    maxlength: 100,
  },
  neededBy: Date,
  status: {
    type: String,
    required: true,
    enum: ['open', 'matched', 'fulfilled', 'cancelled', 'expired'],
    default: 'open',
  },
}, {
  timestamps: true,
})

purchaseRequestSchema.index({ buyer: 1, status: 1, createdAt: -1 })
purchaseRequestSchema.index({ crop: 1, status: 1, district: 1, state: 1, createdAt: -1 })
purchaseRequestSchema.index({ status: 1, neededBy: 1 })

export default mongoose.models.PurchaseRequest
  || mongoose.model('PurchaseRequest', purchaseRequestSchema)
