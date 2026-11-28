/**
 * Verified National Destinations across All Indian States (Part 3)
 * Guarantees that every city and state has authentic, geographically accurate destinations.
 * Coordinates are [longitude, latitude] for GeoJSON Point.
 */

const destinationsPart3 = [
  // -------------------------------------------------------------------------
  // RAJASTHAN: UDAIPUR, JODHPUR, JAISALMER
  // -------------------------------------------------------------------------
  {
    name: 'City Palace of Udaipur',
    slug: 'city-palace-udaipur',
    citySlug: 'udaipur',
    stateSlug: 'rajasthan',
    categorySlug: 'heritage-architecture',
    address: 'Old City, Udaipur, Rajasthan 313001',
    coordinates: [73.6835, 24.5764],
    description:
      'A monumental complex of 11 palaces built over 400 years by 22 Mewar rulers, featuring intricate granite and marble balconies, Chinese porcelain mosaics, and sweeping vistas across Lake Pichola.',
    specialty: 'Mor Chowk peacock courtyards with 5,000 glass mosaic tiles and Lake Pichola views',
    priceRange: 'Entry ₹300 (Indians) / ₹600 (Foreigners)',
    openingHours: '09:00 AM - 05:30 PM',
    openingHour: 9,
    closingHour: 17,
    closedDays: [],
    recommendedDuration: 120,
    heroImage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Mewar Dynasty', 'Lake Pichola', 'Glass Mosaic', 'Heritage Palace']
  },
  {
    name: 'Lake Pichola Boat Cruise & Jag Mandir',
    slug: 'lake-pichola-jag-mandir',
    citySlug: 'udaipur',
    stateSlug: 'rajasthan',
    categorySlug: 'nature-parks',
    address: 'Pichola, Udaipur, Rajasthan 313001',
    coordinates: [73.6789, 24.5678],
    description:
      'An artificial freshwater lake created in 1362, famed for sunset wooden boat cruises gliding past the white marble Lake Palace (Taj Lake Palace) and the island palace of Jag Mandir with stone elephants.',
    specialty: 'Sunset boat cruise with close-up views of the floating white marble palaces',
    priceRange: 'Boat cruise ₹400 - ₹800',
    openingHours: '09:00 AM - 06:00 PM',
    openingHour: 9,
    closingHour: 18,
    closedDays: [],
    recommendedDuration: 75,
    heroImage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Lake Pichola', 'Sunset Cruise', 'Island Palace', 'Romance']
  },
  {
    name: 'Mehrangarh Fort (Jodhpur)',
    slug: 'mehrangarh-fort-jodhpur',
    citySlug: 'jodhpur',
    stateSlug: 'rajasthan',
    categorySlug: 'heritage-architecture',
    address: 'P.B No 165, The Fort, Jodhpur, Rajasthan 342006',
    coordinates: [73.0189, 26.2978],
    description:
      'Rising 125 metres on a perpendicular cliff above the blue city, Rao Jodha\'s 1459 fortress features towering impregnable battlements, cannonball scars at Loha Pol, and palaces with lattice screens.',
    specialty: 'Colossal hill fortress overlooking the blue rooftops of old Jodhpur and royal palanquin gallery',
    priceRange: 'Entry ₹100 (Indians) / ₹600 (Foreigners)',
    openingHours: '09:00 AM - 05:00 PM',
    openingHour: 9,
    closingHour: 17,
    closedDays: [],
    recommendedDuration: 120,
    heroImage: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Blue City', 'Hill Fort', 'Rao Jodha', 'Armory Museum']
  },
  {
    name: 'Jaisalmer Fort (Sonar Qila)',
    slug: 'jaisalmer-fort-sonar-qila',
    citySlug: 'jaisalmer',
    stateSlug: 'rajasthan',
    categorySlug: 'heritage-architecture',
    address: 'Fort Road, Dhibba Para, Manak Chowk, Jaisalmer 345001',
    coordinates: [70.9126, 26.9124],
    description:
      'A living medieval golden sandstone citadel rising like a mirage from the Thar Desert, built in 1156 by Rawal Jaisal. A quarter of the city still resides within its ramparts and carved Jain temples.',
    specialty: 'The world\'s most famous living desert fort glowing like burnished gold at sunrise',
    priceRange: 'Free entry into fort; Palace museum ₹100',
    openingHours: '09:00 AM - 06:00 PM',
    openingHour: 9,
    closingHour: 18,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Living Fort', 'Golden Sandstone', 'Thar Desert', 'UNESCO']
  },

  // -------------------------------------------------------------------------
  // KERALA: ALLEPPEY
  // -------------------------------------------------------------------------
  {
    name: 'Vembanad Lake Backwater Houseboat Cruise',
    slug: 'vembanad-backwater-houseboat',
    citySlug: 'alleppey',
    stateSlug: 'kerala',
    categorySlug: 'nature-parks',
    address: 'Punnamada Jetty, Alappuzha, Kerala 688006',
    coordinates: [76.3456, 9.5123],
    description:
      'India\'s longest lake and the heart of Kerala\'s tranquil backwaters. Traditional thatched kettuvallam houseboats glide past paddy fields below sea level, coconut lagoons, and quiet village canals.',
    specialty: 'Overnight or day cruise in traditional wooden houseboat with fresh Karimeen fish fry',
    priceRange: 'Day cruise ₹4,000 - ₹8,000 per boat',
    openingHours: '06:00 AM - 06:00 PM',
    openingHour: 6,
    closingHour: 18,
    closedDays: [],
    recommendedDuration: 180,
    heroImage: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Backwaters', 'Houseboat', 'Vembanad', 'Scenic Waterway']
  },

  // -------------------------------------------------------------------------
  // MAHARASHTRA: PUNE & AURANGABAD
  // -------------------------------------------------------------------------
  {
    name: 'Shaniwar Wada (Peshwa Palace Fort)',
    slug: 'shaniwar-wada-pune',
    citySlug: 'pune',
    stateSlug: 'maharashtra',
    categorySlug: 'heritage-architecture',
    address: 'Shaniwar Peth, Pune, Maharashtra 411030',
    coordinates: [73.8553, 18.5196],
    description:
      'The historic seven-story seat of the Peshwa rulers of the Maratha Empire, constructed in 1732 by Peshwa Baji Rao I, renowned for the formidable Delhi Darwaza gate spiked to repel war elephants.',
    specialty: 'Massive spiked Delhi Darwaza gate, lotus-shaped fountain, and Maratha historical ramparts',
    priceRange: 'Entry ₹25 (Indians) / ₹300 (Foreigners)',
    openingHours: '09:30 AM - 05:30 PM',
    openingHour: 9,
    closingHour: 17,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    tags: ['Maratha Empire', 'Peshwa Era', 'Fortress', 'Pune History']
  },
  {
    name: 'Ellora Rock-Cut Caves & Kailasa Temple',
    slug: 'ellora-caves-kailasa',
    citySlug: 'aurangabad',
    stateSlug: 'maharashtra',
    categorySlug: 'heritage-architecture',
    address: 'Ellora, Verul, Maharashtra 431102',
    coordinates: [75.178, 20.0268],
    description:
      'A UNESCO World Heritage marvel featuring 34 rock-cut monasteries and temples carved side by side out of basalt cliffs. Cave 16 houses the Kailasa Temple — the world\'s largest single monolithic rock excavation, carved from top to bottom.',
    specialty: 'The colossal monolithic Kailasa temple carved entirely out of a single volcanic basalt cliff',
    priceRange: 'Entry ₹40 (Indians) / ₹600 (Foreigners)',
    openingHours: '06:00 AM - 06:00 PM (Closed Tuesdays)',
    openingHour: 6,
    closingHour: 18,
    closedDays: ['Tuesday'],
    recommendedDuration: 180,
    heroImage: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80',
    rating: 5.0,
    tags: ['Monolithic Rock Cut', 'Kailasa Temple', 'UNESCO World Heritage', 'Ancient Architecture']
  },

  // -------------------------------------------------------------------------
  // KARNATAKA: MYSURU
  // -------------------------------------------------------------------------
  {
    name: 'Mysore Palace (Amba Vilas)',
    slug: 'mysore-palace-amba-vilas',
    citySlug: 'mysuru',
    stateSlug: 'karnataka',
    categorySlug: 'heritage-architecture',
    address: 'Sayyaji Rao Rd, Agrahara, Chamrajpura, Mysuru 570001',
    coordinates: [76.6552, 12.3051],
    description:
      'The official residence of the Wadiyar dynasty, designed by Henry Irwin in Indo-Saracenic style with dome-topped towers, stained-glass ceilings, and 97,000 electric bulbs illuminating its facade on Sunday evenings.',
    specialty: 'The dazzling 97,000-bulb weekend night illumination and the golden throne Durbar Hall',
    priceRange: 'Entry ₹70 (Indians) / ₹200 (Foreigners)',
    openingHours: '10:00 AM - 05:30 PM (Illumination Sun 07:00 PM - 07:45 PM)',
    openingHour: 10,
    closingHour: 18,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1600100397608-f010e42e0573?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Wadiyar Palace', 'Indo-Saracenic', 'Night Illumination', 'Mysore Silk']
  },

  // -------------------------------------------------------------------------
  // UTTAR PRADESH: LUCKNOW
  // -------------------------------------------------------------------------
  {
    name: 'Bara Imambara & Bhul-Bhulaiya Labyrinth',
    slug: 'bara-imambara-lucknow',
    citySlug: 'lucknow',
    stateSlug: 'uttar-pradesh',
    categorySlug: 'heritage-architecture',
    address: 'Machchhi Bhavan, Lucknow, Uttar Pradesh 226003',
    coordinates: [80.9126, 26.8694],
    description:
      'Built in 1784 by Nawab Asaf-ud-Daula as a famine relief project, this architectural wonder has a 50x16m central arched hall constructed without a single wooden beam or iron pillar, topped by the three-dimensional Bhul-Bhulaiya maze of 1,000 interconnected passages.',
    specialty: 'World\'s largest unsupported arched hall and the intricate multi-tiered Bhul-Bhulaiya labyrinth',
    priceRange: 'Entry ₹50 (Indians) / ₹500 (Foreigners)',
    openingHours: '06:00 AM - 05:00 PM',
    openingHour: 6,
    closingHour: 17,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Nawabs of Awadh', 'Labyrinth', 'Acoustic Architecture', 'Asafi Imambara']
  },
  {
    name: 'Tunday Kababi (Chowk Flagship)',
    slug: 'tunday-kababi-lucknow',
    citySlug: 'lucknow',
    stateSlug: 'uttar-pradesh',
    categorySlug: 'street-food',
    address: '168/6 Phool Wali Gali, Chowk, Lucknow 226003',
    coordinates: [80.9082, 26.8614],
    description:
      'Established in 1905 by one-armed culinary maestro Haji Murad Ali, Tunday Kababi is world-famous for its melt-in-the-mouth Galouti Kebabs made with 160 secret aromatic spices and served with soft Mughlai parathas.',
    specialty: 'Legendary melt-in-mouth Galouti Kebab seasoned with 160 secret royal Awadhi herbs',
    priceRange: '₹ (Approx ₹250 for two)',
    openingHours: '12:00 PM - 11:00 PM',
    openingHour: 12,
    closingHour: 23,
    closedDays: [],
    recommendedDuration: 45,
    heroImage: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Galouti Kebab', 'Awadhi Cuisine', 'Century Old', 'Food Heritage']
  },

  // -------------------------------------------------------------------------
  // GUJARAT: AHMEDABAD
  // -------------------------------------------------------------------------
  {
    name: 'Sabarmati Ashram (Gandhi Smarak Sangrahalaya)',
    slug: 'sabarmati-ashram-ahmedabad',
    citySlug: 'ahmedabad',
    stateSlug: 'gujarat',
    categorySlug: 'culture-traditions',
    address: 'Gandhi Smarak Sangrahalaya, Ashram Road, Ahmedabad 380027',
    coordinates: [72.5801, 23.0605],
    description:
      'The peaceful riverside headquarters of Mahatma Gandhi from 1917 to 1930, from where he led the historic Salt Dandi March. Preserves his living quarters (Hriday Kunj), spinning wheels (charkhas), and original letters.',
    specialty: 'Hriday Kunj cottage where Gandhi lived, original wooden charkhas, and Charles Correa museum pavilion',
    priceRange: 'Free',
    openingHours: '08:30 AM - 06:30 PM',
    openingHour: 8,
    closingHour: 18,
    closedDays: [],
    recommendedDuration: 75,
    heroImage: 'https://images.unsplash.com/photo-1609137144820-7f28247076a0?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Mahatma Gandhi', 'Freedom Struggle', 'Sabarmati', 'Peaceful']
  },
  {
    name: 'Adalaj Stepwell (Adalaj ni Vav)',
    slug: 'adalaj-stepwell-ahmedabad',
    citySlug: 'ahmedabad',
    stateSlug: 'gujarat',
    categorySlug: 'heritage-architecture',
    address: 'Adalaj, Gandhinagar Highway, Ahmedabad 382421',
    coordinates: [72.5815, 23.1667],
    description:
      'Built in 1498 by Queen Rudabai, this five-story subterranean architectural masterpiece features intricately carved sandstone pillars, Solanki geometric carvings, and temperatures 5 degrees cooler than the surface.',
    specialty: 'Five-tier carved stepwell with subterranean pavilions and Islamic-Hindu Solanki motifs',
    priceRange: 'Free',
    openingHours: '08:00 AM - 06:00 PM',
    openingHour: 8,
    closingHour: 18,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1609137144820-7f28247076a0?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Subterranean Architecture', 'Stepwell', 'Solanki Art', 'Carved Sandstone']
  },

  // -------------------------------------------------------------------------
  // HIMACHAL PRADESH: SHIMLA & MANALI
  // -------------------------------------------------------------------------
  {
    name: 'The Ridge & Christ Church (Shimla)',
    slug: 'the-ridge-christ-church-shimla',
    citySlug: 'shimla',
    stateSlug: 'himachal-pradesh',
    categorySlug: 'heritage-architecture',
    address: 'The Ridge, Mall Road, Shimla, Himachal Pradesh 171001',
    coordinates: [77.1741, 31.1048],
    description:
      'The open pedestrian promenade at the heart of Shimla offering panoramic vistas of the snow-clad Pir Panjal ranges, dominated by the yellow neo-Gothic Christ Church built in 1857 with stained-glass windows.',
    specialty: 'Neo-Gothic yellow church and open mountain promenade overlooking Himalayan peaks',
    priceRange: 'Free',
    openingHours: '08:00 AM - 06:00 PM',
    openingHour: 8,
    closingHour: 18,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    tags: ['The Ridge', 'Colonial Heritage', 'Christ Church', 'Himalayan Views']
  },
  {
    name: 'Hadimba Devi Temple (Dhungri Forest Manali)',
    slug: 'hadimba-devi-temple-manali',
    citySlug: 'manali',
    stateSlug: 'himachal-pradesh',
    categorySlug: 'temples-religious',
    address: 'Hadimba Temple Rd, Old Manali, Himachal Pradesh 175131',
    coordinates: [77.1812, 32.2483],
    description:
      'Constructed in 1553 by Raja Bahadur Singh, this four-tiered pagoda-style wooden temple sits inside a dense cedar (Deodar) forest, dedicated to Goddess Hadimba from the Mahabharata with intricate woodcarvings.',
    specialty: 'Four-tiered wooden pagoda roof set amidst ancient cedar forests with carved horn motifs',
    priceRange: 'Free',
    openingHours: '08:00 AM - 06:00 PM',
    openingHour: 8,
    closingHour: 18,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Pagoda Temple', 'Deodar Forest', 'Mahabharata', 'Woodcarving']
  },

  // -------------------------------------------------------------------------
  // ODISHA: BHUBANESWAR & PURI
  // -------------------------------------------------------------------------
  {
    name: 'Konark Sun Temple (Black Pagoda)',
    slug: 'konark-sun-temple-odisha',
    citySlug: 'puri',
    stateSlug: 'odisha',
    categorySlug: 'heritage-architecture',
    address: 'Konark, Puri District, Odisha 752111',
    coordinates: [86.0945, 19.8876],
    description:
      'A 13th-century UNESCO World Heritage marvel built as a colossal 24-wheeled chariot of Surya, the Sun God, pulled by seven horses. Each carved stone wheel functions as a precise sundial.',
    specialty: 'Monumental 24-wheel stone chariot of the Sun God functioning as accurate sundials',
    priceRange: 'Entry ₹40 (Indians) / ₹600 (Foreigners)',
    openingHours: '06:00 AM - 08:00 PM',
    openingHour: 6,
    closingHour: 20,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1600100397608-f010e42e0573?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Sun Temple', 'Black Pagoda', 'UNESCO World Heritage', 'Stone Sundial']
  },
  {
    name: 'Lingaraj Temple (Bhubaneswar)',
    slug: 'lingaraj-temple-bhubaneswar',
    citySlug: 'bhubaneswar',
    stateSlug: 'odisha',
    categorySlug: 'temples-religious',
    address: 'Lingaraj Nagar, Old Town, Bhubaneswar, Odisha 751002',
    coordinates: [85.8335, 20.2382],
    description:
      'The tallest and most prominent temple in Bhubaneswar, dating to the 11th century Somavamsi dynasty. The 55-metre deula spire represents the zenith of Kalinga architecture, dedicated to Harihara (Shiva and Vishnu).',
    specialty: 'Towering 180-foot Kalinga stone spire and sacred Bindusagar holy water tank',
    priceRange: 'Free entry (Non-Hindus can view from viewing platform outside)',
    openingHours: '06:00 AM - 09:00 PM',
    openingHour: 6,
    closingHour: 21,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1600100397608-f010e42e0573?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Kalinga Architecture', 'Shiva Lingam', 'Ancient Spire', 'Old Town']
  },

  // -------------------------------------------------------------------------
  // ASSAM: GUWAHATI
  // -------------------------------------------------------------------------
  {
    name: 'Maa Kamakhya Devi Temple (Nilachal Hill)',
    slug: 'kamakhya-temple-guwahati',
    citySlug: 'guwahati',
    stateSlug: 'assam',
    categorySlug: 'temples-religious',
    address: 'Kamakhya, Guwahati, Assam 781010',
    coordinates: [91.7058, 26.1664],
    description:
      'Perched on Nilachal Hill overlooking the Brahmaputra, this is the foremost Tantric Shakti Peetha in India. The beehive-shaped shikhara houses an underground cave natural spring venerated as the yoni of Goddess Sati.',
    specialty: 'Foremost Tantric Shakti Peetha with natural sacred spring inside an underground stone cave',
    priceRange: 'Free general darshan; VIP pass ₹501',
    openingHours: '05:30 AM - 01:00 PM, 02:30 PM - 05:30 PM',
    openingHour: 5,
    closingHour: 18,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Shakti Peetha', 'Nilachal Hill', 'Tantric Shrine', 'Brahmaputra Views']
  },

  // -------------------------------------------------------------------------
  // CHANDIGARH
  // -------------------------------------------------------------------------
  {
    name: 'Rock Garden of Nek Chand',
    slug: 'rock-garden-chandigarh',
    citySlug: 'chandigarh-city',
    stateSlug: 'chandigarh',
    categorySlug: 'museums-art',
    address: 'Sector 1, Chandigarh 160001',
    coordinates: [76.8041, 30.7525],
    description:
      'A visionary 40-acre folk sculpture kingdom built secretly over 18 years by road inspector Nek Chand entirely from urban industrial and household waste — including broken bangles, ceramic tiles, and discarded sanitaryware.',
    specialty: 'Visionary open-air maze of 5,000 mosaic statues made entirely from discarded broken pottery and bangles',
    priceRange: 'Entry ₹30',
    openingHours: '09:00 AM - 06:00 PM',
    openingHour: 9,
    closingHour: 18,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Folk Art', 'Nek Chand', 'Mosaic Statues', 'Recycled Masterpiece']
  },

  // -------------------------------------------------------------------------
  // ANDHRA PRADESH: VISAKHAPATNAM
  // -------------------------------------------------------------------------
  {
    name: 'INS Kurusura Submarine Museum',
    slug: 'ins-kurusura-submarine-vizag',
    citySlug: 'visakhapatnam',
    stateSlug: 'andhra-pradesh',
    categorySlug: 'museums-art',
    address: 'RK Beach Rd, Kirlampudi Layout, Visakhapatnam 530017',
    coordinates: [83.3323, 17.7145],
    description:
      'A decommissioned Soviet-built Foxtrot-class submarine of the Indian Navy, brought onto the sands of RK Beach as South Asia\'s first submarine museum, offering walks through periscope rooms and torpedo compartments.',
    specialty: 'Full-length decommissioned naval submarine preserved on the beach with guided torpedo room tours',
    priceRange: 'Entry ₹70',
    openingHours: '02:00 PM - 08:30 PM (Closed Mondays)',
    openingHour: 14,
    closingHour: 20,
    closedDays: ['Monday'],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Submarine Museum', 'RK Beach', 'Naval History', 'Coromandel Coast']
  },

  // -------------------------------------------------------------------------
  // ANDAMAN & NICOBAR: PORT BLAIR
  // -------------------------------------------------------------------------
  {
    name: 'Cellular Jail National Memorial (Kala Pani)',
    slug: 'cellular-jail-port-blair',
    citySlug: 'port-blair',
    stateSlug: 'andaman-and-nicobar-islands',
    categorySlug: 'heritage-architecture',
    address: 'Atlanta Point, Port Blair, Andaman and Nicobar Islands 744101',
    coordinates: [92.7483, 11.6739],
    description:
      'The historic British colonial prison completed in 1906 with seven radial wings designed for solitary confinement of Indian freedom fighters. Features the eternal flame (Swatantrya Jyot) and evocative evening Sound & Light show.',
    specialty: 'Seven-winged radial panopticon prison and poignant evening Sound & Light tribute to freedom fighters',
    priceRange: 'Entry ₹30; Sound & Light show ₹50',
    openingHours: '09:00 AM - 12:30 PM, 01:30 PM - 04:45 PM (Closed Mondays)',
    openingHour: 9,
    closingHour: 17,
    closedDays: ['Monday'],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Freedom Struggle', 'National Memorial', 'Kala Pani', 'Port Blair']
  },

  // -------------------------------------------------------------------------
  // ARUNACHAL PRADESH: TAWANG
  // -------------------------------------------------------------------------
  {
    name: 'Tawang Monastery (Galden Namgey Lhatse)',
    slug: 'tawang-monastery-arunachal',
    citySlug: 'tawang',
    stateSlug: 'arunachal-pradesh',
    categorySlug: 'temples-religious',
    address: 'Cona, Tawang, Arunachal Pradesh 790104',
    coordinates: [91.8594, 27.5861],
    description:
      'Founded in 1680 by Merak Lama Lodre Gyatso, this is the largest monastery in India and second largest in the world after Lhasa\'s Potala Palace. Sits at 3,048 metres housing 450 monks and an 8-metre gilded Buddha.',
    specialty: 'India\'s largest Buddhist monastery with 8-metre golden Buddha and 17th-century Tibetan library',
    priceRange: 'Free',
    openingHours: '07:00 AM - 06:00 PM',
    openingHour: 7,
    closingHour: 18,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1626014303757-6466336e4f35?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Tibetan Buddhism', 'High Altitude', 'Himalayan Citadel', 'Golden Buddha']
  },

  // -------------------------------------------------------------------------
  // MEGHALAYA: SHILLONG
  // -------------------------------------------------------------------------
  {
    name: 'Living Root Bridges of Nongriat',
    slug: 'living-root-bridges-meghalaya',
    citySlug: 'shillong',
    stateSlug: 'meghalaya',
    categorySlug: 'nature-parks',
    address: 'Nongriat Village, Cherrapunji, Meghalaya 793108',
    coordinates: [91.6712, 25.2505],
    description:
      'Bioengineering wonders hand-woven by indigenous Khasi tribes over centuries by guiding the aerial roots of Ficus elastica trees across raging mountain rivers. Features the world-famous Double Decker Root Bridge.',
    specialty: 'Living botanical bridges grown from live ficus tree roots over mountain rivers',
    priceRange: 'Entry ₹50',
    openingHours: '06:00 AM - 05:00 PM',
    openingHour: 6,
    closingHour: 17,
    closedDays: [],
    recommendedDuration: 180,
    heroImage: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80',
    rating: 5.0,
    tags: ['Living Architecture', 'Bioengineering', 'Khasi Heritage', 'Double Decker Bridge']
  },

  // -------------------------------------------------------------------------
  // PUDUCHERRY
  // -------------------------------------------------------------------------
  {
    name: 'Auroville & Matrimandir Golden Dome',
    slug: 'auroville-matrimandir-puducherry',
    citySlug: 'puducherry-town',
    stateSlug: 'puducherry',
    categorySlug: 'culture-traditions',
    address: 'Auroville, Puducherry 605101',
    coordinates: [79.8122, 12.007],
    description:
      'An experimental international township founded in 1968 by Mirra Alfassa (The Mother), centered on the Matrimandir — a colossal golden sphere surrounded by peaceful lotus gardens and silence chambers.',
    specialty: 'Golden geodesic sphere designed for silent meditation with a single ray of sunlight illuminating a crystal globe',
    priceRange: 'Free (Requires prior booking for inner chamber)',
    openingHours: '09:00 AM - 04:30 PM (Sundays until 12:30 PM)',
    openingHour: 9,
    closingHour: 16,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Auroville', 'Matrimandir', 'Universal Township', 'Meditation']
  },

  // -------------------------------------------------------------------------
  // MANIPUR: IMPHAL
  // -------------------------------------------------------------------------
  {
    name: 'Ima Keithel (Mother’s Market)',
    slug: 'ima-keithel-imphal',
    citySlug: 'imphal',
    stateSlug: 'manipur',
    categorySlug: 'shopping-bazaars',
    address: 'Khwairamband Bazar, Imphal, Manipur 795001',
    coordinates: [93.9368, 24.817],
    description:
      'A 500-year-old market run exclusively by over 5,000 married women (Imas), selling indigenous handwoven phanek shawls, black pottery, local bamboo produce, and fresh spices. The largest all-women market in Asia.',
    specialty: 'Asia\'s largest market operated exclusively by 5,000 Manipuri women matriarchs',
    priceRange: 'Free to explore',
    openingHours: '07:00 AM - 07:00 PM',
    openingHour: 7,
    closingHour: 19,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1626014303757-6466336e4f35?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['All-Women Market', 'Manipuri Handloom', 'Living Tradition', 'Imphal']
  },

  // -------------------------------------------------------------------------
  // NAGALAND: KOHIMA
  // -------------------------------------------------------------------------
  {
    name: 'Kisama Heritage Village & Hornbill Grounds',
    slug: 'kisama-heritage-village-kohima',
    citySlug: 'kohima',
    stateSlug: 'nagaland',
    categorySlug: 'culture-traditions',
    address: 'NH 29, Kisama, Kohima, Nagaland 797005',
    coordinates: [94.1122, 25.6124],
    description:
      'The permanent cultural showground for Nagaland\'s famous Hornbill Festival, featuring authentic tribal morungs (dormitories) representing each of the 16 Naga tribes with carved wooden pillars and traditional warrior weapons.',
    specialty: 'Traditional Naga tribal morungs and venue of the annual December Hornbill Festival of Festivals',
    priceRange: 'Entry ₹50',
    openingHours: '08:00 AM - 05:00 PM',
    openingHour: 8,
    closingHour: 17,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1626014303757-6466336e4f35?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Hornbill Festival', 'Naga Morungs', 'Tribal Culture', 'Warrior Heritage']
  },

  // -------------------------------------------------------------------------
  // HARYANA: KURUKSHETRA
  // -------------------------------------------------------------------------
  {
    name: 'Brahma Sarovar Sacred Water Expanse',
    slug: 'brahma-sarovar-kurukshetra',
    citySlug: 'kurukshetra',
    stateSlug: 'haryana',
    categorySlug: 'temples-religious',
    address: 'Thanesar, Kurukshetra, Haryana 136118',
    coordinates: [76.8378, 29.9654],
    description:
      'An ancient rectangular holy water body 1,800 metres long by 550 metres wide, where Lord Brahma is said to have initiated the creation of the cosmos. Celebrated for solar eclipse bathing and evening Gita Jayanti aartis.',
    specialty: 'One of the largest man-made sacred bathing tanks in Asia with sunset deepotsav ceremonies',
    priceRange: 'Free',
    openingHours: 'Open 24 hours',
    openingHour: 0,
    closingHour: 24,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    tags: ['Mahabharata', 'Sacred Tank', 'Gita Jayanti', 'Brahma Creation']
  },

  // -------------------------------------------------------------------------
  // TRIPURA: AGARTALA
  // -------------------------------------------------------------------------
  {
    name: 'Ujjayanta Palace Royal Museum',
    slug: 'ujjayanta-palace-agartala',
    citySlug: 'agartala',
    stateSlug: 'tripura',
    categorySlug: 'heritage-architecture',
    address: 'Palace Compound, Agartala, Tripura 799001',
    coordinates: [91.2828, 23.8375],
    description:
      'Built in 1901 by Maharaja Radha Kishore Manikya, this gleaming neoclassical white palace sits in 800 acres of Mughal-style gardens with fountains, housing the state museum of Northeast Indian tribal art and royal regalia.',
    specialty: 'Neoclassical white royal palace with tiled Mughal fountains and tribal Northeast ethnography',
    priceRange: 'Entry ₹20',
    openingHours: '10:00 AM - 05:00 PM (Closed Mondays)',
    openingHour: 10,
    closingHour: 17,
    closedDays: ['Monday'],
    recommendedDuration: 75,
    heroImage: 'https://images.unsplash.com/photo-1626014303757-6466336e4f35?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    tags: ['Manikya Dynasty', 'Neoclassical Palace', 'Mughal Gardens', 'Tribal Art']
  }
];

module.exports = { destinationsPart3 };

