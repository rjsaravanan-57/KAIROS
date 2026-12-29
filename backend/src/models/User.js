import mongoose from 'mongoose'

const { Schema } = mongoose

const userSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 120,
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    maxlength: 254,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  phone: {
    type: String,
    required: true,
    trim: true,
    set: (value) => typeof value === 'string'
      ? value.replace(/[\s().-]/g, '')
      : value,
    match: /^\+?[1-9]\d{7,14}$/,
  },
  passwordHash: {
    type: String,
    required: true,
    select: false,
    minlength: 20,
    maxlength: 255,
  },
  role: {
    type: String,
    required: true,
    enum: ['farmer', 'buyer', 'admin'],
  },
  accountStatus: {
    type: String,
    enum: ['active', 'pending', 'suspended', 'deactivated'],
    default: 'pending',
    required: true,
  },
  verificationStatus: {
    type: String,
    enum: ['unverified', 'pending', 'verified', 'rejected'],
    default: 'unverified',
    required: true,
  },
}, {
  timestamps: true,
})

userSchema.index({ email: 1 }, { unique: true })
userSchema.index({ phone: 1 }, { unique: true })
userSchema.index({ role: 1, accountStatus: 1 })

export default mongoose.models.User || mongoose.model('User', userSchema)
