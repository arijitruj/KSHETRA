const City = require('../models/City');
const State = require('../models/State');
const Destination = require('../models/Destination');
const Category = require('../models/Category');

// @desc    Get all cities
// @route   GET /api/cities
// @access  Public
const getCities = async (req, res, next) => {
  try {
    const { stateSlug, featured } = req.query;
    const filter = {};

    if (stateSlug) {
      const state = await State.findOne({ slug: stateSlug.toLowerCase() });
      if (state) {
        filter.state = state._id;
      }
    }

    if (featured === 'true') {
      filter.isFeatured = true;
    }

    const cities = await City.find(filter)
      .populate('state', 'name slug abbr')
      .sort({ isFeatured: -1, name: 1 });

    res.json({
      success: true,
      count: cities.length,
      data: cities
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single city by slug
// @route   GET /api/cities/:slug
// @access  Public
const getCityBySlug = async (req, res, next) => {
  try {
    const city = await City.findOne({ slug: req.params.slug.toLowerCase() })
      .populate('state', 'name slug abbr region');

    if (!city) {
      res.status(404);
      throw new Error(`City '${req.params.slug}' not found`);
    }

    // Get count of destinations per category for this city
    const categoryCounts = await Destination.aggregate([
      { $match: { city: city._id } },
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);

    const allCategories = await Category.find().sort({ displayOrder: 1 });

    const categoriesWithCount = allCategories.map((cat) => {
      const match = categoryCounts.find(
        (c) => c._id.toString() === cat._id.toString()
      );
      return {
        _id: cat._id,
        name: cat.name,
        slug: cat.slug,
        icon: cat.icon,
        description: cat.description,
        count: match ? match.count : 0
      };
    });

    res.json({
      success: true,
      data: {
        ...city.toObject(),
        availableCategories: categoriesWithCount
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCities,
  getCityBySlug
};

