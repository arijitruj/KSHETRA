const axios = require('axios');

async function testEndpoints() {
  const baseURL = 'http://localhost:5000/api';

  console.log('Testing Kshetra API Endpoints...');

  try {
    // 1. Health
    const health = await axios.get(`${baseURL}/health`);
    console.log('✔ Health check:', health.data.status);

    // 2. States count
    const states = await axios.get(`${baseURL}/states`);
    console.log('✔ States count:', states.data.count);

    // 3. Cities across states
    const cities = await axios.get(`${baseURL}/cities`);
    console.log('✔ National cities count:', cities.data.count);

    // 4. Destinations across cities
    const destinations = await axios.get(`${baseURL}/destinations?limit=100`);
    console.log('✔ Destinations count:', destinations.data.count);

    // Group destinations by state
    const statesWithDests = new Set(destinations.data.data.map(d => d.state?.name || d.state));
    console.log('✔ States with populated destinations:', Array.from(statesWithDests).length);

    // 5. Geocode search
    const geocode = await axios.get(`${baseURL}/geocode/search?q=delhi`);
    console.log('✔ Geocode search provider:', geocode.data.provider, 'results:', geocode.data.count);

    // 6. Route Optimization
    const sampleDests = destinations.data.data.slice(0, 3);
    const optimize = await axios.post(`${baseURL}/routes/optimize`, {
      destinations: sampleDests,
      travelMode: 'driving'
    });
    console.log('✔ Route optimization:', {
      routingProvider: optimize.data.data.routingProvider,
      totalDistanceKm: optimize.data.data.totalDistanceKm,
      stops: optimize.data.data.orderedDestinations.length
    });

    console.log('\nAll tests passed successfully!');
  } catch (err) {
    console.error('Test failed:', err.message);
  }
}

testEndpoints();

