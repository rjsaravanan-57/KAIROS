import mongoose from 'mongoose'

const { Schema } = mongoose

const buyerProfileSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  businessName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 160,
  },
  buyerType: {
    type: String,
    required: true,
    enum: ['individual', 'retailer', 'wholesaler', 'processor', 'exporter', 'institution', 'other'],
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
  preferredCrops: [{
    type: Schema.Types.ObjectId,
    ref: 'Crop',
  }],
  preferredUnits: [{
    type: String,
    enum: ['kg', 'quintal', 'tonne', 'piece', 'dozen', 'bunch', 'bag', 'bale'],
  }],
  preferredDeliveryLocations: [{
    type: String,
    trim: true,
    maxlength: 240,
  }],
}, {
  timestamps: true,
})

buyerProfileSchema.index({ district: 1, state: 1 })

export default mongoose.models.BuyerProfile
  || mongoose.model('BuyerProfile', buyerProfileSchema)
