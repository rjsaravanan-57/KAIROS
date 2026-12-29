import mongoose from 'mongoose'
import { compareDecimalValues, isNonNegativeDecimal } from './schemaValidators.js'

const { Schema } = mongoose

const nonNegativeDecimalValidator = {
  validator: (value) => value == null || isNonNegativeDecimal(value),
  message: 'Price must be a non-negative decimal',
}

const marketPriceSchema = new Schema({
  crop: {
    type: Schema.Types.ObjectId,
    ref: 'Crop',
    required: true,
  },
  marketName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 160,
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
  minimumPrice: {
    type: Schema.Types.Decimal128,
    required: true,
    validate: nonNegativeDecimalValidator,
  },
  maximumPrice: {
    type: Schema.Types.Decimal128,
    required: true,
    validate: [{
      validator: nonNegativeDecimalValidator.validator,
      message: nonNegativeDecimalValidator.message,
    }, {
      validator: function (value) {
        if (value == null || this.minimumPrice == null) return true
        const comparison = compareDecimalValues(value, this.minimumPrice)
        return comparison !== null && comparison >= 0
      },
      message: 'Maximum price must be greater than or equal to minimum price',
    }],
  },
  modalPrice: {
    type: Schema.Types.Decimal128,
    required: true,
    validate: [{
      validator: nonNegativeDecimalValidator.validator,
      message: nonNegativeDecimalValidator.message,
    }, {
      validator: function (value) {
        if (value == null || this.minimumPrice == null || this.maximumPrice == null) return true
        const minimumComparison = compareDecimalValues(value, this.minimumPrice)
        const maximumComparison = compareDecimalValues(value, this.maximumPrice)
        return minimumComparison !== null && maximumComparison !== null
          && minimumComparison >= 0 && maximumComparison <= 0
      },
      message: 'Modal price must be between minimum and maximum prices',
    }],
  },
  currency: {
    type: String,
    required: true,
    uppercase: true,
    trim: true,
    default: 'INR',
    match: /^[A-Z]{3}$/,
  },
  unit: {
    type: String,
    required: true,
    enum: ['kg', 'quintal', 'tonne', 'piece', 'dozen', 'bunch', 'bag', 'bale'],
  },
  source: {
    type: String,
    required: true,
    trim: true,
    maxlength: 160,
  },
  observedAt: {
    type: Date,
    required: true,
    default: Date.now,
  },
}, {
  timestamps: true,
})

marketPriceSchema.index({ crop: 1, marketName: 1, unit: 1, observedAt: -1 })
marketPriceSchema.index({ crop: 1, district: 1, state: 1, observedAt: -1 })

export default mongoose.models.MarketPrice
  || mongoose.model('MarketPrice', marketPriceSchema)
