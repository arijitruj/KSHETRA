/**
 * Seed Destinations Part 4
 * Comprehensive additions ensuring EVERY single Indian State & UT has multiple
 * verified landmark destinations with precise [longitude, latitude] coordinates.
 */

const destinationsPart4 = [
  // CHHATTISGARH
  {
    name: 'Chitrakote Waterfalls',
    slug: 'chitrakote-falls-bastar',
    citySlug: 'raipur',
    stateSlug: 'chhattisgarh',
    categorySlug: 'nature-parks',
    address: 'Indravati River Gorge, Bastar District, Chhattisgarh',
    coordinates: [81.7064, 19.2015],
    heroImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    description: 'Known as the Niagara of India, Chitrakote is a majestic 300-metre wide horseshoe waterfall plunging off the forested Bastar plateau.',
    specialty: 'Formed where the sacred Indravati river flows through dense Sal jungles, central to the indigenous folklore of Bastar.',
    recommendedDuration: 90,
    visitingHours: { open: '06:00', close: '18:30', closedDays: [] },
    entryFee: { domestic: 30, international: 100, currency: 'INR' },
    tags: ['Waterfalls', 'Nature', 'Bastar', 'Indravati']
  },
  {
    name: 'Bhoramdeo Temple Complex',
    slug: 'bhoramdeo-temple-chhattisgarh',
    citySlug: 'raipur',
    stateSlug: 'chhattisgarh',
    categorySlug: 'heritage-architecture',
    address: 'Chhapri, Kawardha District, Chhattisgarh',
    coordinates: [81.2500, 22.1167],
    heroImage: 'https://images.unsplash.com/photo-1609137144820-7f28247076a0?auto=format&fit=crop&w=1200&q=80',
    description: 'A 1,000-year-old Nagara stone temple nestled in the Maikal hills, acclaimed as the Khajuraho of Chhattisgarh.',
    specialty: 'Commissioned by the Nagavanshi dynasty between the 7th and 11th centuries with intricate erotic and mythological reliefs.',
    recommendedDuration: 90,
    visitingHours: { open: '06:00', close: '18:00', closedDays: [] },
    entryFee: { domestic: 25, international: 100, currency: 'INR' },
    tags: ['Nagara Temple', 'Sculptures', 'Nagavanshi', 'Heritage']
  },

  // DADRA & NAGAR HAVELI AND DAMAN & DIU
  {
    name: 'Moti Daman Portuguese Fort',
    slug: 'moti-daman-fort',
    citySlug: 'daman',
    stateSlug: 'dadra-and-nagar-haveli-and-daman-and-diu',
    categorySlug: 'heritage-architecture',
    address: 'Moti Daman, Daman 396220',
    coordinates: [72.8273, 20.4132],
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    description: 'A massive 16th-century Portuguese fortress enclosing cobblestone avenues, colonial administrative quarters, and ancient ramparts overlooking the Damanganga river.',
    specialty: 'Built in 1559 AD to repel Mughal naval offensives and guard the Portuguese overseas territory of Estado da Índia.',
    recommendedDuration: 90,
    visitingHours: { open: '08:00', close: '18:00', closedDays: [] },
    entryFee: { domestic: 20, international: 100, currency: 'INR' },
    tags: ['Portuguese Fort', 'Bastions', 'Colonial', 'Ocean View']
  },
  {
    name: 'Jampore Beach',
    slug: 'jampore-beach-daman',
    citySlug: 'daman',
    stateSlug: 'dadra-and-nagar-haveli-and-daman-and-diu',
    categorySlug: 'nature-parks',
    address: 'Near Jampore Village, Daman 396220',
    coordinates: [72.8361, 20.3789],
    heroImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    description: 'A serene black-sand beach bordered by towering casuarina groves along the calm waters of the Arabian Sea.',
    specialty: 'Historic trade anchorage for spice caravels sailing between Daman, Surat, and the Persian Gulf.',
    recommendedDuration: 90,
    visitingHours: { open: '06:00', close: '20:00', closedDays: [] },
    entryFee: { domestic: 0, international: 0, currency: 'INR' },
    tags: ['Beach', 'Casuarina', 'Arabian Sea', 'Sunset']
  },

  // JHARKHAND
  {
    name: 'Hundru Waterfalls',
    slug: 'hundru-falls-ranchi',
    citySlug: 'ranchi',
    stateSlug: 'jharkhand',
    categorySlug: 'nature-parks',
    address: 'Purulia Road, Ranchi District, Jharkhand',
    coordinates: [85.5997, 23.4475],
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    description: 'A thunderous 98-metre cascade where the Subarnarekha river plunges down rugged granite cliffs of the Chota Nagpur plateau.',
    specialty: 'Geological pride of Jharkhand and a revered natural sanctuary among indigenous Munda and Oraon communities.',
    recommendedDuration: 90,
    visitingHours: { open: '06:00', close: '17:30', closedDays: [] },
    entryFee: { domestic: 20, international: 50, currency: 'INR' },
    tags: ['Subarnarekha', 'Waterfall', 'Chota Nagpur', 'Granite Cliffs']
  },
  {
    name: 'Baidyanath Jyotirlinga Temple',
    slug: 'baidyanath-dham-deoghar',
    citySlug: 'ranchi',
    stateSlug: 'jharkhand',
    categorySlug: 'temples-religious',
    address: 'Shivganga Muhalla, Deoghar, Jharkhand 814112',
    coordinates: [86.7000, 24.4925],
    heroImage: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80',
    description: 'One of the twelve sacred Jyotirlingas in Hinduism, attracting millions of barefoot Kanwariyas during the holy Shravan pilgrimage.',
    specialty: 'Associated with the legend of Ravana offering his ten heads to Lord Shiva; revered since ancient Puranic antiquity.',
    recommendedDuration: 90,
    visitingHours: { open: '04:00', close: '21:00', closedDays: [] },
    entryFee: { domestic: 0, international: 0, currency: 'INR' },
    tags: ['Jyotirlinga', 'Shiva', 'Pilgrimage', 'Deoghar']
  },

  // LAKSHADWEEP
  {
    name: 'Kavaratti Marine Aquarium & Atoll',
    slug: 'kavaratti-marine-aquarium',
    citySlug: 'kavaratti',
    stateSlug: 'lakshadweep',
    categorySlug: 'nature-parks',
    address: 'Beach Road, Kavaratti, Lakshadweep 682555',
    coordinates: [72.6369, 10.5667],
    heroImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
    description: 'Crystal-clear lagoons showcasing live coral reefs, sea turtles, clownfish, and the rich marine biodiversity of the Arabian Sea.',
    specialty: 'Administrative capital of the Lakshadweep Union Territory with ancient stone-carved Ujra mosques.',
    recommendedDuration: 90,
    visitingHours: { open: '09:00', close: '18:00', closedDays: [] },
    entryFee: { domestic: 50, international: 150, currency: 'INR' },
    tags: ['Coral Reef', 'Lagoon', 'Marine Life', 'Atoll']
  },
  {
    name: 'Bangaram Island Lagoon',
    slug: 'bangaram-island-lagoon',
    citySlug: 'kavaratti',
    stateSlug: 'lakshadweep',
    categorySlug: 'nature-parks',
    address: 'Bangaram Atoll, Lakshadweep 682553',
    coordinates: [72.2889, 10.9417],
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    description: 'An uninhabited tear-drop shaped tropical paradise encircled by luminous turquoise lagoons, white coral sand, and phosphorescent plankton.',
    specialty: 'Pristine biosphere reserve celebrated globally for world-class scuba diving and maritime conservation.',
    recommendedDuration: 90,
    visitingHours: { open: '06:00', close: '19:00', closedDays: [] },
    entryFee: { domestic: 100, international: 300, currency: 'INR' },
    tags: ['Turquoise Lagoon', 'Scuba', 'Phosphorescence', 'Paradise']
  },

  // MIZORAM
  {
    name: "Solomon's Temple",
    slug: 'solomons-temple-aizawl',
    citySlug: 'aizawl',
    stateSlug: 'mizoram',
    categorySlug: 'heritage-architecture',
    address: 'Chawlhhmun, Aizawl, Mizoram 796009',
    coordinates: [92.7483, 23.7167],
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    description: 'A magnificent white marble cathedral built on the crest of Aizawl hills with four soaring pillars and lush biblical courtyard gardens.',
    specialty: 'Designed and constructed over two decades by the Kohhran Thianghlim church as a peaceful sanctuary for global fellowship.',
    recommendedDuration: 90,
    visitingHours: { open: '09:00', close: '17:00', closedDays: [] },
    entryFee: { domestic: 0, international: 0, currency: 'INR' },
    tags: ['White Marble', 'Cathedral', 'Aizawl', 'Hills']
  },
  {
    name: 'Vantawng Falls & Valley',
    slug: 'vantawng-falls-serchhip',
    citySlug: 'aizawl',
    stateSlug: 'mizoram',
    categorySlug: 'nature-parks',
    address: 'Vanva River, Thenzawl, Serchhip District, Mizoram',
    coordinates: [92.9300, 23.2800],
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    description: 'The highest two-tiered waterfall in Mizoram, plunging 229 metres amidst dense bamboo groves and mist-shrouded green cliffs.',
    specialty: 'Named after Vantawnga, a legendary swimmer whose aquatic feats are immortalized in Mizo folk songs.',
    recommendedDuration: 90,
    visitingHours: { open: '07:00', close: '17:00', closedDays: [] },
    entryFee: { domestic: 20, international: 50, currency: 'INR' },
    tags: ['Two-Tier Waterfall', 'Bamboo Forest', 'Mizo Highlands']
  },

  // BIHAR ADDITION
  {
    name: 'Ancient Nalanda University Ruins',
    slug: 'nalanda-university-ruins',
    citySlug: 'patna',
    stateSlug: 'bihar',
    categorySlug: 'heritage-architecture',
    address: 'Bargaon, Nalanda District, Bihar 803111',
    coordinates: [85.4450, 25.1357],
    heroImage: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
    description: 'UNESCO World Heritage site preserving the monumental brick stupas, monasteries, and lecture halls of the world’s first residential university.',
    specialty: 'Established in the 5th century CE under the Guptas; accommodated over 10,000 scholars including Xuanzang and Aryabhata.',
    recommendedDuration: 90,
    visitingHours: { open: '09:00', close: '17:00', closedDays: [] },
    entryFee: { domestic: 50, international: 600, currency: 'INR' },
    tags: ['UNESCO', 'Ancient University', 'Gupta Dynasty', 'Monastery']
  },

  // MADHYA PRADESH ADDITION
  {
    name: 'Gwalior Fort Citadel',
    slug: 'gwalior-fort',
    citySlug: 'khajuraho',
    stateSlug: 'madhya-pradesh',
    categorySlug: 'heritage-architecture',
    address: 'Gwalior Fort Hilltop, Gwalior, Madhya Pradesh 474008',
    coordinates: [78.1691, 26.2307],
    heroImage: 'https://images.unsplash.com/photo-1609137144820-7f28247076a0?auto=format&fit=crop&w=1200&q=80',
    description: 'Referred to by Mughal Emperor Babur as the pearl among fortresses in Hind, perched 300 feet atop a steep sandstone ridge with azure tilework.',
    specialty: 'Ruled successively by Tomars, Mughals, and Scindias; contains the legendary Man Mandir Palace and monolithic Jain statues.',
    recommendedDuration: 90,
    visitingHours: { open: '08:00', close: '18:00', closedDays: [] },
    entryFee: { domestic: 75, international: 250, currency: 'INR' },
    tags: ['Citadel', 'Man Mandir', 'Tomar Dynasty', 'Ramparts']
  },

  // JAMMU & KASHMIR ADDITIONS
  {
    name: 'Gulmarg Gondola & Apharwat Peak',
    slug: 'gulmarg-gondola',
    citySlug: 'srinagar',
    stateSlug: 'jammu-and-kashmir',
    categorySlug: 'nature-parks',
    address: 'Gulmarg Resort, Baramulla District, Jammu & Kashmir 193403',
    coordinates: [74.3800, 34.0500],
    heroImage: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80',
    description: 'One of the highest operating cable cars on earth, whisking travelers above pine-clad slopes to 14,000 feet of powdery Himalayan snow.',
    specialty: 'Named Meadow of Flowers by 16th-century Sultan Yusuf Shah; premier winter alpine sanctuary of the Pir Panjal range.',
    recommendedDuration: 90,
    visitingHours: { open: '09:00', close: '17:00', closedDays: [] },
    entryFee: { domestic: 750, international: 1200, currency: 'INR' },
    tags: ['Gondola', 'Snow', 'Pir Panjal', 'Alpine Peak']
  },
  {
    name: 'Shankaracharya Temple Hill',
    slug: 'shankaracharya-temple-srinagar',
    citySlug: 'srinagar',
    stateSlug: 'jammu-and-kashmir',
    categorySlug: 'temples-religious',
    address: 'Dalgate, Srinagar, Jammu & Kashmir 190001',
    coordinates: [74.8428, 34.0758],
    heroImage: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80',
    description: 'Ancient octagonal stone shrine dedicated to Lord Shiva, commanding a breathtaking panoramic vista of Dal Lake and Srinagar city.',
    specialty: 'Visited by philosopher-saint Adi Shankaracharya in the 9th century CE; foundations date back to Raja Gopadatya.',
    recommendedDuration: 90,
    visitingHours: { open: '06:00', close: '20:00', closedDays: [] },
    entryFee: { domestic: 0, international: 0, currency: 'INR' },
    tags: ['Stone Temple', 'Dal Lake Vista', 'Adi Shankaracharya']
  },

  // LADAKH ADDITION
  {
    name: 'Pangong Tso High-Altitude Lake',
    slug: 'pangong-tso-lake',
    citySlug: 'leh',
    stateSlug: 'ladakh',
    categorySlug: 'nature-parks',
    address: 'Changtang Plateau, Leh District, Ladakh 194101',
    coordinates: [78.6500, 33.7500],
    heroImage: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80',
    description: 'An iconic endorheic saltwater lake at 14,270 feet that shifts colors from emerald green to deep azure, ringed by dramatic barren peaks.',
    specialty: 'Famous high-altitude trans-Himalayan landmark spanning the border between India and Tibet.',
    recommendedDuration: 90,
    visitingHours: { open: '06:00', close: '18:00', closedDays: [] },
    entryFee: { domestic: 20, international: 20, currency: 'INR' },
    tags: ['High Altitude Lake', 'Azure Water', 'Changtang', 'Pangong']
  },

  // UTTARAKHAND ADDITION
  {
    name: 'Har Ki Pauri Sacred Ghat',
    slug: 'har-ki-pauri-haridwar',
    citySlug: 'rishikesh',
    stateSlug: 'uttarakhand',
    categorySlug: 'temples-religious',
    address: 'Upper Road, Haridwar, Uttarakhand 249401',
    coordinates: [78.1750, 29.9560],
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    description: 'The holiest river ghat where the pure Ganga exits the Himalayas, famous for the magical twilight Maha Aarti with floating marigold lamps.',
    specialty: 'Built by King Vikramaditya in the 1st century BCE in memory of his brother Bharthari; epicentre of the Kumbh Mela.',
    recommendedDuration: 90,
    visitingHours: { open: '04:00', close: '22:00', closedDays: [] },
    entryFee: { domestic: 0, international: 0, currency: 'INR' },
    tags: ['Ganga Aarti', 'Haridwar', 'Kumbh Mela', 'Sacred Ghat']
  },

  // SIKKIM ADDITION
  {
    name: 'Gurudongmar Sacred Lake',
    slug: 'gurudongmar-lake-sikkim',
    citySlug: 'gangtok',
    stateSlug: 'sikkim',
    categorySlug: 'nature-parks',
    address: 'North Sikkim Plateau, Sikkim 737120',
    coordinates: [88.7083, 28.0167],
    heroImage: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80',
    description: 'One of the highest freshwater lakes on earth at 17,800 feet, revered by Buddhists and Sikhs with crystal turquoise waters surrounded by snow summits.',
    specialty: 'Blessed by Guru Padmasambhava in the 8th century; a sacred part of the lake never freezes even in bitter winter.',
    recommendedDuration: 90,
    visitingHours: { open: '07:00', close: '14:00', closedDays: [] },
    entryFee: { domestic: 50, international: 50, currency: 'INR' },
    tags: ['High Altitude', 'Guru Padmasambhava', 'Sacred Waters', 'Kanchenjunga Range']
  },

  // ASSAM ADDITION
  {
    name: 'Kaziranga One-Horned Rhino Sanctuary',
    slug: 'kaziranga-rhino-safari',
    citySlug: 'guwahati',
    stateSlug: 'assam',
    categorySlug: 'nature-parks',
    address: 'Golaghat and Nagaon, Assam 785609',
    coordinates: [93.1711, 26.5775],
    heroImage: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80',
    description: 'UNESCO World Heritage wildlife sanctuary hosting two-thirds of the planet’s great Indian one-horned rhinoceroses across lush elephant-grass floodplains.',
    specialty: 'Declared a reserve forest by Mary Curzon in 1905; India’s greatest conservation triumph along the Brahmaputra.',
    recommendedDuration: 90,
    visitingHours: { open: '05:30', close: '16:00', closedDays: [] },
    entryFee: { domestic: 100, international: 650, currency: 'INR' },
    tags: ['One Horned Rhino', 'UNESCO', 'Brahmaputra Floodplains', 'Safari']
  },

  // ANDHRA PRADESH ADDITION
  {
    name: 'Gandikota Gorge & Citadel',
    slug: 'gandikota-fort-canyon',
    citySlug: 'visakhapatnam',
    stateSlug: 'andhra-pradesh',
    categorySlug: 'heritage-architecture',
    address: 'Gandikota, Jammalamadugu, Kadapa District, Andhra Pradesh',
    coordinates: [78.2861, 14.8153],
    heroImage: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80',
    description: 'A 300-foot deep red sandstone canyon sculpted by the Pennar river, flanked by a medieval fortress, Jamia Masjid, and Ranganatha Swamy temple.',
    specialty: 'Founded in 1123 AD by Kapa Raja; celebrated in traveler accounts as the Grand Canyon of India.',
    recommendedDuration: 90,
    visitingHours: { open: '06:00', close: '18:30', closedDays: [] },
    entryFee: { domestic: 25, international: 100, currency: 'INR' },
    tags: ['Grand Canyon', 'Pennar Gorge', 'Red Sandstone', 'Citadel']
  },

  // ANDAMAN & NICOBAR ADDITION
  {
    name: 'Radhanagar Beach',
    slug: 'radhanagar-beach-havelock',
    citySlug: 'port-blair',
    stateSlug: 'andaman-and-nicobar-islands',
    categorySlug: 'nature-parks',
    address: 'Havelock Island (Swaraj Dweep), Andaman and Nicobar Islands 744211',
    coordinates: [92.9792, 11.9833],
    heroImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
    description: 'Crowned as Asia’s Best Beach by Time Magazine, known for powdery white sands, azure waters, and lush tropical mahua rainforest.',
    specialty: 'Protected ecological sanctuary showcasing the pristine biodiversity of the Bay of Bengal.',
    recommendedDuration: 90,
    visitingHours: { open: '06:00', close: '18:00', closedDays: [] },
    entryFee: { domestic: 0, international: 0, currency: 'INR' },
    tags: ['White Sand Beach', 'Havelock', 'Turquoise Waves', 'Sunset']
  },

  // ARUNACHAL PRADESH ADDITION
  {
    name: 'Sela Pass & Sela Lake',
    slug: 'sela-pass-arunachal',
    citySlug: 'tawang',
    stateSlug: 'arunachal-pradesh',
    categorySlug: 'nature-parks',
    address: 'National Highway 13, Tawang District, Arunachal Pradesh 790104',
    coordinates: [92.1000, 27.5000],
    heroImage: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=1200&q=80',
    description: 'A breathtaking high-altitude mountain pass at 13,700 feet with snow-clad crags and the sacred, mirror-like Sela Lake.',
    specialty: 'Sacred to Tibetan Buddhism; memorialized for the bravery of rifleman Jaswant Singh Rawat in the 1962 Sino-Indian War.',
    recommendedDuration: 90,
    visitingHours: { open: '06:00', close: '16:00', closedDays: [] },
    entryFee: { domestic: 0, international: 0, currency: 'INR' },
    tags: ['Mountain Pass', 'Snow Lake', 'Eastern Himalayas', 'Tawang']
  },

  // MEGHALAYA ADDITION
  {
    name: 'Nohkalikai Falls',
    slug: 'nohkalikai-falls-cherrapunji',
    citySlug: 'shillong',
    stateSlug: 'meghalaya',
    categorySlug: 'nature-parks',
    address: 'Sohra (Cherrapunji), East Khasi Hills, Meghalaya 793108',
    coordinates: [91.7100, 25.2750],
    heroImage: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80',
    description: 'India’s tallest plunge waterfall, dropping dramatically 340 metres from mist-covered Khasi plateau cliffs into an emerald lagoon.',
    specialty: 'Steeped in Khasi folklore; fed by the relentless monsoon clouds that make Sohra one of the wettest places on Earth.',
    recommendedDuration: 90,
    visitingHours: { open: '08:00', close: '17:30', closedDays: [] },
    entryFee: { domestic: 30, international: 100, currency: 'INR' },
    tags: ['Plunge Waterfall', 'Cherrapunji', 'Emerald Pool', 'Khasi Hills']
  },

  // PUDUCHERRY ADDITION
  {
    name: 'Promenade Beach & French Quarter',
    slug: 'promenade-beach-puducherry',
    citySlug: 'puducherry-town',
    stateSlug: 'puducherry',
    categorySlug: 'nature-parks',
    address: 'Goubert Avenue, White Town, Puducherry 605001',
    coordinates: [79.8350, 11.9333],
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    description: 'A 1.5-km pedestrian seaside boulevard lined with mustard French colonial mansions, heritage cafes, War Memorial, and crashing ocean waves.',
    specialty: 'Seat of French India governance from 1674 until the de facto transfer to the Indian Union in 1954.',
    recommendedDuration: 90,
    visitingHours: { open: '05:00', close: '23:00', closedDays: [] },
    entryFee: { domestic: 0, international: 0, currency: 'INR' },
    tags: ['French Riviera', 'Boulevard', 'White Town', 'Colonial']
  },

  // MANIPUR ADDITION
  {
    name: 'Kangla Fort Ancient Palace',
    slug: 'kangla-fort-imphal',
    citySlug: 'imphal',
    stateSlug: 'manipur',
    categorySlug: 'heritage-architecture',
    address: 'Kangla, Imphal, Manipur 795001',
    coordinates: [93.9425, 24.8067],
    heroImage: 'https://images.unsplash.com/photo-1626014303757-6466336e4f35?auto=format&fit=crop&w=1200&q=80',
    description: 'Ancient royal citadel on the banks of the Imphal river, housing sacred dragon sculptures (Kangla Sha), moats, and coronation halls.',
    specialty: 'Traditional seat of Meitei royalty dating back to 33 CE under King Pakhangba; focal center of Manipuri identity.',
    recommendedDuration: 90,
    visitingHours: { open: '09:00', close: '17:00', closedDays: [] },
    entryFee: { domestic: 20, international: 100, currency: 'INR' },
    tags: ['Meitei Kingdom', 'Kangla Sha', 'Royal Citadel', 'Imphal']
  },

  // NAGALAND ADDITION
  {
    name: 'Kohima War Cemetery',
    slug: 'kohima-war-cemetery',
    citySlug: 'kohima',
    stateSlug: 'nagaland',
    categorySlug: 'heritage-architecture',
    address: 'Garrison Hill, Kohima, Nagaland 797001',
    coordinates: [94.1086, 25.6667],
    heroImage: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80',
    description: 'Poignant hillside memorial honoring the Allied and Naga soldiers of the 1944 Battle of Kohima, engraved with the famous Kohima Epitaph.',
    specialty: 'Regarded by military historians as the Stalingrad of the East, halting the Japanese advance into India during World War II.',
    recommendedDuration: 90,
    visitingHours: { open: '09:00', close: '17:00', closedDays: [] },
    entryFee: { domestic: 0, international: 0, currency: 'INR' },
    tags: ['WWII Memorial', 'Kohima Epitaph', 'Terraced Garden', 'Nagaland']
  },

  // HARYANA ADDITION
  {
    name: 'Jyotisar Mahabharata Sanctuary',
    slug: 'jyotisar-kurukshetra',
    citySlug: 'kurukshetra',
    stateSlug: 'haryana',
    categorySlug: 'culture-traditions',
    address: 'Jyotisar, Kurukshetra District, Haryana 136118',
    coordinates: [76.7644, 29.9678],
    heroImage: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=1200&q=80',
    description: 'The legendary holy banyan tree where Lord Krishna delivered the Bhagavad Gita to Arjuna before the start of the Kurukshetra war.',
    specialty: 'One of the most sacred pilgrimage sites in Bharat, celebrated in the Mahabharata and Vedic literature.',
    recommendedDuration: 90,
    visitingHours: { open: '06:00', close: '20:00', closedDays: [] },
    entryFee: { domestic: 0, international: 0, currency: 'INR' },
    tags: ['Bhagavad Gita', 'Kurukshetra', 'Holy Banyan', 'Mahabharata']
  },

  // TRIPURA ADDITION
  {
    name: 'Neermahal Water Palace',
    slug: 'neermahal-water-palace',
    citySlug: 'agartala',
    stateSlug: 'tripura',
    categorySlug: 'heritage-architecture',
    address: 'Rudrasagar Lake, Melaghar, Tripura 799115',
    coordinates: [91.3167, 23.5000],
    heroImage: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
    description: 'An ethereal red-and-white royal palace rising out of the calm waters of Rudrasagar Lake, blending Hindu and Mughal architectural motifs.',
    specialty: 'Built by King Bir Bikram Kishore Manikya Bahadur in 1930 as the summer residence of the Manikya dynasty.',
    recommendedDuration: 90,
    visitingHours: { open: '09:00', close: '17:00', closedDays: [] },
    entryFee: { domestic: 30, international: 100, currency: 'INR' },
    tags: ['Lake Palace', 'Manikya Dynasty', 'Rudrasagar', 'Tripura']
  },

  // CHANDIGARH ADDITION
  {
    name: 'Sukhna Lake Promenade',
    slug: 'sukhna-lake-chandigarh',
    citySlug: 'chandigarh-city',
    stateSlug: 'chandigarh',
    categorySlug: 'nature-parks',
    address: 'Sector 1, Chandigarh 160001',
    coordinates: [76.8139, 30.7422],
    heroImage: 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1200&q=80',
    description: 'A 3-sq-km pristine rainfed reservoir nestled at the foothills of the Shivalik Himalayas, designed by Le Corbusier as a tranquil urban escape.',
    specialty: 'Created in 1958; declared a protected national wetland visited by migratory Siberian ducks and flamingos.',
    recommendedDuration: 90,
    visitingHours: { open: '05:00', close: '21:00', closedDays: [] },
    entryFee: { domestic: 0, international: 0, currency: 'INR' },
    tags: ['Shivalik Hills', 'Le Corbusier', 'Sukhna', 'Wetland']
  }
];

module.exports = { destinationsPart4 };
