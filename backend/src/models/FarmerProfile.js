import mongoose from 'mongoose'

const { Schema } = mongoose

const farmerProfileSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  farmName: {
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
  farmSize: {
    value: { type: Number, min: 0 },
    unit: { type: String, enum: ['acre', 'hectare'] },
  },
  cropsGrown: [{
    type: Schema.Types.ObjectId,
    ref: 'Crop',
  }],
  irrigationTypes: [{
    type: String,
    enum: ['rain_fed', 'canal', 'borewell', 'drip', 'sprinkler', 'other'],
  }],
  isOrganic: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
})

farmerProfileSchema.index({ district: 1, state: 1 })

export default mongoose.models.FarmerProfile
  || mongoose.model('FarmerProfile', farmerProfileSchema)
