const mongoose = require('mongoose');

const stateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'State name is required'],
      unique: true,
      trim: true
    },
    slug: {
      type: String,
      required: [true, 'State slug is required'],
      unique: true,
      lowercase: true,
      trim: true
    },
    abbr: {
      type: String,
      trim: true,
      uppercase: true
    },
    type: {
      type: String,
      enum: ['state', 'union-territory'],
      default: 'state'
    },
    region: {
      type: String,
      enum: ['Northern', 'Southern', 'Eastern', 'Western', 'Central', 'North-East', 'Islands', 'North-Eastern', 'North-East'],
      default: 'Northern'
    },
    capital: {
      type: String,
      trim: true
    },
    tagline: {
      type: String,
      trim: true
    },
    overview: {
      type: String,
      required: true,
      trim: true
    },
    geography: {
      terrain: { type: String, trim: true },
      climate: { type: String, trim: true },
      rivers: [{ type: String, trim: true }]
    },
    history: {
      summary: { type: String, trim: true },
      keyEras: [
        {
          era: { type: String, trim: true },
          description: { type: String, trim: true }
        }
      ]
    },
    culture: {
      cuisine: [{ type: String, trim: true }],
      festivals: [{ type: String, trim: true }],
      danceForms: [{ type: String, trim: true }],
      artAndCrafts: [{ type: String, trim: true }]
    },
    bestTimeToVisit: {
      type: String,
      trim: true
    },
    coordinates: {
      latitude: { type: Number, required: true },
      longitude: { type: Number, required: true }
    },
    heroImage: {
      type: String,
      trim: true
    },
    galleryImages: [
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

module.exports = mongoose.model('State', stateSchema);

