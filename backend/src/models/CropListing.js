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

const cropListingSchema = new Schema({
  farmer: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  crop: {
    type: Schema.Types.ObjectId,
    ref: 'Crop',
    required: true,
  },
  grade: {
    type: String,
    trim: true,
    maxlength: 80,
  },
  quality: {
    type: String,
    trim: true,
    maxlength: 1000,
  },
  qualityTags: [{
    type: String,
    trim: true,
    maxlength: 40,
  }],
  availableQuantity: {
    type: Number,
    required: true,
    validate: {
      validator: (value) => Number.isFinite(value) && value > 0,
      message: 'Available quantity must be greater than zero',
    },
  },
  unit: {
    type: String,
    required: true,
    enum: ['kg', 'quintal', 'tonne', 'piece', 'dozen', 'bunch', 'bag', 'bale'],
  },
  askingPrice: {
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
  location: {
    type: String,
    required: true,
    trim: true,
    maxlength: 240,
  },
  district: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
  },
  state: {
    type: String,
    required: true,
    trim: true,
    default: 'Tamil Nadu',
    maxlength: 100,
  },
  images: {
    type: [{
      type: String,
      trim: true,
      maxlength: 2048,
    }],
    default: [],
    validate: {
      validator: (images) => images.length <= 10,
      message: 'A listing may include at most 10 images',
    },
  },
  availableFrom: {
    type: Date,
    default: Date.now,
  },
  availableUntil: {
    type: Date,
    validate: {
      validator: function (value) {
        return !value || !this.availableFrom || value >= this.availableFrom
      },
      message: 'Availability end must be on or after availability start',
    },
  },
  status: {
    type: String,
    required: true,
    enum: ['draft', 'active', 'reserved', 'sold', 'expired', 'archived'],
    default: 'draft',
  },
}, {
  timestamps: true,
})

cropListingSchema.index({ farmer: 1, status: 1, createdAt: -1 })
cropListingSchema.index({ crop: 1, status: 1, district: 1, state: 1, createdAt: -1 })
cropListingSchema.index({ status: 1, availableUntil: 1 })

export default mongoose.models.CropListing
  || mongoose.model('CropListing', cropListingSchema)
