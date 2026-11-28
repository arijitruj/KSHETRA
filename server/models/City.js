const mongoose = require('mongoose');

const citySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'City name is required'],
      trim: true
    },
    slug: {
      type: String,
      required: [true, 'City slug is required'],
      unique: true,
      lowercase: true,
      trim: true
    },
    state: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'State',
      required: [true, 'Associated state is required']
    },
    tagline: {
      type: String,
      trim: true
    },
    overview: {
      type: String,
      required: [true, 'City overview is required'],
      trim: true
    },
    coordinates: {
      latitude: { type: Number, required: true },
      longitude: { type: Number, required: true },
      defaultZoom: { type: Number, default: 13 }
    },
    heroImage: {
      type: String,
      required: [true, 'City hero photograph is required'],
      trim: true
    },
    galleryImages: [
      {
        type: String,
        trim: true
      }
    ],
    highlights: [
      {
        type: String,
        trim: true
      }
    ],
    isFeatured: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

// Compound index for quick state-city lookups
citySchema.index({ state: 1, slug: 1 });

module.exports = mongoose.model('City', citySchema);

