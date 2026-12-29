import mongoose from 'mongoose'

const { Schema } = mongoose

export const TAMIL_NADU_CROP_CATALOG = Object.freeze([
  Object.freeze({ nameEnglish: 'Rice', nameTamilTransliterated: 'Arisi', category: 'cereals', supportedUnits: ['kg', 'quintal', 'tonne', 'bag'] }),
  Object.freeze({ nameEnglish: 'Wheat', nameTamilTransliterated: 'Godhumai', category: 'cereals', supportedUnits: ['kg', 'quintal', 'tonne', 'bag'] }),
  Object.freeze({ nameEnglish: 'Sorghum', nameTamilTransliterated: 'Cholam', category: 'cereals', supportedUnits: ['kg', 'quintal', 'tonne', 'bag'] }),
  Object.freeze({ nameEnglish: 'Pearl Millet', nameTamilTransliterated: 'Kambu', category: 'millets', supportedUnits: ['kg', 'quintal', 'tonne', 'bag'] }),
  Object.freeze({ nameEnglish: 'Finger Millet', nameTamilTransliterated: 'Ragi', category: 'millets', supportedUnits: ['kg', 'quintal', 'tonne', 'bag'] }),
  Object.freeze({ nameEnglish: 'Foxtail Millet', nameTamilTransliterated: 'Thinai', category: 'millets', supportedUnits: ['kg', 'quintal', 'tonne', 'bag'] }),
  Object.freeze({ nameEnglish: 'Kodo Millet', nameTamilTransliterated: 'Varagu', category: 'millets', supportedUnits: ['kg', 'quintal', 'tonne', 'bag'] }),
  Object.freeze({ nameEnglish: 'Sugarcane', nameTamilTransliterated: 'Karumbu', category: 'cash_crops', supportedUnits: ['kg', 'tonne'] }),
  Object.freeze({ nameEnglish: 'Turmeric', nameTamilTransliterated: 'Manjal', category: 'spices', supportedUnits: ['kg', 'quintal', 'bag'] }),
  Object.freeze({ nameEnglish: 'Cotton', nameTamilTransliterated: 'Paruthi', category: 'cash_crops', supportedUnits: ['kg', 'quintal', 'tonne', 'bale'] }),
  Object.freeze({ nameEnglish: 'Coconut', nameTamilTransliterated: 'Thengai', category: 'plantation', supportedUnits: ['piece', 'dozen', 'bag'] }),
  Object.freeze({ nameEnglish: 'Banana', nameTamilTransliterated: 'Vaazhai', category: 'fruits', supportedUnits: ['kg', 'dozen', 'bunch'] }),
])

const cropSchema = new Schema({
  nameEnglish: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    maxlength: 100,
  },
  nameTamilTransliterated: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    maxlength: 100,
  },
  category: {
    type: String,
    required: true,
    enum: ['cereals', 'millets', 'pulses', 'oilseeds', 'cash_crops', 'spices', 'plantation', 'fruits', 'vegetables', 'other'],
  },
  description: {
    type: String,
    trim: true,
    maxlength: 1000,
  },
  supportedUnits: {
    type: [{
      type: String,
      enum: ['kg', 'quintal', 'tonne', 'piece', 'dozen', 'bunch', 'bag', 'bale'],
    }],
    required: true,
    validate: {
      validator: (units) => units.length > 0,
      message: 'At least one supported unit is required',
    },
  },
  isActive: {
    type: Boolean,
    default: true,
    required: true,
  },
}, {
  timestamps: true,
})

cropSchema.index({ nameEnglish: 1 }, { unique: true })
cropSchema.index({ nameTamilTransliterated: 1 }, { unique: true })
cropSchema.index({ category: 1, isActive: 1 })

export default mongoose.models.Crop || mongoose.model('Crop', cropSchema)
