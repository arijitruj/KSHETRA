const { calculateHaversineDistance, estimateTravelTimeMinutes } = require('./geoUtils');

/**
 * Optimizes the visiting sequence of a list of destinations.
 * Uses Nearest Neighbor heuristic followed by 2-Opt local search refinement.
 *
 * College Viva Explanation:
 * 1. Traveling Salesperson Problem (TSP) is NP-hard.
 * 2. Step 1 (Greedy Initial Solution): Nearest Neighbor picks the closest unvisited place next.
 * 3. Step 2 (2-Opt Edge-Swap Optimization): Untangles crossing paths by reversing sub-routes
 *    whenever swapping improves the total tour distance.
 * 4. Step 3 (Schedule Construction): Calculates step-by-step arrival, visiting duration,
 *    and departure times.
 *
 * @param {Array<Object>} destinations - Array of destination objects with coordinates
 * @param {Object} options - { startIndex, travelMode, startTime }
 * @returns {Object} Optimized sequence with distance, schedule, and route summary
 */
function optimizeRoute(destinations, options = {}) {
  if (!destinations || destinations.length === 0) {
    return {
      orderedDestinations: [],
      totalDistanceKm: 0,
      totalTravelTimeMin: 0,
      totalVisitTimeMin: 0,
      totalTripDurationMin: 0,
      legs: []
    };
  }

  if (destinations.length === 1) {
    const single = destinations[0];
    return {
      orderedDestinations: [{ ...single, sequenceOrder: 1 }],
      totalDistanceKm: 0,
      totalTravelTimeMin: 0,
      totalVisitTimeMin: single.recommendedDuration || 60,
      totalTripDurationMin: single.recommendedDuration || 60,
      legs: []
    };
  }

  const travelMode = options.travelMode || 'driving';
  const startIndex = options.startIndex || 0;

  // 1. Build Distance Matrix between all destinations
  const n = destinations.length;
  const distMatrix = Array.from({ length: n }, () => Array(n).fill(0));

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i !== j) {
        const coordA = getCoordinates(destinations[i]);
        const coordB = getCoordinates(destinations[j]);
        distMatrix[i][j] = calculateHaversineDistance(coordA, coordB);
      }
    }
  }

  // 2. Nearest Neighbor Heuristic
  const visited = new Array(n).fill(false);
  const route = [startIndex];
  visited[startIndex] = true;

  for (let step = 1; step < n; step++) {
    const last = route[route.length - 1];
    let nearest = -1;
    let shortestDist = Infinity;

    for (let i = 0; i < n; i++) {
      if (!visited[i] && distMatrix[last][i] < shortestDist) {
        shortestDist = distMatrix[last][i];
        nearest = i;
      }
    }

    if (nearest !== -1) {
      visited[nearest] = true;
      route.push(nearest);
    }
  }

  // 3. 2-Opt Local Search (Untangling crossed segments)
  let improved = true;
  let iterations = 0;
  const maxIterations = 50;

  while (improved && iterations < maxIterations) {
    improved = false;
    iterations++;

    // We keep the start point fixed at route[0]
    for (let i = 1; i < n - 1; i++) {
      for (let k = i + 1; k < n; k++) {
        const delta = calculate2OptDelta(route, distMatrix, i, k);
        if (delta < -0.001) {
          // Reversal yields a shorter route
          twoOptSwap(route, i, k);
          improved = true;
        }
      }
    }
  }

  // 4. Construct Schedule and Detailed Legs
  let totalDistanceKm = 0;
  let totalTravelTimeMin = 0;
  let totalVisitTimeMin = 0;
  const legs = [];

  const orderedDestinations = route.map((destIndex, idx) => {
    const item = destinations[destIndex];
    const visitDuration = item.recommendedDuration || 60;
    totalVisitTimeMin += visitDuration;

    if (idx > 0) {
      const prevIndex = route[idx - 1];
      const legDist = distMatrix[prevIndex][destIndex];
      const legTime = estimateTravelTimeMinutes(legDist, travelMode);

      totalDistanceKm += legDist;
      totalTravelTimeMin += legTime;

      legs.push({
        fromIndex: idx - 1,
        toIndex: idx,
        fromName: destinations[prevIndex].name,
        toName: item.name,
        distanceKm: parseFloat(legDist.toFixed(2)),
        travelTimeMin: legTime,
        travelMode
      });
    }

    return {
      ...item,
      sequenceOrder: idx + 1
    };
  });

  return {
    orderedDestinations,
    totalDistanceKm: parseFloat(totalDistanceKm.toFixed(2)),
    totalTravelTimeMin,
    totalVisitTimeMin,
    totalTripDurationMin: totalTravelTimeMin + totalVisitTimeMin,
    legs
  };
}

/**
 * Computes difference in tour distance if subsegment [i...k] is reversed
 */
function calculate2OptDelta(route, distMatrix, i, k) {
  const n = route.length;
  const a = route[i - 1];
  const b = route[i];
  const c = route[k];
  const d = k + 1 < n ? route[k + 1] : null;

  // Cost of current edges
  const currentCost = distMatrix[a][b] + (d !== null ? distMatrix[c][d] : 0);

  // Cost of new edges if reversed
  const newCost = distMatrix[a][c] + (d !== null ? distMatrix[b][d] : 0);

  return newCost - currentCost;
}

/**
 * Reverses the elements of array between index i and k
 */
function twoOptSwap(route, i, k) {
  let left = i;
  let right = k;
  while (left < right) {
    const temp = route[left];
    route[left] = route[right];
    route[right] = temp;
    left++;
    right--;
  }
}

/**
 * Helper to extract [longitude, latitude] array from various destination formats
 */
function getCoordinates(destination) {
  if (destination.location && Array.isArray(destination.location.coordinates)) {
    return destination.location.coordinates;
  }
  if (Array.isArray(destination.coordinates)) {
    return destination.coordinates;
  }
  if (destination.latitude && destination.longitude) {
    return [destination.longitude, destination.latitude];
  }
  return [0, 0];
}

module.exports = {
  optimizeRoute
};

