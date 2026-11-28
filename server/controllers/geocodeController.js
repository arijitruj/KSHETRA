const axios = require('axios');
const Destination = require('../models/Destination');
const City = require('../models/City');

// @desc    Search locations across India using Geoapify (with local DB fallback)
// @route   GET /api/geocode/search
// @access  Public
const searchLocations = async (req, res, next) => {
  try {
    const { q, limit = 8 } = req.query;

    if (!q || q.trim().length === 0) {
      return res.json({ success: true, count: 0, data: [] });
    }

    const searchTerm = q.trim();
    const geoapifyKey = process.env.GEOAPIFY_API_KEY;

    // 1. If Geoapify key is configured, use Geoapify Geocoding API with India filter
    if (geoapifyKey && geoapifyKey.trim() !== '' && geoapifyKey !== 'your_geoapify_key_here') {
      try {
        const geoapifyUrl = `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(
          searchTerm
        )}&filter=countrycode:in&format=json&limit=${limit}&apiKey=${geoapifyKey.trim()}`;

        const response = await axios.get(geoapifyUrl, { timeout: 4000 });

        if (response.data && response.data.results && response.data.results.length > 0) {
          const results = response.data.results.map((item) => ({
            name: item.formatted || item.name || item.address_line1,
            city: item.city || item.county || item.state,
            state: item.state,
            country: item.country || 'India',
            coordinates: [item.lon, item.lat], // [lng, lat]
            category: item.category || 'Location',
            source: 'geoapify'
          }));

          return res.json({
            success: true,
            provider: 'geoapify',
            count: results.length,
            data: results
          });
        }
      } catch (geoErr) {
        console.warn('[Geocode] Geoapify search failed, falling back to local DB:', geoErr.message);
      }
    }

    // 2. Local Database Search fallback (Cities & Verified Destinations in MongoDB)
    const regex = new RegExp(searchTerm, 'i');

    const [dbCities, dbDestinations] = await Promise.all([
      City.find({ name: regex }).limit(4).populate('state', 'name').lean(),
      Destination.find({ name: regex }).limit(6).populate('city', 'name').populate('state', 'name').lean()
    ]);

    const localResults = [
      ...dbCities.map((c) => ({
        name: c.name,
        city: c.name,
        state: c.state?.name || '',
        country: 'India',
        coordinates: [c.coordinates?.longitude, c.coordinates?.latitude],
        category: 'City',
        slug: c.slug,
        source: 'database_city'
      })),
      ...dbDestinations.map((d) => ({
        name: d.name,
        city: d.city?.name || '',
        state: d.state?.name || '',
        country: 'India',
        coordinates: d.location?.coordinates || [0, 0],
        category: 'Destination',
        slug: d.slug,
        source: 'database_destination'
      }))
    ];

    res.json({
      success: true,
      provider: 'mongodb_local',
      count: localResults.length,
      data: localResults.slice(0, Number(limit))
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  searchLocations
};

