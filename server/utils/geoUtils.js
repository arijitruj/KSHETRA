/**
 * Calculates straight-line great-circle distance between two points on Earth
 * using the Haversine formula.
 *
 * @param {Array<number>} coord1 - [longitude, latitude]
 * @param {Array<number>} coord2 - [longitude, latitude]
 * @returns {number} Distance in kilometers
 */
function calculateHaversineDistance(coord1, coord2) {
  const [lon1, lat1] = coord1;
  const [lon2, lat2] = coord2;

  const EARTH_RADIUS_KM = 6371;

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return parseFloat((EARTH_RADIUS_KM * c).toFixed(2));
}

function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

/**
 * Estimates driving and walking travel times based on distance
 * @param {number} distanceKm - Distance in kilometers
 * @param {'driving' | 'walking'} mode - Travel mode
 * @returns {number} Estimated minutes
 */
function estimateTravelTimeMinutes(distanceKm, mode = 'driving') {
  // Average city driving speed ~25 km/h (accounting for traffic)
  // Average walking speed ~4.5 km/h
  const speedKmh = mode === 'walking' ? 4.5 : 25;
  const hours = distanceKm / speedKmh;
  const minutes = Math.round(hours * 60);
  return Math.max(minutes, 3); // minimum 3 mins travel time
}

module.exports = {
  calculateHaversineDistance,
  estimateTravelTimeMinutes
};

