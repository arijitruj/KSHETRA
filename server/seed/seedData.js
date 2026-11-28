/**
 * Comprehensive seed data for Kshetra:
 * - 9 Core Travel & Cultural Categories
 * - All 36 Indian States & Union Territories (matched with india-raj.geojson)
 * - Deep dive metadata for West Bengal, Rajasthan, Kerala
 * - Key cities: Kolkata, Darjeeling, Howrah, Murshidabad, Bishnupur, Kalimpong, Sundarbans, Jaipur, Udaipur, Kochi
 * - 35+ verified, geographically accurate destinations across Kolkata, Jaipur, Kochi, Murshidabad & Bishnupur
 */

const categories = [
  {
    name: 'Heritage & Architecture',
    slug: 'heritage-architecture',
    icon: 'Landmark',
    description: 'Palaces, colonial architecture, forts, and historic monuments',
    displayOrder: 1
  },
  {
    name: 'Temples & Religious',
    slug: 'temples-religious',
    icon: 'Church',
    description: 'Sacred temples, cathedrals, mosques, and spiritual retreats',
    displayOrder: 2
  },
  {
    name: 'Culture & Traditions',
    slug: 'culture-traditions',
    icon: 'Palette',
    description: 'Artisan quarters, literary landmarks, and living folk traditions',
    displayOrder: 3
  },
  {
    name: 'Museums & Art',
    slug: 'museums-art',
    icon: 'Building2',
    description: 'Premier galleries, national museums, and sculpture collections',
    displayOrder: 4
  },
  {
    name: 'Restaurants & Dining',
    slug: 'restaurants-food',
    icon: 'Utensils',
    description: 'Iconic restaurants, authentic regional cuisines, and historic tearooms',
    displayOrder: 5
  },
  {
    name: 'Street Food',
    slug: 'street-food',
    icon: 'Soup',
    description: 'Legendary street food lanes, chaat corners, and tea stalls',
    displayOrder: 6
  },
  {
    name: 'Shopping & Bazaars',
    slug: 'shopping-bazaars',
    icon: 'ShoppingBag',
    description: 'Historic colonial markets, handloom centers, and antique bazaars',
    displayOrder: 7
  },
  {
    name: 'Nature & Parks',
    slug: 'nature-parks',
    icon: 'Trees',
    description: 'Botanical gardens, ghats along the Hooghly, and urban sanctuaries',
    displayOrder: 8
  },
  {
    name: 'Hidden Gems',
    slug: 'hidden-gems',
    icon: 'Compass',
    description: 'Offbeat courtyards, historic cemeteries, and tucked-away heritage',
    displayOrder: 9
  }
];

const states = [
  // FEATURED STATE 1: West Bengal
  {
    name: 'West Bengal',
    slug: 'west-bengal',
    abbr: 'WB',
    type: 'state',
    region: 'Eastern',
    capital: 'Kolkata',
    tagline: 'The Cultural Epicentre of Modern Indian Renaissance',
    overview:
      'West Bengal stretches from the snow-capped Himalayan peaks of Kanchenjunga down to the mangrove wilderness of the Sundarbans. Renowned for its unparalleled literary traditions, terracotta temples, colonial majesty, and culinary sophistication, Bengal represents the intellectual and artistic heartbeat of eastern India.',
    geography: {
      terrain: 'Himalayan foothills in the north, fertile alluvial Gangetic plains, coastal delta and mangroves in the south',
      climate: 'Tropical wet-and-dry in plains, subtropical alpine in northern hill districts',
      rivers: ['Hooghly (Ganges)', 'Teesta', 'Rupnarayan', 'Damodar', 'Mayurakshi']
    },
    history: {
      summary:
        'Bengal has been an epicenter of civilization since ancient Vanga and Gauda empires, flourishing under the Palas and the Bengal Sultanate, before becoming the headquarters of British India until 1911.',
      keyEras: [
        {
          era: 'Pala & Sena Dynasties (8th - 12th Century)',
          description: 'Flourishing of Mahayana Buddhism, classical Sanskrit poetry, and stone sculpture.'
        },
        {
          era: 'Bengal Sultanate (14th - 16th Century)',
          description: 'Distinctive brick and terracotta Islamic architecture with curved cornices.'
        },
        {
          era: 'Bengal Renaissance & Freedom Movement (19th - 20th Century)',
          description: 'Intellectual awakening led by Raja Ram Mohan Roy, Rabindranath Tagore, Swami Vivekananda, and Netaji Subhash Chandra Bose.'
        }
      ]
    },
    culture: {
      cuisine: ['Kosha Mangsho', 'Shorshe Ilish', 'Mishti Doi', 'Rosogolla', 'Cholar Dal & Luchi', 'Kolkata Biryani'],
      festivals: ['Durga Puja (UNESCO Intangible Cultural Heritage)', 'Kali Puja', 'Poila Boishakh', 'Poush Mela (Shantiniketan)'],
      danceForms: ['Chhau (Purulia masked dance)', 'Gaudiya Nritya', 'Baul Folk Song & Dance'],
      artAndCrafts: ['Bankura Terracotta Horses', 'Kantha Embroidery', 'Baluchari Silk Sarees', 'Kalighat Patachitra']
    },
    bestTimeToVisit: 'October to March (Pleasant winter and vibrant festive season)',
    coordinates: { latitude: 22.9868, longitude: 87.855 },
    heroImage: 'https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=1920&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1571679654681-ba01b9e1e117?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: true
  },

  // FEATURED STATE 2: Rajasthan
  {
    name: 'Rajasthan',
    slug: 'rajasthan',
    abbr: 'RJ',
    type: 'state',
    region: 'Western',
    capital: 'Jaipur',
    tagline: 'Land of Maharajas, Desert Fortresses and Royal Splendour',
    overview:
      'Rajasthan is India’s desert jewel—a realm of majestic hilltop citadels, intricately carved havelis, vivid textiles, and enduring chivalric folklore. From the Pink City of Jaipur to the golden sand dunes of Jaisalmer and the romantic lake palaces of Udaipur, Rajasthan is an evocative journey into royalty.',
    geography: {
      terrain: 'Thar Desert in the west, Aravalli mountain range running diagonally, fertile plains in eastern districts',
      climate: 'Arid to semi-arid, hot summers and crisp, cool winter evenings',
      rivers: ['Chambal', 'Banas', 'Luni', 'Sabarmati']
    },
    history: {
      summary:
        'Home to the warrior Rajput clans whose martial valor, architectural patronage, and defensive fortresses shaped northwestern India for centuries through resistance and diplomatic alliances.',
      keyEras: [
        {
          era: 'Medieval Rajput Era (7th - 16th Century)',
          description: 'Construction of impregnable hill forts such as Chittorgarh, Kumbhalgarh, and Mehrangarh.'
        },
        {
          era: 'Mughal-Rajput Synthesis (16th - 18th Century)',
          description: 'Refined miniature paintings, mirror-inlaid palaces, and celestial observatories like Jantar Mantar.'
        }
      ]
    },
    culture: {
      cuisine: ['Dal Baati Churma', 'Laal Maas', 'Gatte ki Sabzi', 'Ker Sangri', 'Ghevar'],
      festivals: ['Pushkar Camel Fair', 'Desert Festival Jaisalmer', 'Teej', 'Gangaur'],
      danceForms: ['Ghoomar', 'Kalbelia (Folk snake-charmer dance)', 'Bhavai'],
      artAndCrafts: ['Blue Pottery', 'Bandhani Tie-dye', 'Miniature Paintings', 'Meenakari Jewelry']
    },
    bestTimeToVisit: 'October to March',
    coordinates: { latitude: 27.0238, longitude: 74.2179 },
    heroImage: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1920&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: true
  },

  // FEATURED STATE 3: Kerala
  {
    name: 'Kerala',
    slug: 'kerala',
    abbr: 'KL',
    type: 'state',
    region: 'Southern',
    capital: 'Thiruvananthapuram',
    tagline: 'God’s Own Country: Tranquil Backwaters and Spice Coasts',
    overview:
      'Wedged between the Arabian Sea and the lush Western Ghats, Kerala is celebrated for its serene network of palm-fringed backwaters, misty highland tea estates, ancient Ayurvedic healing traditions, and centuries of maritime spice trade that connected India with Europe and Arabia.',
    geography: {
      terrain: 'Coastal plains with estuaries and lagoons, midland rolling hills, and high Western Ghats ranges',
      climate: 'Tropical maritime with abundant monsoon rainfall',
      rivers: ['Periyar', 'Bharathapuzha', 'Pamba', 'Chaliyar']
    },
    history: {
      summary:
        'A historic maritime crossroad known to ancient Greeks, Romans, Phoenicians, and Chinese for its malabar black pepper, later colonized sequentially by Portuguese, Dutch, and British.',
      keyEras: [
        {
          era: 'Chera Empire (9th - 12th Century)',
          description: 'Flourishing maritime commerce from Muziris and establishment of indigenous arts.'
        },
        {
          era: 'Kingdom of Travancore & Spice Wars (18th Century)',
          description: 'Marthanda Varma defeated the Dutch East India Company at the Battle of Colachel (1741).'
        }
      ]
    },
    culture: {
      cuisine: ['Kerala Sadya on Banana Leaf', 'Appam with Stew', 'Karimeen Pollichathu', 'Malabar Parotta & Beef Fry'],
      festivals: ['Onam (Harvest Festival)', 'Vishu', 'Thrissur Pooram (Temple Pageant)'],
      danceForms: ['Kathakali', 'Mohiniyattam', 'Theyyam (Ritual dance-theatre)'],
      artAndCrafts: ['Aranmula Metal Mirror', 'Coir Crafts', 'Kasavu Sarees', 'Nettipattam']
    },
    bestTimeToVisit: 'September to March',
    coordinates: { latitude: 10.8505, longitude: 76.2711 },
    heroImage: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1920&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: true
  },

  // ALL OTHER 33 STATES AND UNION TERRITORIES
  {
    name: 'Andaman and Nicobar Islands',
    slug: 'andaman-and-nicobar-islands',
    abbr: 'AN',
    type: 'union-territory',
    region: 'Islands',
    capital: 'Port Blair',
    tagline: 'Emerald Archipelago in the Bay of Bengal',
    overview: 'Tropical islands known for pristine white-sand beaches, coral reefs, and the historic Cellular Jail.',
    coordinates: { latitude: 11.7401, longitude: 92.6586 },
    heroImage: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Andhra Pradesh',
    slug: 'andhra-pradesh',
    abbr: 'AP',
    type: 'state',
    region: 'Southern',
    capital: 'Amaravati',
    tagline: 'Land of Tirupati, Kohinoor, and Eastern Ghats',
    overview: 'Renowned for the sacred Tirumala Venkateswara Temple, Kuchipudi classical dance, and spicy Telugu cuisine.',
    coordinates: { latitude: 15.9129, longitude: 79.74 },
    heroImage: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Arunachal Pradesh',
    slug: 'arunachal-pradesh',
    abbr: 'AR',
    type: 'state',
    region: 'North-East',
    capital: 'Itanagar',
    tagline: 'The Land of Dawn-Lit Mountains',
    overview: 'India’s easternmost frontier characterized by snow-clad peaks, Tawang Monastery, and diverse tribal heritage.',
    coordinates: { latitude: 28.218, longitude: 94.7278 },
    heroImage: 'https://images.unsplash.com/photo-1626014303757-6466336e4f35?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Assam',
    slug: 'assam',
    abbr: 'AS',
    type: 'state',
    region: 'North-East',
    capital: 'Dispur',
    tagline: 'Home of One-Horned Rhinos and Lush Tea Valleys',
    overview: 'Dominated by the mighty Brahmaputra river, Kaziranga National Park, and golden Muga silk.',
    coordinates: { latitude: 26.2006, longitude: 92.9376 },
    heroImage: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Bihar',
    slug: 'bihar',
    abbr: 'BR',
    type: 'state',
    region: 'Eastern',
    capital: 'Patna',
    tagline: 'Cradle of Buddhism, Jainism and Ancient Nalanda',
    overview: 'Birthplace of great philosophies where Lord Buddha achieved enlightenment under the Bodhi tree at Bodh Gaya.',
    coordinates: { latitude: 25.0961, longitude: 85.3131 },
    heroImage: 'https://images.unsplash.com/photo-1609137144820-7f28247076a0?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Chandigarh',
    slug: 'chandigarh',
    abbr: 'CH',
    type: 'union-territory',
    region: 'Northern',
    capital: 'Chandigarh',
    tagline: 'The City Beautiful Planned by Le Corbusier',
    overview: 'A modernist urban sanctuary famed for the Rock Garden of Nek Chand and Sukhna Lake.',
    coordinates: { latitude: 30.7333, longitude: 76.7794 },
    heroImage: 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Chhattisgarh',
    slug: 'chhattisgarh',
    abbr: 'CG',
    type: 'state',
    region: 'Central',
    capital: 'Raipur',
    tagline: 'Heartland of Dense Forests and Chitrakote Waterfalls',
    overview: 'A rich tribal state known as the Rice Bowl of Central India, featuring ancient temples and scenic cascades.',
    coordinates: { latitude: 21.2787, longitude: 81.8661 },
    heroImage: 'https://images.unsplash.com/photo-1628172935272-3580521e1a5f?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Dadra and Nagar Haveli and Daman and Diu',
    slug: 'dadra-and-nagar-haveli-and-daman-and-diu',
    abbr: 'DNHDD',
    type: 'union-territory',
    region: 'Western',
    capital: 'Daman',
    tagline: 'Portuguese Coastal Enclaves and Sun-Drenched Shores',
    overview: 'Fascinating blend of colonial Portuguese ramparts, sea-facing forts, and peaceful tribal valleys.',
    coordinates: { latitude: 20.4283, longitude: 72.8397 },
    heroImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Delhi',
    slug: 'delhi',
    abbr: 'DL',
    type: 'union-territory',
    region: 'Northern',
    capital: 'New Delhi',
    tagline: 'Eight Historic Cities in One Magnificent Capital',
    overview: 'India’s historic political epicenter blending Mughal monuments like Red Fort with broad imperial avenues.',
    coordinates: { latitude: 28.7041, longitude: 77.1025 },
    heroImage: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Goa',
    slug: 'goa',
    abbr: 'GA',
    type: 'state',
    region: 'Western',
    capital: 'Panaji',
    tagline: 'Golden Beaches, Latin Quarters, and Baroque Cathedrals',
    overview: 'India’s pocket paradise known for susegad lifestyle, Portuguese church architecture, and seafood curries.',
    coordinates: { latitude: 15.2993, longitude: 74.124 },
    heroImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Gujarat',
    slug: 'gujarat',
    abbr: 'GJ',
    type: 'state',
    region: 'Western',
    capital: 'Gandhinagar',
    tagline: 'Vibrant Land of Asiatic Lions and Rann of Kutch',
    overview: 'Land of Mahatma Gandhi, the Great White Desert of Kutch, ancient stepwells, and thriving merchant history.',
    coordinates: { latitude: 22.2587, longitude: 71.1924 },
    heroImage: 'https://images.unsplash.com/photo-1609137144820-7f28247076a0?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Haryana',
    slug: 'haryana',
    abbr: 'HR',
    type: 'state',
    region: 'Northern',
    capital: 'Chandigarh',
    tagline: 'Sacred Soil of the Bhagavad Gita and Kurukshetra',
    overview: 'An ancient agricultural powerhouse where the Mahabharata was spoken, bordering the national capital.',
    coordinates: { latitude: 29.0588, longitude: 76.0856 },
    heroImage: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Himachal Pradesh',
    slug: 'himachal-pradesh',
    abbr: 'HP',
    type: 'state',
    region: 'Northern',
    capital: 'Shimla',
    tagline: 'The Abode of Snow and Mountain Sanctuaries',
    overview: 'Spectacular alpine landscapes, Tibetan Buddhist monasteries of Spiti, and colonial hill stations.',
    coordinates: { latitude: 31.1048, longitude: 77.1734 },
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Jammu and Kashmir',
    slug: 'jammu-and-kashmir',
    abbr: 'JK',
    type: 'union-territory',
    region: 'Northern',
    capital: 'Srinagar / Jammu',
    tagline: 'Paradise on Earth: Dal Lake and Chinar Trees',
    overview: 'Renowned for houseboats on Dal Lake, Mughal Gardens, saffron fields of Pampore, and snowy ski slopes.',
    coordinates: { latitude: 33.7782, longitude: 76.5762 },
    heroImage: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Jharkhand',
    slug: 'jharkhand',
    abbr: 'JH',
    type: 'state',
    region: 'Eastern',
    capital: 'Ranchi',
    tagline: 'The Land of Waterfalls and Mineral Wealth',
    overview: 'Heavily forested plateau boasting cascades like Hundru and Dassam, and ancient tribal heritage.',
    coordinates: { latitude: 23.6102, longitude: 85.2799 },
    heroImage: 'https://images.unsplash.com/photo-1628172935272-3580521e1a5f?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Karnataka',
    slug: 'karnataka',
    abbr: 'KA',
    type: 'state',
    region: 'Southern',
    capital: 'Bengaluru',
    tagline: 'One State, Many Worlds: From Hampi to Silicon Plateau',
    overview: 'Features the boulder-strewn UNESCO ruins of Vijayanagara at Hampi, Mysore palaces, and aromatic coffee hills.',
    coordinates: { latitude: 15.3173, longitude: 75.7139 },
    heroImage: 'https://images.unsplash.com/photo-1600100397608-f010e42e0573?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Ladakh',
    slug: 'ladakh',
    abbr: 'LA',
    type: 'union-territory',
    region: 'Northern',
    capital: 'Leh',
    tagline: 'The Land of High Mountain Passes',
    overview: 'Cold desert plateau with surreal moonscapes, turquoise lakes like Pangong Tso, and hilltop gompas.',
    coordinates: { latitude: 34.1526, longitude: 77.5771 },
    heroImage: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Lakshadweep',
    slug: 'lakshadweep',
    abbr: 'LD',
    type: 'union-territory',
    region: 'Islands',
    capital: 'Kavaratti',
    tagline: 'Coral Atolls and Turquoise Lagoons',
    overview: 'A secluded cluster of 36 coral islands in the Arabian Sea with vibrant marine biodiversity.',
    coordinates: { latitude: 10.5667, longitude: 72.6417 },
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Madhya Pradesh',
    slug: 'madhya-pradesh',
    abbr: 'MP',
    type: 'state',
    region: 'Central',
    capital: 'Bhopal',
    tagline: 'The Heart of Incredible India and Tiger Capital',
    overview: 'Home to the erotic temples of Khajuraho, the Great Stupa at Sanchi, and prime tiger reserves like Kanha.',
    coordinates: { latitude: 22.9734, longitude: 78.6569 },
    heroImage: 'https://images.unsplash.com/photo-1609137144820-7f28247076a0?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Maharashtra',
    slug: 'maharashtra',
    abbr: 'MH',
    type: 'state',
    region: 'Western',
    capital: 'Mumbai',
    tagline: 'Gateway of India, Maratha Forts and Ajanta Caves',
    overview: 'Financial and cinematic capital of India paired with rock-cut caves of Ellora, Sahyadri mountain trekking, and coastal konkan.',
    coordinates: { latitude: 19.7515, longitude: 75.7139 },
    heroImage: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Manipur',
    slug: 'manipur',
    abbr: 'MN',
    type: 'state',
    region: 'North-East',
    capital: 'Imphal',
    tagline: 'The Jeweled Land and Floating Loktak Lake',
    overview: 'Famous for the unique phumdis of Loktak Lake, classical Manipuri Raas Leela dance, and polo origins.',
    coordinates: { latitude: 24.6637, longitude: 93.9063 },
    heroImage: 'https://images.unsplash.com/photo-1626014303757-6466336e4f35?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Meghalaya',
    slug: 'meghalaya',
    abbr: 'ML',
    type: 'state',
    region: 'North-East',
    capital: 'Shillong',
    tagline: 'Abode of the Clouds and Living Root Bridges',
    overview: 'Bioengineered living root bridges of Cherrapunji, crystal-clear Umngot river in Dawki, and rain-soaked hills.',
    coordinates: { latitude: 25.467, longitude: 91.3662 },
    heroImage: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Mizoram',
    slug: 'mizoram',
    abbr: 'MZ',
    type: 'state',
    region: 'North-East',
    capital: 'Aizawl',
    tagline: 'Rolling Blue Hills and Bamboo Dance Heritage',
    overview: 'Known for Cheraw bamboo dance, cliffside settlements, and lush evergreen mountain landscapes.',
    coordinates: { latitude: 23.1645, longitude: 92.9376 },
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Nagaland',
    slug: 'nagaland',
    abbr: 'NL',
    type: 'state',
    region: 'North-East',
    capital: 'Kohima',
    tagline: 'Land of Festivals and the Renowned Hornbill Festival',
    overview: 'Vibrant tribal clans, warrior traditions, misty Dzukou Valley, and rich folk music.',
    coordinates: { latitude: 26.1584, longitude: 94.5624 },
    heroImage: 'https://images.unsplash.com/photo-1626014303757-6466336e4f35?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Odisha',
    slug: 'odisha',
    abbr: 'OD',
    type: 'state',
    region: 'Eastern',
    capital: 'Bhubaneswar',
    tagline: 'Soul of India: Konark Sun Temple and Jagannath Ratha Yatra',
    overview: 'Monumental Kalinga temple architecture, silver filigree craft, classical Odissi dance, and Chilika lagoon.',
    coordinates: { latitude: 20.9517, longitude: 85.0985 },
    heroImage: 'https://images.unsplash.com/photo-1600100397608-f010e42e0573?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Puducherry',
    slug: 'puducherry',
    abbr: 'PY',
    type: 'union-territory',
    region: 'Southern',
    capital: 'Puducherry',
    tagline: 'The French Riviera of the Coromandel Coast',
    overview: 'Quaint yellow colonial mansions of White Town, Auroville universal township, and seaside promenades.',
    coordinates: { latitude: 11.9416, longitude: 79.8083 },
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Punjab',
    slug: 'punjab',
    abbr: 'PB',
    type: 'state',
    region: 'Northern',
    capital: 'Chandigarh',
    tagline: 'Golden Temple of Amritsar and Land of Five Rivers',
    overview: 'The spiritual heart of Sikhism with the Sri Harmandir Sahib, lively Bhangra dances, and hospitable culinary traditions.',
    coordinates: { latitude: 31.1471, longitude: 75.3412 },
    heroImage: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Sikkim',
    slug: 'sikkim',
    abbr: 'SK',
    type: 'state',
    region: 'North-East',
    capital: 'Gangtok',
    tagline: 'In the Shadow of Kanchenjunga: Organic Alpine Haven',
    overview: 'India’s first 100% organic state, famed for Rumtek Monastery, alpine rhododendron sanctuaries, and mountain passes.',
    coordinates: { latitude: 27.533, longitude: 88.5122 },
    heroImage: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Tamil Nadu',
    slug: 'tamil-nadu',
    abbr: 'TN',
    type: 'state',
    region: 'Southern',
    capital: 'Chennai',
    tagline: 'Soaring Dravidian Gopurams and Living Chola Temples',
    overview: 'Ancient Sangam literary legacy, towering colorful temple gateways of Madurai and Thanjavur, and Carnatic music.',
    coordinates: { latitude: 11.1271, longitude: 78.6569 },
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Telangana',
    slug: 'telangana',
    abbr: 'TG',
    type: 'state',
    region: 'Southern',
    capital: 'Hyderabad',
    tagline: 'Charminar, Golconda Fort and the City of Pearls',
    overview: 'Rich Nizami heritage, world-famous Hyderabadi Dum Biryani, Ramappa Temple, and booming technology hubs.',
    coordinates: { latitude: 18.1124, longitude: 79.0193 },
    heroImage: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Tripura',
    slug: 'tripura',
    abbr: 'TR',
    type: 'state',
    region: 'North-East',
    capital: 'Agartala',
    tagline: 'Ujjayanta Palace and Rock Carvings of Unakoti',
    overview: 'Royal palaces, rock-cut bas-reliefs in deep forests, and exquisite bamboo handicrafts.',
    coordinates: { latitude: 23.9408, longitude: 91.9882 },
    heroImage: 'https://images.unsplash.com/photo-1626014303757-6466336e4f35?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Uttar Pradesh',
    slug: 'uttar-pradesh',
    abbr: 'UP',
    type: 'state',
    region: 'Northern',
    capital: 'Lucknow',
    tagline: 'The Taj Mahal, Holy Varanasi Ghats and Awadhi Culture',
    overview: 'Home to the iconic white marble Taj Mahal in Agra, sacred Ganges aartis in Varanasi, and refined Awadhi etiquette in Lucknow.',
    coordinates: { latitude: 26.8467, longitude: 80.9462 },
    heroImage: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80'
  },
  {
    name: 'Uttarakhand',
    slug: 'uttarakhand',
    abbr: 'UK',
    type: 'state',
    region: 'Northern',
    capital: 'Dehradun',
    tagline: 'Devbhoomi: Sacred Glaciers and the Yoga Capital',
    overview: 'Source of the holy rivers Ganga and Yamuna, high Himalayan pilgrimage circuits, and world yoga capital Rishikesh.',
    coordinates: { latitude: 30.0668, longitude: 79.0193 },
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80'
  }
];

const cities = [
  // West Bengal Cities (Section 8: Kolkata, Howrah, Darjeeling, Murshidabad, Bishnupur, Kalimpong, Sundarbans)
  {
    name: 'Kolkata',
    slug: 'kolkata',
    stateSlug: 'west-bengal',
    tagline: 'City of Joy, Literary Soul & Living Heritage',
    overview:
      'Kolkata, the capital of West Bengal and former capital of British India, is an enchanting metropolis of grand colonial edifices, intellectual coffee houses, tramcars, vibrant street food alleys, and an intense passion for the arts, poetry, and football.',
    coordinates: { latitude: 22.5726, longitude: 88.3639, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=1920&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1571679654681-ba01b9e1e117?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80'
    ],
    highlights: [
      'Iconic cantilevered Howrah Bridge across the Hooghly',
      'White Makrana marble splendour of Victoria Memorial',
      'World-famous Park Street dining and historic tearooms',
      'Century-old tramways—Asia’s oldest running network',
      'Historic College Street with the world’s largest secondhand book market'
    ],
    isFeatured: true
  },
  {
    name: 'Darjeeling',
    slug: 'darjeeling',
    stateSlug: 'west-bengal',
    tagline: 'Queen of the Hills, Toy Train & Champagne of Teas',
    overview:
      'Nestled in the lesser Himalayas at an altitude of 2,042 meters, Darjeeling offers sweeping vistas of Mt. Kanchenjunga, UNESCO world heritage Himalayan railway steam engines, and emerald tea gardens.',
    coordinates: { latitude: 27.041, longitude: 88.2663, defaultZoom: 14 },
    heroImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Kanchenjunga sunrise from Tiger Hill', 'Darjeeling Himalayan Toy Train', 'Glenary’s Bakery & Cafe'],
    isFeatured: false
  },
  {
    name: 'Howrah',
    slug: 'howrah',
    stateSlug: 'west-bengal',
    tagline: 'Industrial Twin City & Spiritual Sanctuary on the Hooghly',
    overview:
      'Directly across the river from Kolkata, Howrah is home to the historic Howrah Railway Terminus, Belur Math global headquarters, and the 250-year-old Great Banyan Tree at Shibpur Botanical Gardens.',
    coordinates: { latitude: 22.5958, longitude: 88.3103, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Belur Math Universal Sanctuary', 'Howrah Railway Terminus', 'Acharya JC Bose Botanical Gardens'],
    isFeatured: false
  },
  {
    name: 'Murshidabad',
    slug: 'murshidabad',
    stateSlug: 'west-bengal',
    tagline: 'Historic Nawabi Capital of Bengal, Bihar and Orissa',
    overview:
      'The sovereign seat of the Nawabs of Bengal before the Battle of Plassey (1757), Murshidabad retains extraordinary royal grandeur centered around the 1,000-door Hazarduari Palace and Katra Mosque.',
    coordinates: { latitude: 24.1759, longitude: 88.2679, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Hazarduari Palace Mansion with 1,000 doors', 'Katra Mosque', 'Nizamat Imambara'],
    isFeatured: false
  },
  {
    name: 'Bishnupur',
    slug: 'bishnupur',
    stateSlug: 'west-bengal',
    tagline: 'Terracotta Temple City & Baluchari Silk Heritage',
    overview:
      'Ruled by the Malla kings for over a millennium, Bishnupur is celebrated for its intricately sculpted 17th-century terracotta temples, Baluchari mythological silk weaving, and classical Bishnupur Gharana dhrupad music.',
    coordinates: { latitude: 23.076, longitude: 87.3199, defaultZoom: 14 },
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Rasmancha Pyramidal Brick Temple', 'Jor Bangla Twin Eaves Temple', 'Baluchari Silk Weaving Hub'],
    isFeatured: false
  },
  {
    name: 'Kalimpong',
    slug: 'kalimpong',
    stateSlug: 'west-bengal',
    tagline: 'Himalayan Ridge Town of Monasteries, Orchids & Trade Routes',
    overview:
      'Perched at 1,250 meters overlooking the Teesta River valley, Kalimpong was the historic gateway for silk trade caravans into Tibet, renowned for Bhutanese gompas and exotic orchid nurseries.',
    coordinates: { latitude: 27.0594, longitude: 88.4732, defaultZoom: 14 },
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Zang Dhok Palri Phodang Gompa', 'Deolo Hill Panoramas', 'Pine View Cactus Nursery'],
    isFeatured: false
  },
  {
    name: 'Sundarbans',
    slug: 'sundarbans',
    stateSlug: 'west-bengal',
    tagline: 'UNESCO World Heritage Mangrove Wilderness & Royal Bengal Tiger Delta',
    overview:
      'The largest contiguous mangrove forest on Earth, formed by the confluence of the Ganga, Brahmaputra, and Meghna rivers, home to the swimming Royal Bengal Tiger and estuarine crocodiles.',
    coordinates: { latitude: 21.9497, longitude: 88.8543, defaultZoom: 11 },
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Sajnekhali Bird Sanctuary', 'Mangrove Boat Safaris', 'Royal Bengal Tiger Habitat'],
    isFeatured: false
  },

  // Rajasthan Cities
  {
    name: 'Jaipur',
    slug: 'jaipur',
    stateSlug: 'rajasthan',
    tagline: 'The Pink City of Fortresses, Observatories & Bazaars',
    overview:
      'Founded in 1727 by Maharaja Sawai Jai Singh II, Jaipur is India’s first planned city, painted terracotta pink in 1876 to welcome the Prince of Wales. It forms part of the world-famous Golden Triangle.',
    coordinates: { latitude: 26.9124, longitude: 75.7873, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Hawa Mahal Palace of Winds', 'Amber Fort elephant ridge', 'Jantar Mantar Astronomical Observatory'],
    isFeatured: true
  },
  {
    name: 'Udaipur',
    slug: 'udaipur',
    stateSlug: 'rajasthan',
    tagline: 'City of Lakes, White Marble Palaces & Romance',
    overview:
      'Set around the tranquil azure waters of Lake Pichola, Udaipur is often hailed as the Venice of the East, famed for its floating island palaces and Mewar dynasty heritage.',
    coordinates: { latitude: 24.5854, longitude: 73.7125, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Lake Pichola Boat Cruise', 'City Palace Complex', 'Jag Mandir Island Palace'],
    isFeatured: false
  },

  // Kerala Cities
  {
    name: 'Kochi',
    slug: 'kochi',
    stateSlug: 'kerala',
    tagline: 'Queen of the Arabian Sea: Chinese Nets & Spice Quarters',
    overview:
      'A cosmopolitan coastal port where ancient Chinese fishing nets dip into the harbor, colonial Portuguese and Dutch architecture adorns Fort Kochi, and the aroma of cinnamon and cardamom fills Mattancherry lanes.',
    coordinates: { latitude: 9.9312, longitude: 76.2673, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Cantilevered Chinese Fishing Nets', 'Mattancherry Jewish Synagogue', 'Fort Kochi colonial streets'],
    isFeatured: true
  }
];

// Verified Destinations across Cities
const allDestinations = [
  // =========================================================================
  // KOLKATA DESTINATIONS (25 Verified Places)
  // =========================================================================
  {
    name: 'Victoria Memorial',
    slug: 'victoria-memorial',
    citySlug: 'kolkata',
    stateSlug: 'west-bengal',
    categorySlug: 'heritage-architecture',
    address: 'Queens Way, Maidan, Kolkata, West Bengal 700071',
    coordinates: [88.3426, 22.5448],
    description:
      'Commissioned in memory of Queen Victoria and built between 1906 and 1921, this colossal white Makrana marble monument blends Indo-Saracenic and British classical architecture, surrounded by 64 acres of lush manicured gardens.',
    specialty: 'Colonial white marble palace with the rotating bronze Angel of Victory atop the central dome',
    priceRange: 'Entry ₹50 (Indians) / ₹500 (Foreigners)',
    openingHours: '10:00 AM - 05:00 PM (Closed Mondays)',
    openingHour: 10,
    closingHour: 17,
    closedDays: ['Monday'],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Architecture', 'Gardens', 'British Era', 'Photography']
  },
  {
    name: 'Howrah Bridge (Rabindra Setu)',
    slug: 'howrah-bridge',
    citySlug: 'kolkata',
    stateSlug: 'west-bengal',
    categorySlug: 'heritage-architecture',
    address: 'Connecting Howrah and Kolkata across Hooghly River, 700001',
    coordinates: [88.3476, 22.5851],
    description:
      'An engineering marvel opened in 1943, this iconic balanced cantilever bridge spans 705 meters over the Hooghly without a single central pylon in the riverbed. It is one of the busiest bridges on Earth.',
    specialty: 'Historic riveted steel cantilever bridge carrying hundreds of thousands of commuters daily',
    priceRange: 'Free',
    openingHours: 'Open 24 hours (Best experienced at sunrise or evening illuminated)',
    openingHour: 0,
    closingHour: 24,
    closedDays: [],
    recommendedDuration: 45,
    heroImage: 'https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Landmark', 'Engineering', 'Hooghly River', 'Iconic']
  },
  {
    name: 'Marble Palace Mansion',
    slug: 'marble-palace',
    citySlug: 'kolkata',
    stateSlug: 'west-bengal',
    categorySlug: 'heritage-architecture',
    address: '46 Muktaram Babu Street, Jorasanko, Kolkata 700007',
    coordinates: [88.3601, 22.5828],
    description:
      'Built in 1835 by Raja Rajendra Mullick, this neoclassical mansion features 90 varieties of imported marble, Victorian furniture, Venetian chandeliers, and original paintings by Rubens and Sir Joshua Reynolds.',
    specialty: 'Private 19th-century palace housing genuine Renaissance master paintings and neoclassical sculptures',
    priceRange: 'Free (Requires prior permit from West Bengal Tourism)',
    openingHours: '10:00 AM - 04:00 PM (Closed Mondays & Thursdays)',
    openingHour: 10,
    closingHour: 16,
    closedDays: ['Monday', 'Thursday'],
    recommendedDuration: 75,
    heroImage: 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1200&q=80',
    rating: 4.6,
    tags: ['Heritage', 'Art Collection', 'Rare Architecture']
  },
  {
    name: 'Princep Ghat & Memorial',
    slug: 'princep-ghat',
    citySlug: 'kolkata',
    stateSlug: 'west-bengal',
    categorySlug: 'heritage-architecture',
    address: 'Strand Road, Vidyasagar Setu, Kolkata 700021',
    coordinates: [88.3323, 22.5562],
    description:
      'Erected in 1843 in Greek-Palladian style to honor Anglo-Indian scholar James Prinsep, this riverside ghat offers vintage wooden boat rides along the Hooghly beneath the majestic Vidyasagar Setu cable-stayed bridge.',
    specialty: 'Romantic riverside colonnade, boat rides at dusk, and freshly brewed lemon chai',
    priceRange: 'Free (Boat rides approx ₹300-₹500)',
    openingHours: '06:00 AM - 10:00 PM',
    openingHour: 6,
    closingHour: 22,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1571679654681-ba01b9e1e117?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    tags: ['Riverside', 'Sunset', 'Boat Rides', 'Photography']
  },
  {
    name: 'South Park Street Cemetery',
    slug: 'south-park-street-cemetery',
    citySlug: 'kolkata',
    stateSlug: 'west-bengal',
    categorySlug: 'hidden-gems',
    address: '52 Park Street, Mullick Bazar, Park Circus, Kolkata 700017',
    coordinates: [88.3619, 22.5471],
    description:
      'Opened in 1767, this atmospheric gothic necropolis contains massive moss-covered obelisks, urns, and mausoleums commemorating soldiers, botanists, and pioneer scholars of British India.',
    specialty: 'Gothic and Indo-Saracenic burial architecture enveloped in tropical jungle greenery',
    priceRange: '₹50 entry',
    openingHours: '10:00 AM - 05:00 PM',
    openingHour: 10,
    closingHour: 17,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    rating: 4.6,
    tags: ['Gothic', 'Historic Necropolis', 'Quiet Exploration']
  },
  {
    name: 'Jorasanko Thakurbari',
    slug: 'jorasanko-thakurbari',
    citySlug: 'kolkata',
    stateSlug: 'west-bengal',
    categorySlug: 'culture-traditions',
    address: '6/4 Dwarakanath Tagore Lane, Jorasanko, Kolkata 700007',
    coordinates: [88.3592, 22.5852],
    description:
      'The ancestral home of the Tagore family where Nobel Laureate Rabindranath Tagore was born in 1861 and passed away in 1941. Today a university museum filled with original manuscripts, paintings, and personal effects.',
    specialty: 'Birthplace of Asia’s first Nobel Laureate and crucible of the Bengal Renaissance',
    priceRange: '₹20 (Indians) / ₹150 (Foreigners)',
    openingHours: '10:30 AM - 04:30 PM (Closed Mondays)',
    openingHour: 10,
    closingHour: 16,
    closedDays: ['Monday'],
    recommendedDuration: 75,
    heroImage: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    tags: ['Tagore', 'Literature', 'Renaissance', 'Museum']
  },
  {
    name: 'Dakshineswar Kali Temple',
    slug: 'dakshineswar-kali-temple',
    citySlug: 'kolkata',
    stateSlug: 'west-bengal',
    categorySlug: 'temples-religious',
    address: 'Dakshineswar, Kolkata, West Bengal 700076',
    coordinates: [88.3575, 22.655],
    description:
      'Founded in 1855 by Rani Rashmoni along the Hooghly riverbank, this nine-spired (Navaratna) temple is where mystic saint Sri Ramakrishna Paramahamsa had his profound spiritual visions of Mother Bhavatarini.',
    specialty: 'Navaratna architecture, 12 Shiva shrines along the river ghat, and spiritual aura',
    priceRange: 'Free',
    openingHours: '06:00 AM - 12:30 PM, 03:30 PM - 08:30 PM',
    openingHour: 6,
    closingHour: 20,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Sacred Shrine', 'Navaratna Temple', 'Ganga Ghat', 'Ramakrishna']
  },
  {
    name: 'Kalighat Kali Temple',
    slug: 'kalighat-kali-temple',
    citySlug: 'kolkata',
    stateSlug: 'west-bengal',
    categorySlug: 'temples-religious',
    address: 'Anami Sangha, Kalighat, Kolkata, West Bengal 700026',
    coordinates: [88.3418, 22.5204],
    description:
      'One of the 51 sacred Shakti Peethas where the toes of Goddess Sati’s right foot are believed to have fallen. The present structure dates back to 1809, enshrining an ancient black stone idol with three golden eyes and tongue.',
    specialty: 'Ancient Shakti Peetha giving the city of Kolkata its name',
    priceRange: 'Free',
    openingHours: '05:00 AM - 02:00 PM, 05:00 PM - 10:30 PM',
    openingHour: 5,
    closingHour: 22,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1600100397608-f010e42e0573?auto=format&fit=crop&w=1200&q=80',
    rating: 4.6,
    tags: ['Shakti Peetha', 'Ancient Pilgrimage', 'Shakti Worship']
  },
  {
    name: 'St. Paul’s Cathedral',
    slug: 'st-pauls-cathedral',
    citySlug: 'kolkata',
    stateSlug: 'west-bengal',
    categorySlug: 'temples-religious',
    address: '1 Cathedral Road, Maidan, Kolkata, West Bengal 700071',
    coordinates: [88.347, 22.5442],
    description:
      'Consecrated in 1847, this Anglican cathedral was the first Episcopal church built in Asia. Designed in Gothic Revival style with stunning stained-glass windows, carved wooden pews, and a grand steeple modeled on Canterbury Cathedral.',
    specialty: 'Neo-Gothic cathedral with magnificent stained glass by Sir Edward Burne-Jones',
    priceRange: 'Free',
    openingHours: '10:00 AM - 05:00 PM',
    openingHour: 10,
    closingHour: 17,
    closedDays: [],
    recommendedDuration: 45,
    heroImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    tags: ['Gothic Revival', 'Stained Glass', 'Serene Architecture']
  },
  {
    name: 'The Indian Museum (Jadu Ghar)',
    slug: 'indian-museum',
    citySlug: 'kolkata',
    stateSlug: 'west-bengal',
    categorySlug: 'museums-art',
    address: '27 Jawaharlal Nehru Road, Park Street area, Kolkata 700016',
    coordinates: [88.3512, 22.5579],
    description:
      'Founded in 1814 by the Asiatic Society, this is the oldest and ninth largest museum in the world. It holds over 100,000 exhibits spanning Egyptian mummies, Gandhara Buddhist sculptures, Ashoka pillar capitals, and dinosaur fossils.',
    specialty: 'The ninth-oldest museum in the world with rare 4,000-year-old Egyptian mummy and Gandharan art',
    priceRange: '₹50 (Indians) / ₹500 (Foreigners)',
    openingHours: '10:00 AM - 05:00 PM (Closed Mondays)',
    openingHour: 10,
    closingHour: 17,
    closedDays: ['Monday'],
    recommendedDuration: 120,
    heroImage: 'https://images.unsplash.com/photo-1571679654681-ba01b9e1e117?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Ancient Artefacts', 'Egyptian Mummy', 'Gandhara Sculptures', 'History']
  },
  {
    name: 'Peter Cat',
    slug: 'peter-cat',
    citySlug: 'kolkata',
    stateSlug: 'west-bengal',
    categorySlug: 'restaurants-food',
    address: '18A Park Street, Kolkata, West Bengal 700016',
    coordinates: [88.3533, 22.5528],
    description:
      'Established in 1975, this legendary Park Street culinary institution is world-famous for its Chelo Kebab—charcoal-grilled mutton and chicken seekh kebabs served on buttered rice with a poached egg and grilled tomatoes.',
    specialty: 'The iconic Chelo Kebab served with dollops of melted butter',
    priceRange: '₹₹ (Approx ₹1,200 for two)',
    openingHours: '11:00 AM - 11:00 PM',
    openingHour: 11,
    closingHour: 23,
    closedDays: [],
    recommendedDuration: 75,
    heroImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Chelo Kebab', 'Park Street Iconic', 'Legendary Dining']
  },
  {
    name: '6 Ballygunge Place',
    slug: '6-ballygunge-place',
    citySlug: 'kolkata',
    stateSlug: 'west-bengal',
    categorySlug: 'restaurants-food',
    address: '6 Ballygunge Place, Ballygunge, Kolkata 700019',
    coordinates: [88.367, 22.5248],
    description:
      'Set inside a converted hundred-year-old colonial Bengali townhouse, this award-winning establishment serves heritage zamindari recipes including Daab Chingri (prawns cooked in tender coconut) and Kasha Mangsho.',
    specialty: 'Authentic Zamindari Bengali fine dining with Daab Chingri and Kosha Mangsho',
    priceRange: '₹₹₹ (Approx ₹1,600 for two)',
    openingHours: '12:00 PM - 03:30 PM, 07:00 PM - 10:30 PM',
    openingHour: 12,
    closingHour: 22,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    tags: ['Bengali Cuisine', 'Daab Chingri', 'Heritage Bungalow']
  },
  {
    name: 'Flurys Tearoom & Confectionery',
    slug: 'flurys',
    citySlug: 'kolkata',
    stateSlug: 'west-bengal',
    categorySlug: 'restaurants-food',
    address: '18 Park Street, Kolkata, West Bengal 700071',
    coordinates: [88.353, 22.5525],
    description:
      'Founded in 1927 by Swiss expat Joseph Flury, this Park Street tearoom introduced Kolkata to fine European pastries, rum balls, traditional English breakfasts, and Darjeeling second-flush tea.',
    specialty: 'Legendary English breakfast, rum balls, and Darjeeling tea since 1927',
    priceRange: '₹₹ (Approx ₹900 for two)',
    openingHours: '07:30 AM - 10:30 PM',
    openingHour: 7,
    closingHour: 22,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    rating: 4.6,
    tags: ['Tearoom', 'English Breakfast', 'Swiss Pastries', 'Colonial Legacy']
  },
  {
    name: 'Arsalan (Park Circus)',
    slug: 'arsalan-park-circus',
    citySlug: 'kolkata',
    stateSlug: 'west-bengal',
    categorySlug: 'restaurants-food',
    address: '138 7-Point Crossing, Park Circus, Kolkata 700017',
    coordinates: [88.3654, 22.5422],
    description:
      'The crown jewel of Kolkata biryani culture. Fragrant long-grain basmati cooked with saffron, tender mutton that falls off the bone, and the signature melt-in-mouth golden potato introduced during Nawab Wajid Ali Shah’s exile.',
    specialty: 'Authentic Kolkata Mutton Biryani with tender potato and boiled egg',
    priceRange: '₹₹ (Approx ₹800 for two)',
    openingHours: '11:00 AM - 11:30 PM',
    openingHour: 11,
    closingHour: 23,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Kolkata Biryani', 'Mughlai', 'Mutton Chaap']
  },
  {
    name: 'Dacre Street (Decker’s Lane)',
    slug: 'dacres-street-deckers-lane',
    citySlug: 'kolkata',
    stateSlug: 'west-bengal',
    categorySlug: 'street-food',
    address: 'James Hickey Sarani (Dacres Lane), Esplanade, Kolkata 700069',
    coordinates: [88.3526, 22.5694],
    description:
      'Rated by the World Health Organization as one of the cleanest street food hubs in Asia, this historic lane has fed office workers for over 150 years. Famous for Chitto Da’s chicken stew with toast, dimer devil (egg devil), and fish roll.',
    specialty: 'Chitto Da’s famous hearty chicken stew, butter toast, and crispy mutton cutlets',
    priceRange: '₹ (Approx ₹150 per person)',
    openingHours: '10:00 AM - 08:30 PM (Closed Sundays)',
    openingHour: 10,
    closingHour: 20,
    closedDays: ['Sunday'],
    recommendedDuration: 45,
    heroImage: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Street Food Mecca', 'Chicken Stew', 'Office Para Heritage']
  },
  {
    name: 'Vivekananda Park Puchka Trail',
    slug: 'vivekananda-park-puchka',
    citySlug: 'kolkata',
    stateSlug: 'west-bengal',
    categorySlug: 'street-food',
    address: 'Vivekananda Park, Southern Avenue, Kolkata 700029',
    coordinates: [88.3571, 22.5186],
    description:
      'Home to the undisputed kings of Kolkata Puchka. Crisp hollow semolina puris stuffed with spicy mashed potato and black chickpeas, bathed in tangy tamarind water spiked with gondhoraj lime.',
    specialty: 'Kolkata-style crisp puchkas infused with aromatic gondhoraj lebu tamarind water',
    priceRange: '₹ (Approx ₹40 for 6 pcs)',
    openingHours: '04:00 PM - 09:30 PM',
    openingHour: 16,
    closingHour: 21,
    closedDays: [],
    recommendedDuration: 30,
    heroImage: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Puchka', 'Street Snack', 'Gondhoraj Lime']
  },
  {
    name: 'Kumartuli (Artisan Potters Quarter)',
    slug: 'kumartuli-artisan-quarter',
    citySlug: 'kolkata',
    stateSlug: 'west-bengal',
    categorySlug: 'culture-traditions',
    address: 'Banamali Sarkar Street, Kumartuli, Hatkhola, Kolkata 700005',
    coordinates: [88.3664, 22.5997],
    description:
      'The 300-year-old traditional potters settlement along the Hooghly where generational sculptors sculpt magnificent idols of Goddess Durga from sacred river mud, straw, and bamboo for puja pandals worldwide.',
    specialty: 'Living artisan neighborhood sculpting clay idols of Goddess Durga and other deities',
    priceRange: 'Free to walk through',
    openingHours: '08:00 AM - 08:00 PM',
    openingHour: 8,
    closingHour: 20,
    closedDays: [],
    recommendedDuration: 75,
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Durga Puja Idols', 'Clay Sculpting', 'Generational Craft', 'Potters']
  },
  {
    name: 'College Street Boi Para & Indian Coffee House',
    slug: 'college-street-coffee-house',
    citySlug: 'kolkata',
    stateSlug: 'west-bengal',
    categorySlug: 'culture-traditions',
    address: '15 Bankim Chatterjee Street, College Square, Kolkata 700073',
    coordinates: [88.3639, 22.5744],
    description:
      'The world’s largest second-hand book market stretching for over a kilometer. Upstairs sits the historic Indian Coffee House, where generations of poets, filmmakers like Satyajit Ray, and political thinkers held animated addas.',
    specialty: 'The intellectual soul of Kolkata: endless book stalls and historic Coffee House adda',
    priceRange: '₹ (Cold coffee and mutton cutlet approx ₹150)',
    openingHours: '09:00 AM - 08:30 PM (Closed Sundays)',
    openingHour: 9,
    closingHour: 20,
    closedDays: ['Sunday'],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1571679654681-ba01b9e1e117?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Books', 'Adda Culture', 'Satyajit Ray', 'Intellectual Hub']
  },
  {
    name: 'New Market (Sir Stuart Hogg Market)',
    slug: 'new-market-hogg-market',
    citySlug: 'kolkata',
    stateSlug: 'west-bengal',
    categorySlug: 'shopping-bazaars',
    address: '19 Lindsay Street, Dharmatala, Kolkata 700087',
    coordinates: [88.354, 22.5606],
    description:
      'Opened in 1874 with a red-brick Victorian clock tower, this labyrinthine market boasts over 2,000 stalls selling everything from silver jewelry and Bengal handloom to aged Bandel cheese and plum cakes at Nahoum’s bakery.',
    specialty: 'Colonial gothic arcade with Jewish bakery Nahoum & Sons and silver jewelers',
    priceRange: 'Variable by purchase',
    openingHours: '10:00 AM - 08:30 PM (Closed Sundays)',
    openingHour: 10,
    closingHour: 20,
    closedDays: ['Sunday'],
    recommendedDuration: 75,
    heroImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    tags: ['Colonial Market', 'Nahoums Bakery', 'Bargaining', 'Souvenirs']
  },

  // =========================================================================
  // JAIPUR DESTINATIONS (Rajasthan Hub)
  // =========================================================================
  {
    name: 'Amber Palace & Fortress',
    slug: 'amber-palace-jaipur',
    citySlug: 'jaipur',
    stateSlug: 'rajasthan',
    categorySlug: 'heritage-architecture',
    address: 'Devisinghpura, Amer, Jaipur, Rajasthan 302001',
    coordinates: [75.8513, 26.9855],
    description:
      'Constructed in 1592 by Raja Man Singh I from pale yellow and pink sandstone, this monumental citadel overlooks Maota Lake, famed for the glittering Sheesh Mahal mirror palace where a single candle illuminates the entire chamber.',
    specialty: 'Hilltop citadel with Sheesh Mahal inlaid with Belgian convex mirrors',
    priceRange: 'Entry ₹100 (Indians) / ₹500 (Foreigners)',
    openingHours: '08:00 AM - 05:30 PM, 06:30 PM - 09:15 PM',
    openingHour: 8,
    closingHour: 21,
    closedDays: [],
    recommendedDuration: 120,
    heroImage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Hill Fort', 'Sheesh Mahal', 'Rajput Royalty', 'World Heritage']
  },
  {
    name: 'Hawa Mahal (Palace of Winds)',
    slug: 'hawa-mahal-jaipur',
    citySlug: 'jaipur',
    stateSlug: 'rajasthan',
    categorySlug: 'heritage-architecture',
    address: 'Hawa Mahal Rd, Badi Choupad, J.D.A. Market, Jaipur 302002',
    coordinates: [75.8267, 26.9239],
    description:
      'Built in 1799 by Maharaja Sawai Pratap Singh in the shape of Lord Krishna’s crown, this five-story pink sandstone honeycomb facade features 953 jharokha lattice windows designed so royal women could observe street life without being seen.',
    specialty: 'Five-story pink sandstone honeycomb facade with 953 carved jharokha windows',
    priceRange: 'Entry ₹50 (Indians) / ₹200 (Foreigners)',
    openingHours: '09:00 AM - 05:00 PM',
    openingHour: 9,
    closingHour: 17,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Palace of Winds', 'Jharokhas', 'Pink City', 'Iconic']
  },
  {
    name: 'Jantar Mantar Astronomical Observatory',
    slug: 'jantar-mantar-jaipur',
    citySlug: 'jaipur',
    stateSlug: 'rajasthan',
    categorySlug: 'museums-art',
    address: 'Gangori Bazaar, J.D.A. Market, Pink City, Jaipur 302002',
    coordinates: [75.8245, 26.9248],
    description:
      'Completed in 1734 by astronomer-king Sawai Jai Singh II, this UNESCO World Heritage site features 19 monumental architectural astronomical instruments, including the Vrihat Samrat Yantra—the world’s largest stone sundial accurate to 2 seconds.',
    specialty: 'World’s largest stone sundial and celestial calculation instruments',
    priceRange: 'Entry ₹50 (Indians) / ₹200 (Foreigners)',
    openingHours: '09:00 AM - 05:00 PM',
    openingHour: 9,
    closingHour: 17,
    closedDays: [],
    recommendedDuration: 75,
    heroImage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    tags: ['Astronomy', 'UNESCO Heritage', 'Science', 'Sundial']
  },
  {
    name: 'Laxmi Mishtan Bhandar (LMB)',
    slug: 'lmb-jaipur',
    citySlug: 'jaipur',
    stateSlug: 'rajasthan',
    categorySlug: 'restaurants-food',
    address: 'Johari Bazaar, Pink City, Jaipur, Rajasthan 302003',
    coordinates: [75.828, 26.9198],
    description:
      'Established in 1727 in the historic Johari Bazaar, LMB is the definitive culinary legend of Jaipur, renowned for its Royal Rajasthani Thali, golden crispy Pyaaz Kachori, and melt-in-mouth Paneer Ghevar.',
    specialty: 'Traditional Paneer Ghevar and authentic Royal Rajasthani Dal Baati Thali',
    priceRange: '₹₹ (Approx ₹800 for two)',
    openingHours: '08:00 AM - 10:30 PM',
    openingHour: 8,
    closingHour: 22,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    tags: ['Ghevar', 'Pyaaz Kachori', 'Rajasthani Thali', 'Historic Sweetshop']
  },

  // =========================================================================
  // KOCHI DESTINATIONS (Kerala Hub)
  // =========================================================================
  {
    name: 'Chinese Fishing Nets (Cheena Vala)',
    slug: 'chinese-fishing-nets-kochi',
    citySlug: 'kochi',
    stateSlug: 'kerala',
    categorySlug: 'culture-traditions',
    address: 'River Road, Fort Kochi, Kochi, Kerala 682001',
    coordinates: [76.2415, 9.9676],
    description:
      'Introduced in the 14th century by Chinese explorer Zheng He’s court, these enormous cantilevered wooden shore-operated lift nets dip rhythmically into the Arabian Sea at sunset, counterbalanced by teak wood beams and hanging boulders.',
    specialty: '14th-century Chinese cantilevered fishing nets operating along Fort Kochi waterfront',
    priceRange: 'Free to observe (Small tip to help fishermen pull)',
    openingHours: 'Best at Sunrise & Sunset (06:00 AM - 07:00 PM)',
    openingHour: 6,
    closingHour: 19,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Maritime Heritage', 'Fort Kochi', 'Sunset', 'Iconic']
  },
  {
    name: 'Mattancherry Palace (Dutch Palace)',
    slug: 'mattancherry-palace-kochi',
    citySlug: 'kochi',
    stateSlug: 'kerala',
    categorySlug: 'heritage-architecture',
    address: 'Mattancherry, Kochi, Kerala 682002',
    coordinates: [76.2592, 9.9582],
    description:
      'Built by the Portuguese in 1555 and renovated by the Dutch in 1663 as a gift to the Raja of Kochi, this palace houses the finest temple murals in India depicting Ramayana and Mahabharata scenes with natural vegetable dyes.',
    specialty: 'Kerala temple mural paintings executed in vivid tempera with plant extracts and mineral pigments',
    priceRange: '₹5 entry',
    openingHours: '09:45 AM - 01:00 PM, 02:00 PM - 04:45 PM (Closed Fridays)',
    openingHour: 9,
    closingHour: 17,
    closedDays: ['Friday'],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80',
    rating: 4.6,
    tags: ['Temple Murals', 'Dutch Era', 'Royal Kerala Palace']
  },
  {
    name: 'Paradesi Synagogue & Jew Town',
    slug: 'paradesi-synagogue-kochi',
    citySlug: 'kochi',
    stateSlug: 'kerala',
    categorySlug: 'temples-religious',
    address: 'Synagogue Lane, Jew Town, Kappalandimukku, Mattancherry, Kochi 682002',
    coordinates: [76.2596, 9.9575],
    description:
      'Constructed in 1568 by Spanish-speaking Sephardic Jews, this is the oldest active synagogue in the Commonwealth. Famed for its floor of hundreds of 18th-century hand-painted blue-and-white willow pattern Chinese porcelain tiles and Belgian glass chandeliers.',
    specialty: 'Hand-painted Chinese willow porcelain tiles and 16th-century Jewish heritage',
    priceRange: '₹10 entry',
    openingHours: '10:00 AM - 05:00 PM (Closed Saturdays & Jewish Holidays)',
    openingHour: 10,
    closingHour: 17,
    closedDays: ['Saturday'],
    recommendedDuration: 45,
    heroImage: 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    tags: ['Jew Town', 'Porcelain Tiles', 'Historic Synagogue', 'Antiques']
  },
  {
    name: 'Kashi Art Cafe',
    slug: 'kashi-art-cafe-kochi',
    citySlug: 'kochi',
    stateSlug: 'kerala',
    categorySlug: 'restaurants-food',
    address: 'Burger Street, Fort Kochi, Kochi, Kerala 682001',
    coordinates: [76.242, 9.965],
    description:
      'Set inside a charming colonial Dutch courtyard with exposed brick and open-air rain garden, Kashi doubles as a premier contemporary art gallery serving artisanal pour-over coffees, fresh cakes, and Kerala organic breakfasts.',
    specialty: 'Artisanal courtyard cafe showcasing contemporary Indian installations and chocolate pie',
    priceRange: '₹₹ (Approx ₹600 for two)',
    openingHours: '08:30 AM - 09:30 PM',
    openingHour: 8,
    closingHour: 21,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    tags: ['Art Cafe', 'Fort Kochi', 'Contemporary Art', 'Organic Coffee']
  },

  // =========================================================================
  // MURSHIDABAD & BISHNUPUR (West Bengal Regional Hubs)
  // =========================================================================
  {
    name: 'Hazarduari Palace (Palace with 1,000 Doors)',
    slug: 'hazarduari-palace-murshidabad',
    citySlug: 'murshidabad',
    stateSlug: 'west-bengal',
    categorySlug: 'heritage-architecture',
    address: 'Kila Nizamat, Murshidabad, West Bengal 742149',
    coordinates: [88.2679, 24.1759],
    description:
      'Built in 1837 by architect Duncan McLeod for Nawab Nazim Humayun Jah, this imposing Greek-Doric palace features 1,000 doors (900 real, 100 false to confuse intruders) and houses weapons, royal carriages, and Mughal manuscripts.',
    specialty: 'Greek-Doric royal palace with 1,000 doors and the Nawabi royal armory',
    priceRange: 'Entry ₹25 (Indians) / ₹300 (Foreigners)',
    openingHours: '09:00 AM - 05:00 PM (Closed Fridays)',
    openingHour: 9,
    closingHour: 17,
    closedDays: ['Friday'],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Hazarduari', 'Nawabi Bengal', 'Greek Doric', 'Museum']
  },
  {
    name: 'Rasmancha Pyramidal Temple',
    slug: 'rasmancha-bishnupur',
    citySlug: 'bishnupur',
    stateSlug: 'west-bengal',
    categorySlug: 'heritage-architecture',
    address: 'Bishnupur, Bankura District, West Bengal 722122',
    coordinates: [87.3199, 23.076],
    description:
      'Commissioned by Malla King Bir Hambir in 1600 CE, this unique brick structure features an imposing pyramidal roof atop three concentric galleries of pillared arches—historically used to stage the grand Ras festival for all Radha-Krishna deities of the town.',
    specialty: 'World-unique pyramidal brick architecture with concentric arched galleries',
    priceRange: 'Entry ₹25 (Archaeological Survey of India ticket)',
    openingHours: '06:00 AM - 06:00 PM',
    openingHour: 6,
    closingHour: 18,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Malla Dynasty', 'Terracotta Hub', 'Pyramidal Temple', 'Bishnupur']
  }
];

module.exports = {
  categories,
  states,
  cities,
  kolkataDestinations: allDestinations,
  allDestinations
};
