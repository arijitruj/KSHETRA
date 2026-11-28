const Itinerary = require('../models/Itinerary');
const State = require('../models/State');
const City = require('../models/City');

// @desc    Get curated itineraries (publicly accessible, filterable by state or city)
// @route   GET /api/itineraries/curated
// @access  Public
const getCuratedItineraries = async (req, res, next) => {
  try {
    const { state, city } = req.query;
    let query = {};

    if (state) {
      if (state.match(/^[0-9a-fA-F]{24}$/)) {
        query.state = state;
      } else {
        const stateDoc = await State.findOne({ slug: state });
        if (stateDoc) {
          query.state = stateDoc._id;
        }
      }
    }

    if (city) {
      if (city.match(/^[0-9a-fA-F]{24}$/)) {
        query.city = city;
      } else {
        const cityDoc = await City.findOne({ slug: city });
        if (cityDoc) {
          query.city = cityDoc._id;
        }
      }
    }

    const itineraries = await Itinerary.find(query)
      .populate('state', 'name slug heroImage region')
      .populate('city', 'name slug heroImage')
      .populate({
        path: 'destinations.destination',
        populate: { path: 'category', select: 'name slug icon' }
      })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: itineraries.length,
      data: itineraries
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new itinerary
// @route   POST /api/itineraries
// @access  Private
const createItinerary = async (req, res, next) => {
  try {
    const {
      title,
      city,
      destinations,
      travelMode,
      startingPoint,
      routeSummary
    } = req.body;

    if (!title || !destinations || destinations.length === 0) {
      res.status(400);
      throw new Error('Please provide title and at least one destination');
    }

    // Normalize destinations array to ensure destination ID is extracted cleanly
    const formattedDestinations = destinations.map((item, idx) => {
      let destId = item.destination?._id || item.destination || item._id || item.id || item;
      return {
        destination: destId,
        order: item.order || idx + 1,
        customNotes: item.customNotes || ''
      };
    });

    const itinerary = await Itinerary.create({
      user: req.user._id,
      title,
      state: req.body.state || destinations[0]?.state?._id || destinations[0]?.state,
      city: city || destinations[0]?.city?._id || destinations[0]?.city,
      destinations: formattedDestinations,
      travelMode: travelMode || 'driving',
      startingPoint: startingPoint || {},
      routeSummary: routeSummary || {}
    });

    const populated = await Itinerary.findById(itinerary._id)
      .populate('state', 'name slug heroImage')
      .populate('city', 'name slug heroImage')
      .populate('destinations.destination', 'name slug address location heroImage category specialty recommendedDuration');

    res.status(201).json({
      success: true,
      data: populated
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all saved itineraries for current user
// @route   GET /api/itineraries/my
// @access  Private
const getMyItineraries = async (req, res, next) => {
  try {
    const itineraries = await Itinerary.find({ user: req.user._id })
      .populate('state', 'name slug heroImage')
      .populate('city', 'name slug heroImage')
      .populate('destinations.destination', 'name slug address heroImage location category')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: itineraries.length,
      data: itineraries
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single itinerary by ID
// @route   GET /api/itineraries/:id
// @access  Private
const getItineraryById = async (req, res, next) => {
  try {
    const itinerary = await Itinerary.findById(req.params.id)
      .populate('state', 'name slug heroImage coordinates')
      .populate('city', 'name slug heroImage coordinates')
      .populate({
        path: 'destinations.destination',
        populate: { path: 'category', select: 'name slug icon' }
      });

    if (!itinerary) {
      res.status(404);
      throw new Error('Itinerary not found');
    }

    // Ownership check
    if (itinerary.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Not authorized to access this itinerary');
    }

    res.json({
      success: true,
      data: itinerary
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update an itinerary
// @route   PUT /api/itineraries/:id
// @access  Private
const updateItinerary = async (req, res, next) => {
  try {
    const itinerary = await Itinerary.findById(req.params.id);

    if (!itinerary) {
      res.status(404);
      throw new Error('Itinerary not found');
    }

    // Ownership check
    if (itinerary.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Not authorized to update this itinerary');
    }

    const {
      title,
      destinations,
      travelMode,
      startingPoint,
      routeSummary
    } = req.body;

    if (title) itinerary.title = title;
    if (destinations) {
      itinerary.destinations = destinations.map((item, idx) => ({
        destination: item.destination?._id || item.destination || item._id || item.id || item,
        order: item.order || idx + 1,
        customNotes: item.customNotes || ''
      }));
    }
    if (travelMode) itinerary.travelMode = travelMode;
    if (startingPoint) itinerary.startingPoint = startingPoint;
    if (routeSummary) itinerary.routeSummary = routeSummary;

    const updated = await itinerary.save();
    const populated = await Itinerary.findById(updated._id)
      .populate('city', 'name slug heroImage')
      .populate('destinations.destination');

    res.json({
      success: true,
      data: populated
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an itinerary
// @route   DELETE /api/itineraries/:id
// @access  Private
const deleteItinerary = async (req, res, next) => {
  try {
    const itinerary = await Itinerary.findById(req.params.id);

    if (!itinerary) {
      res.status(404);
      throw new Error('Itinerary not found');
    }

    // Ownership check
    if (itinerary.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Not authorized to delete this itinerary');
    }

    await itinerary.deleteOne();

    res.json({
      success: true,
      message: 'Itinerary removed successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createItinerary,
  getMyItineraries,
  getItineraryById,
  updateItinerary,
  deleteItinerary,
  getCuratedItineraries
};
