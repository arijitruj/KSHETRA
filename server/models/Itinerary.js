const mongoose = require('mongoose');

const itinerarySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required']
    },
    title: {
      type: String,
      required: [true, 'Itinerary title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters']
    },
    state: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'State'
    },
    city: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'City'
    },
    destinations: [
      {
        destination: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Destination',
          required: true
        },
        order: {
          type: Number,
          required: true
        },
        customNotes: {
          type: String,
          trim: true
        }
      }
    ],
    travelMode: {
      type: String,
      enum: ['driving', 'walking'],
      default: 'driving'
    },
    startingPoint: {
      name: {
        type: String,
        default: 'First Destination'
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        default: []
      }
    },
    routeSummary: {
      totalDistanceKm: {
        type: Number,
        default: 0
      },
      totalDurationMin: {
        type: Number,
        default: 0
      },
      isRoadDistance: {
        type: Boolean,
        default: false
      },
      polylineCoordinates: [
        {
          type: [Number] // array of [latitude, longitude] or [longitude, latitude] for map rendering
        }
      ]
    }
  },
  {
    timestamps: true
  }
);

// Index for fetching a user's itineraries quickly sorted by creation date
itinerarySchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Itinerary', itinerarySchema);

