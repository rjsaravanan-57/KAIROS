import mongoose from 'mongoose'

const { Schema } = mongoose

const notificationSchema = new Schema({
  recipient: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  type: {
    type: String,
    required: true,
    enum: ['order', 'listing', 'payment', 'negotiation', 'purchase_request', 'account', 'system'],
  },
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 160,
  },
  message: {
    type: String,
    required: true,
    trim: true,
    maxlength: 2000,
  },
  isRead: {
    type: Boolean,
    default: false,
    required: true,
  },
  relatedEntityModel: {
    type: String,
    enum: ['User', 'Crop', 'CropListing', 'Order', 'Transaction', 'PurchaseRequest', 'Negotiation'],
  },
  relatedEntity: {
    type: Schema.Types.ObjectId,
    refPath: 'relatedEntityModel',
  },
}, {
  timestamps: true,
})

notificationSchema.index({ recipient: 1, isRead: 1, createdAt: -1 })
notificationSchema.index({ recipient: 1, createdAt: -1 })

notificationSchema.pre('validate', function () {
  if (Boolean(this.relatedEntity) !== Boolean(this.relatedEntityModel)) {
    this.invalidate('relatedEntity', 'Related entity ID and model must be provided together')
  }
})

export default mongoose.models.Notification
  || mongoose.model('Notification', notificationSchema)
