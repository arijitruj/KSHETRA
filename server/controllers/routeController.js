const axios = require('axios');
const Destination = require('../models/Destination');
const { optimizeRoute } = require('../utils/optimizer');

/**
 * Fetch directions from OpenRouteService
 * @param {Array} coordinates [[lng, lat], [lng, lat], ...]
 * @param {string} profile 'driving-car' or 'foot-walking'
 * @param {string} apiKey OpenRouteService API Key
 */
async function fetchOpenRouteService(coordinates, profile, apiKey) {
  const url = `https://api.openrouteservice.org/v2/directions/${profile}/geojson`;
  const response = await axios.post(
    url,
    {
      coordinates: coordinates,
      instructions: false,
      preference: 'recommended'
    },
    {
      headers: {
        Authorization: apiKey,
        'Content-Type': 'application/json'
      },
      timeout: 6000
    }
  );

  if (response.data && response.data.features && response.data.features.length > 0) {
    const feature = response.data.features[0];
    const summary = feature.properties?.summary || {};
    // ORS returns [lng, lat] in GeoJSON coordinates. MapLibre accepts [lng, lat] directly!
    // For convenience in client, we return [lng, lat]
    return {
      coordinates: feature.geometry.coordinates, // Array of [lng, lat]
      distanceKm: parseFloat(((summary.distance || 0) / 1000).toFixed(2)),
      durationMin: Math.round((summary.duration || 0) / 60)
    };
  }
  throw new Error('No route returned by OpenRouteService');
}

/**
 * Fallback to OSRM if OpenRouteService key is not present or limit hit
 */
async function fetchOsrmRoute(coordinates, travelMode) {
  const coordString = coordinates.map((c) => `${c[0]},${c[1]}`).join(';');
  const profile = travelMode === 'walking' ? 'foot' : 'driving';
  const osrmUrl = `https://router.project-osrm.org/route/v1/${profile}/${coordString}?overview=full&geometries=geojson&steps=false`;

  const response = await axios.get(osrmUrl, { timeout: 4000 });
  if (response.data && response.data.routes && response.data.routes.length > 0) {
    const route = response.data.routes[0];
    return {
      coordinates: route.geometry.coordinates, // Array of [lng, lat]
      distanceKm: parseFloat((route.distance / 1000).toFixed(2)),
      durationMin: Math.round(route.duration / 60)
    };
  }
  throw new Error('No route returned by OSRM');
}

// @desc    Optimize visiting route for selected destinations
// @route   POST /api/routes/optimize
// @access  Public
const optimizeItineraryRoute = async (req, res, next) => {
  try {
    const { destinationIds, destinations: inlineDestinations, travelMode = 'driving', startId } = req.body;

    let destinationList = [];

    // If destination IDs provided, load them from database with full details
    if (destinationIds && Array.isArray(destinationIds) && destinationIds.length > 0) {
      destinationList = await Destination.find({ _id: { $in: destinationIds } })
        .populate('category', 'name slug icon')
        .populate('city', 'name slug')
        .lean();
    } else if (inlineDestinations && Array.isArray(inlineDestinations) && inlineDestinations.length > 0) {
      destinationList = inlineDestinations.map(d => (d.toObject ? d.toObject() : d));
    }

    if (destinationList.length === 0) {
      res.status(400);
      throw new Error('Please provide at least one destination to optimize');
    }

    // Determine startIndex if user specified a starting point
    let startIndex = 0;
    if (startId) {
      const foundIdx = destinationList.findIndex(
        (d) => (d._id && d._id.toString() === startId.toString()) || d.id === startId || d.slug === startId
      );
      if (foundIdx !== -1) {
        startIndex = foundIdx;
      }
    }

    // 1. Run local Traveling Salesperson (Nearest Neighbor + 2-Opt) algorithm
    const optimized = optimizeRoute(destinationList, {
      travelMode,
      startIndex
    });

    // Form coordinate array: [[lng, lat], ...]
    const coordsList = optimized.orderedDestinations.map((d) => {
      const coords = d.location?.coordinates || d.coordinates || [0, 0];
      return [coords[0], coords[1]];
    });

    let polylineCoordinates = [];
    let isRoadDistance = false;
    let actualRoadDistanceKm = optimized.totalDistanceKm;
    let actualRoadDurationMin = optimized.totalTravelTimeMin;
    let routingProvider = 'local_haversine';

    const orsKey = process.env.OPENROUTESERVICE_API_KEY;

    if (coordsList.length > 1) {
      const orsProfile = travelMode === 'walking' ? 'foot-walking' : 'driving-car';

      // Try 1: OpenRouteService (if API key configured)
      if (orsKey && orsKey.trim() !== '' && orsKey !== 'your_openrouteservice_key_here') {
        try {
          const orsResult = await fetchOpenRouteService(coordsList, orsProfile, orsKey.trim());
          polylineCoordinates = orsResult.coordinates;
          actualRoadDistanceKm = orsResult.distanceKm;
          actualRoadDurationMin = orsResult.durationMin;
          isRoadDistance = true;
          routingProvider = 'openrouteservice';
        } catch (orsErr) {
          console.warn('[Routing] OpenRouteService call failed or limit exceeded, attempting fallback:', orsErr.message);
        }
      }

      // Try 2: OSRM fallback if ORS didn't succeed
      if (!isRoadDistance) {
        try {
          const osrmResult = await fetchOsrmRoute(coordsList, travelMode);
          polylineCoordinates = osrmResult.coordinates;
          actualRoadDistanceKm = osrmResult.distanceKm;
          actualRoadDurationMin = osrmResult.durationMin;
          isRoadDistance = true;
          routingProvider = 'osrm';
        } catch (osrmErr) {
          console.warn('[Routing] OSRM call failed, falling back to local calculation:', osrmErr.message);
        }
      }

      // Try 3: Local mathematical straight line fallback
      if (!isRoadDistance) {
        polylineCoordinates = coordsList; // Array of [lng, lat]
        isRoadDistance = false;
        routingProvider = 'local_haversine';
      }
    } else if (coordsList.length === 1) {
      polylineCoordinates = [coordsList[0]];
    }

    res.json({
      success: true,
      data: {
        orderedDestinations: optimized.orderedDestinations,
        totalDistanceKm: isRoadDistance ? actualRoadDistanceKm : optimized.totalDistanceKm,
        totalTravelTimeMin: isRoadDistance ? actualRoadDurationMin : optimized.totalTravelTimeMin,
        totalVisitTimeMin: optimized.totalVisitTimeMin,
        totalTripDurationMin:
          (isRoadDistance ? actualRoadDurationMin : optimized.totalTravelTimeMin) +
          optimized.totalVisitTimeMin,
        isRoadDistance,
        routingProvider,
        travelMode,
        polylineCoordinates, // [ [lng, lat], ... ] for MapLibre GeoJSON line
        legs: optimized.legs
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  optimizeItineraryRoute
};
