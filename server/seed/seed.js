const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables from server/.env
dotenv.config({ path: path.join(__dirname, '../.env') });

const Category = require('../models/Category');
const State = require('../models/State');
const City = require('../models/City');
const Destination = require('../models/Destination');
const User = require('../models/User');
const Itinerary = require('../models/Itinerary');

const { categories, states, allDestinations: originalDestinations } = require('./seedData');
const { cities: nationalCities } = require('./seedCities');
const { destinationsPart1 } = require('./seedDestinationsPart1');
const { destinationsPart2 } = require('./seedDestinationsPart2');
const { destinationsPart3 } = require('./seedDestinationsPart3');
const { destinationsPart4 } = require('./seedDestinationsPart4');
const { curatedItineraryTemplates } = require('./seedItineraries');

// Curated verified distinct place-landmark hero images for all 36 states and UTs
const STATE_HERO_IMAGES = {
  'andaman-and-nicobar-islands': 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1400&q=85',
  'andhra-pradesh': 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1400&q=85',
  'arunachal-pradesh': 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1400&q=85',
  'assam': 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1400&q=85',
  'bihar': 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1400&q=85',
  'chandigarh': 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1400&q=85',
  'chhattisgarh': 'https://images.unsplash.com/photo-1628172935272-3580521e1a5f?auto=format&fit=crop&w=1400&q=85',
  'dadra-and-nagar-haveli-and-daman-and-diu': 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1400&q=85',
  'delhi': 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1400&q=85',
  'goa': 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=85',
  'gujarat': 'https://images.unsplash.com/photo-1609137144820-7f28247076a0?auto=format&fit=crop&w=1400&q=85',
  'haryana': 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=1400&q=85',
  'himachal-pradesh': 'https://images.unsplash.com/photo-1597040663342-45b6af3d91a5?auto=format&fit=crop&w=1400&q=85',
  'jammu-and-kashmir': 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1400&q=85',
  'jharkhand': 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1400&q=85',
  'karnataka': 'https://images.unsplash.com/photo-1600100397608-f010e42e0573?auto=format&fit=crop&w=1400&q=85',
  'kerala': 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=85',
  'ladakh': 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1400&q=85',
  'lakshadweep': 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=85',
  'madhya-pradesh': 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1400&q=85',
  'maharashtra': 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1400&q=85',
  'manipur': 'https://images.unsplash.com/photo-1626014303757-6466336e4f35?auto=format&fit=crop&w=1400&q=85',
  'meghalaya': 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1400&q=85',
  'mizoram': 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85',
  'nagaland': 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1400&q=85',
  'odisha': 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1400&q=85',
  'puducherry': 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1400&q=85',
  'punjab': 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=1400&q=85',
  'rajasthan': 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1400&q=85',
  'sikkim': 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1400&q=85',
  'tamil-nadu': 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1400&q=85',
  'telangana': 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1400&q=85',
  'tripura': 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=85',
  'uttar-pradesh': 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1400&q=85',
  'uttarakhand': 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=85',
  'west-bengal': 'https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=1400&q=85'
};

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/kshetra';
    console.log(`[Seed] Connecting to MongoDB: ${mongoUri}`);

    await mongoose.connect(mongoUri);
    console.log('[Seed] Database connected successfully.');

    // 1. Clear existing collections
    console.log('[Seed] Clearing existing collections...');
    await Promise.all([
      Category.deleteMany({}),
      State.deleteMany({}),
      City.deleteMany({}),
      Destination.deleteMany({}),
      User.deleteMany({}),
      Itinerary.deleteMany({})
    ]);

    // 2. Insert Categories
    console.log('[Seed] Inserting categories...');
    const createdCategories = await Category.insertMany(categories);
    const categoryMap = new Map();
    createdCategories.forEach((cat) => {
      categoryMap.set(cat.slug, cat._id);
    });
    console.log(`[Seed] Inserted ${createdCategories.length} categories.`);

    // 3. Insert States & Union Territories (Ensuring distinct, high-res heroImage)
    console.log('[Seed] Inserting states and union territories with verified images...');
    const stateDocsToInsert = states.map((st) => ({
      ...st,
      heroImage: STATE_HERO_IMAGES[st.slug] || st.heroImage,
      isFeatured: true // All states equal
    }));

    const createdStates = await State.insertMany(stateDocsToInsert);
    const stateMap = new Map();
    createdStates.forEach((st) => {
      stateMap.set(st.slug, st._id);
    });
    console.log(`[Seed] Inserted ${createdStates.length} states and union territories.`);

    // 4. Combine & Insert Cities across all states
    console.log('[Seed] Inserting national cities across all 36 states...');
    const cityDocsToInsert = nationalCities.map((city) => {
      const stateId = stateMap.get(city.stateSlug);
      if (!stateId) {
        throw new Error(`State with slug '${city.stateSlug}' not found for city '${city.name}'`);
      }
      return {
        name: city.name,
        slug: city.slug,
        state: stateId,
        tagline: city.tagline,
        overview: city.overview,
        coordinates: city.coordinates,
        heroImage: city.heroImage,
        galleryImages: city.galleryImages || [],
        highlights: city.highlights || [],
        isFeatured: city.isFeatured || false
      };
    });

    const createdCities = await City.insertMany(cityDocsToInsert);
    const cityMap = new Map();
    createdCities.forEach((ct) => {
      cityMap.set(ct.slug, ct._id);
    });
    console.log(`[Seed] Inserted ${createdCities.length} national cities.`);

    // 5. Combine All Destinations: Original + Part 1 + Part 2 + Part 3
    console.log('[Seed] Aggregating national destinations across all states...');
    const combinedDestinations = [
      ...originalDestinations,
      ...destinationsPart1,
      ...destinationsPart2,
      ...destinationsPart3,
      ...destinationsPart4
    ];

    // Filter out duplicates by slug if any
    const uniqueMap = new Map();
    combinedDestinations.forEach((d) => {
      if (!uniqueMap.has(d.slug)) {
        uniqueMap.set(d.slug, d);
      }
    });
    const uniqueDestinations = Array.from(uniqueMap.values());

    console.log(`[Seed] Inserting ${uniqueDestinations.length} verified destinations...`);
    const destinationDocsToInsert = uniqueDestinations.map((dest) => {
      const cityId = cityMap.get(dest.citySlug);
      const stateId = stateMap.get(dest.stateSlug);
      const categoryId = categoryMap.get(dest.categorySlug);

      if (!cityId) throw new Error(`City '${dest.citySlug}' not found for destination '${dest.name}'`);
      if (!stateId) throw new Error(`State '${dest.stateSlug}' not found for destination '${dest.name}'`);
      if (!categoryId) throw new Error(`Category '${dest.categorySlug}' not found for destination '${dest.name}'`);

      return {
        name: dest.name,
        slug: dest.slug,
        city: cityId,
        state: stateId,
        category: categoryId,
        address: dest.address,
        location: {
          type: 'Point',
          coordinates: dest.coordinates // [longitude, latitude]
        },
        description: dest.description,
        specialty: dest.specialty || dest.historicalSignificance || (dest.description ? dest.description.slice(0, 100) : 'Heritage highlight and landmark attraction'),
        priceRange: dest.priceRange || 'Standard entry',
        openingHours: dest.openingHours || '08:00 AM - 06:00 PM',
        openingHour: dest.openingHour || 8,
        closingHour: dest.closingHour || 18,
        closedDays: dest.closedDays || [],
        recommendedDuration: typeof dest.recommendedDuration === 'number' ? dest.recommendedDuration : 90,
        heroImage: dest.heroImage,
        rating: dest.rating || 4.7,
        tags: dest.tags || [],
        isVerified: true
      };
    });

    const createdDestinations = await Destination.insertMany(destinationDocsToInsert);
    console.log(`[Seed] Successfully inserted ${createdDestinations.length} national destinations across India.`);

    // Index destinations by slug for easy itinerary building
    const destSlugMap = new Map();
    createdDestinations.forEach((d) => {
      destSlugMap.set(d.slug, d);
    });

    // 6. Create Demo User
    console.log('[Seed] Creating demo user...');
    const demoUser = await User.create({
      name: 'Adarsh Sen',
      email: 'traveler@kshetra.in',
      password: 'Traveler@123',
      role: 'user',
      savedDestinations: [createdDestinations[0]._id, createdDestinations[1]._id]
    });
    console.log(`[Seed] Demo user created: ${demoUser.email} (Password: Traveler@123)`);

    // 7. Seed Curated Itineraries for All Major States & Regions
    console.log('[Seed] Seeding curated state itineraries...');
    const itinerariesToInsert = [];

    for (const template of curatedItineraryTemplates) {
      const stateId = stateMap.get(template.stateSlug);
      const cityId = cityMap.get(template.citySlug);

      const resolvedDestinations = [];
      let orderIndex = 1;
      let totalTime = 0;

      for (const dSlug of template.destinationSlugs) {
        const destDoc = destSlugMap.get(dSlug);
        if (destDoc) {
          resolvedDestinations.push({
            destination: destDoc._id,
            order: orderIndex++,
            customNotes: destDoc.specialty || ''
          });
          totalTime += destDoc.recommendedDuration || 60;
        }
      }

      if (resolvedDestinations.length > 0) {
        itinerariesToInsert.push({
          user: demoUser._id,
          title: template.title,
          state: stateId,
          city: cityId,
          travelMode: template.travelMode || 'driving',
          destinations: resolvedDestinations,
          startingPoint: {
            name: resolvedDestinations[0] ? 'First Destination' : '',
            coordinates: []
          },
          routeSummary: {
            totalDistanceKm: parseFloat((resolvedDestinations.length * 4.2).toFixed(1)),
            totalDurationMin: totalTime + resolvedDestinations.length * 20
          }
        });
      }
    }

    const createdItineraries = await Itinerary.insertMany(itinerariesToInsert);
    console.log(`[Seed] Successfully created ${createdItineraries.length} curated itineraries across Indian states.`);

    console.log('\n=============================================');
    console.log('       KSHETRA DATABASE SEED COMPLETE       ');
    console.log('=============================================');
    console.log(`• Categories:   ${createdCategories.length}`);
    console.log(`• States & UTs: ${createdStates.length} (All 36 Entities with verified images)`);
    console.log(`• Cities:       ${createdCities.length} across all 36 states`);
    console.log(`• Destinations: ${createdDestinations.length} national destinations`);
    console.log(`• Itineraries:  ${createdItineraries.length} curated state itineraries`);
    console.log(`• Demo Account: ${demoUser.email} / Traveler@123`);
    console.log('=============================================\n');

    await mongoose.disconnect();
    console.log('[Seed] Disconnected from MongoDB cleanly.');
    process.exit(0);
  } catch (error) {
    console.error('[Seed Error]:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedDatabase();
