import mongoose from 'mongoose'
import { isNonNegativeDecimal } from './schemaValidators.js'

const { Schema } = mongoose

const currencyValidator = {
  validator: (value) => /^[A-Z]{3}$/.test(value),
  message: 'Currency must be a three-letter uppercase code',
}

const nonNegativeDecimalValidator = {
  validator: (value) => value == null || isNonNegativeDecimal(value),
  message: 'Price must be a non-negative decimal',
}

const orderSchema = new Schema({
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
  cropListing: {
    type: Schema.Types.ObjectId,
    ref: 'CropListing',
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    validate: {
      validator: (value) => Number.isFinite(value) && value > 0,
      message: 'Order quantity must be greater than zero',
    },
  },
  unit: {
    type: String,
    required: true,
    enum: ['kg', 'quintal', 'tonne', 'piece', 'dozen', 'bunch', 'bag', 'bale'],
  },
  agreedUnitPrice: {
    type: Schema.Types.Decimal128,
    required: true,
    validate: nonNegativeDecimalValidator,
  },
  totalPrice: {
    type: Schema.Types.Decimal128,
    required: true,
    validate: nonNegativeDecimalValidator,
  },
  currency: {
    type: String,
    required: true,
    uppercase: true,
    trim: true,
    default: 'INR',
    validate: currencyValidator,
  },
  status: {
    type: String,
    required: true,
    enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'completed', 'cancelled', 'rejected'],
    default: 'pending',
  },
  deliveryDetails: {
    address: { type: String, trim: true, maxlength: 500 },
    district: { type: String, trim: true, maxlength: 100 },
    state: { type: String, trim: true, maxlength: 100 },
    postalCode: { type: String, trim: true, maxlength: 20 },
    carrier: { type: String, trim: true, maxlength: 120 },
    trackingReference: { type: String, trim: true, maxlength: 160 },
  },
  confirmedAt: Date,
  shippedAt: Date,
  deliveredAt: Date,
  completedAt: Date,
  cancelledAt: Date,
}, {
  timestamps: true,
})

orderSchema.index({ buyer: 1, status: 1, createdAt: -1 })
orderSchema.index({ farmer: 1, status: 1, createdAt: -1 })
orderSchema.index({ cropListing: 1, status: 1 })

export default mongoose.models.Order || mongoose.model('Order', orderSchema)
