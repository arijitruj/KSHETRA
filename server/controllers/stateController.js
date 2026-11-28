const State = require('../models/State');
const City = require('../models/City');

// @desc    Get all states
// @route   GET /api/states
// @access  Public
const getStates = async (req, res, next) => {
  try {
    const { region, featured } = req.query;
    const filter = {};

    if (region) {
      filter.region = region;
    }
    if (featured === 'true') {
      filter.isFeatured = true;
    }

    const states = await State.find(filter)
      .select('name slug abbr type region capital tagline heroImage isFeatured coordinates')
      .sort({ isFeatured: -1, name: 1 });

    res.json({
      success: true,
      count: states.length,
      data: states
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single state by slug with its cities
// @route   GET /api/states/:slug
// @access  Public
const getStateBySlug = async (req, res, next) => {
  try {
    const state = await State.findOne({ slug: req.params.slug.toLowerCase() });

    if (!state) {
      res.status(404);
      throw new Error(`State '${req.params.slug}' not found`);
    }

    const cities = await City.find({ state: state._id })
      .select('name slug tagline heroImage coordinates isFeatured')
      .sort({ isFeatured: -1, name: 1 });

    res.json({
      success: true,
      data: {
        ...state.toObject(),
        cities
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStates,
  getStateBySlug
};

