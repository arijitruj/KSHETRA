const Destination = require('../models/Destination');
const City = require('../models/City');
const Category = require('../models/Category');
const State = require('../models/State');

// @desc    Get destinations with flexible filters
// @route   GET /api/destinations
// @access  Public
const getDestinations = async (req, res, next) => {
  try {
    const { city, state, category, search, limit = 50 } = req.query;
    const filter = {};

    // Filter by state (supports slug or ObjectId)
    if (state) {
      if (state.match(/^[0-9a-fA-F]{24}$/)) {
        filter.state = state;
      } else {
        const stateDoc = await State.findOne({ slug: state.toLowerCase() });
        if (stateDoc) {
          filter.state = stateDoc._id;
        } else {
          return res.json({ success: true, count: 0, data: [] });
        }
      }
    }

    // Filter by city (supports slug or ObjectId)
    if (city) {
      if (city.match(/^[0-9a-fA-F]{24}$/)) {
        filter.city = city;
      } else {
        const cityDoc = await City.findOne({ slug: city.toLowerCase() });
        if (cityDoc) {
          filter.city = cityDoc._id;
        } else {
          return res.json({ success: true, count: 0, data: [] });
        }
      }
    }

    // Filter by category (supports slug or ObjectId)
    if (category && category !== 'all') {
      if (category.match(/^[0-9a-fA-F]{24}$/)) {
        filter.category = category;
      } else {
        const catDoc = await Category.findOne({ slug: category.toLowerCase() });
        if (catDoc) {
          filter.category = catDoc._id;
        } else {
          return res.json({ success: true, count: 0, data: [] });
        }
      }
    }

    // Text search
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { specialty: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const destinations = await Destination.find(filter)
      .populate('city', 'name slug')
      .populate('state', 'name slug')
      .populate('category', 'name slug icon')
      .limit(Number(limit))
      .sort({ rating: -1, name: 1 });

    res.json({
      success: true,
      count: destinations.length,
      data: destinations
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single destination by slug
// @route   GET /api/destinations/:slug
// @access  Public
const getDestinationBySlug = async (req, res, next) => {
  try {
    const destination = await Destination.findOne({
      slug: req.params.slug.toLowerCase()
    })
      .populate('city', 'name slug coordinates')
      .populate('state', 'name slug')
      .populate('category', 'name slug icon');

    if (!destination) {
      res.status(404);
      throw new Error(`Destination '${req.params.slug}' not found`);
    }

    res.json({
      success: true,
      data: destination
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDestinations,
  getDestinationBySlug
};

