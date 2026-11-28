const { culturalThemes } = require('../seed/culturalData');

// @desc    Get comparative cultural heritage matrix across Indian regions
// @route   GET /api/culture
// @access  Public
const getCulturalThemes = async (req, res, next) => {
  try {
    res.json({
      success: true,
      count: culturalThemes.length,
      data: culturalThemes
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCulturalThemes
};

