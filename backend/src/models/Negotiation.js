import mongoose from 'mongoose'
import { isNonNegativeDecimal } from './schemaValidators.js'

const { Schema } = mongoose

const offerSchema = new Schema({
  offeredBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  offeredByRole: {
    type: String,
    required: true,
    enum: ['buyer', 'farmer'],
  },
  type: {
    type: String,
    required: true,
    enum: ['offer', 'counteroffer'],
  },
  amount: {
    type: Schema.Types.Decimal128,
    required: true,
    validate: {
      validator: (value) => value != null && isNonNegativeDecimal(value),
      message: 'Offer amount must be non-negative',
    },
  },
  quantity: {
    type: Number,
    required: true,
    validate: {
      validator: (value) => Number.isFinite(value) && value > 0,
      message: 'Offer quantity must be greater than zero',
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
  message: {
    type: String,
    trim: true,
    maxlength: 1000,
  },
  offeredAt: {
    type: Date,
    required: true,
    default: Date.now,
  },
}, {
  _id: true,
})

const negotiationSchema = new Schema({
  purchaseRequest: {
    type: Schema.Types.ObjectId,
    ref: 'PurchaseRequest',
  },
  cropListing: {
    type: Schema.Types.ObjectId,
    ref: 'CropListing',
  },
  buyer: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  farmer: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  offers: {
    type: [offerSchema],
    required: true,
    default: [],
    validate: {
      validator: (offers) => offers.length > 0,
      message: 'A negotiation must contain at least one offer',
    },
  },
  status: {
    type: String,
    required: true,
    enum: ['active', 'accepted', 'rejected', 'withdrawn', 'expired'],
    default: 'active',
  },
  expiresAt: Date,
  acceptedAt: Date,
  closedAt: Date,
}, {
  timestamps: true,
})

negotiationSchema.pre('validate', function () {
  if (!this.purchaseRequest && !this.cropListing) {
    this.invalidate('purchaseRequest', 'A purchase request or crop listing is required')
  }
})

negotiationSchema.index({ purchaseRequest: 1, status: 1, createdAt: -1 })
negotiationSchema.index({ cropListing: 1, status: 1, createdAt: -1 })
negotiationSchema.index({ buyer: 1, status: 1, updatedAt: -1 })
negotiationSchema.index({ farmer: 1, status: 1, updatedAt: -1 })

export default mongoose.models.Negotiation
  || mongoose.model('Negotiation', negotiationSchema)
