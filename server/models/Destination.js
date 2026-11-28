const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Destination name is required'],
      trim: true
    },
    slug: {
      type: String,
      required: [true, 'Destination slug is required'],
      unique: true,
      lowercase: true,
      trim: true
    },
    city: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'City',
      required: [true, 'City reference is required']
    },
    state: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'State',
      required: [true, 'State reference is required']
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category reference is required']
    },
    address: {
      type: String,
      required: [true, 'Address or location is required'],
      trim: true
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      // GeoJSON format: [longitude, latitude]
      coordinates: {
        type: [Number],
        required: true,
        validate: {
          validator: function (val) {
            return (
              Array.isArray(val) &&
              val.length === 2 &&
              val[0] >= -180 &&
              val[0] <= 180 &&
              val[1] >= -90 &&
              val[1] <= 90
            );
          },
          message: 'Coordinates must be valid [longitude, latitude]'
        }
      }
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true
    },
    specialty: {
      type: String,
      required: [true, 'Specialty or main attraction is required'],
      trim: true
    },
    priceRange: {
      type: String,
      default: 'Free',
      trim: true
    },
    openingHours: {
      type: String,
      default: 'Open all day',
      trim: true
    },
    openingHour: {
      type: Number, // 24-hr format hour, e.g. 10 for 10:00 AM
      default: 0
    },
    closingHour: {
      type: Number, // 24-hr format hour, e.g. 18 for 6:00 PM
      default: 24
    },
    closedDays: [
      {
        type: String,
        enum: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
      }
    ],
    recommendedDuration: {
      type: Number, // in minutes
      default: 60,
      min: [10, 'Duration must be at least 10 minutes']
    },
    heroImage: {
      type: String,
      required: [true, 'Hero photograph URL is required'],
      trim: true
    },
    galleryImages: [
      {
        type: String,
        trim: true
      }
    ],
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 4.5
    },
    tags: [
      {
        type: String,
        trim: true
      }
    ],
    isVerified: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

// Geospatial index for distance queries
destinationSchema.index({ location: '2dsphere' });
// Compound index for filtering destinations by city and category
destinationSchema.index({ city: 1, category: 1 });

module.exports = mongoose.model('Destination', destinationSchema);

