import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    provider: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    type: {
      type: String,
      enum: ['charging', 'repair', 'battery-swap', 'towing', 'puncture'],
      required: true
    },

    description: {
      type: String
    },

    price: {
      type: Number
    },
    priceUnit: {
      type: String,
      trim: true
    },

    phone: {
      type: String
    },

    address: {
      type: String
    },

    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },

      coordinates: {
        type: [Number],
        required: true
      }
    },

    isAvailable: {
      type: Boolean,
      default: true
    },

    rating: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

serviceSchema.index({ location: '2dsphere' });
export default mongoose.model('Service', serviceSchema);
 