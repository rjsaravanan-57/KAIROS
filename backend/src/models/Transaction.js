import mongoose from 'mongoose'
import { isPositiveDecimal } from './schemaValidators.js'

const { Schema } = mongoose

const transactionSchema = new Schema({
  order: {
    type: Schema.Types.ObjectId,
    ref: 'Order',
    required: true,
  },
  payer: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  payee: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  type: {
    type: String,
    required: true,
    enum: ['payment', 'refund'],
    default: 'payment',
  },
  relatedTransaction: {
    type: Schema.Types.ObjectId,
    ref: 'Transaction',
  },
  amount: {
    type: Schema.Types.Decimal128,
    required: true,
    validate: {
      validator: (value) => isPositiveDecimal(value),
      message: 'Transaction amount must be greater than zero',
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
  paymentMethod: {
    type: String,
    required: true,
    enum: ['cash', 'bank_transfer', 'card', 'upi', 'wallet', 'other'],
  },
  status: {
    type: String,
    required: true,
    enum: ['pending', 'processing', 'succeeded', 'failed', 'cancelled', 'refunded', 'partially_refunded'],
    default: 'pending',
  },
  paymentProvider: {
    type: String,
    trim: true,
    maxlength: 100,
  },
  externalProviderReference: {
    type: String,
    trim: true,
    maxlength: 200,
  },
  idempotencyKey: {
    type: String,
    trim: true,
    maxlength: 200,
  },
  processedAt: Date,
}, {
  timestamps: true,
})

transactionSchema.index({ order: 1, createdAt: -1 })
transactionSchema.index({ payer: 1, createdAt: -1 })
transactionSchema.index({ payee: 1, createdAt: -1 })
transactionSchema.index({ paymentProvider: 1, externalProviderReference: 1 })
transactionSchema.index(
  { idempotencyKey: 1 },
  { unique: true, sparse: true },
)

transactionSchema.pre('validate', function () {
  if (this.type === 'refund' && !this.relatedTransaction) {
    this.invalidate('relatedTransaction', 'A refund must reference its original transaction')
  }
})

export default mongoose.models.Transaction
  || mongoose.model('Transaction', transactionSchema)
