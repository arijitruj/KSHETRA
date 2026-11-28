/**
 * Verified National Destinations (Part 2):
 * South, West, Central, North & Hill Stations
 */

const destinationsPart2 = [
  // -------------------------------------------------------------------------
  // BENGALURU DESTINATIONS
  // -------------------------------------------------------------------------
  {
    name: 'Bangalore Palace',
    slug: 'bangalore-palace',
    citySlug: 'bengaluru',
    stateSlug: 'karnataka',
    categorySlug: 'heritage-architecture',
    address: 'Vasanth Nagar, Bengaluru, Karnataka 560052',
    coordinates: [77.5926, 12.9982],
    description:
      'Modeled on England’s Windsor Castle and acquired by Chamarajendra Wadiyar X in 1884, this Tudor-style royal residence features fortified battlements, stained glass, and historic hunting trophies.',
    specialty: 'Tudor Revival fortified towers, woodcarvings, and vintage Raja Ravi Varma paintings',
    priceRange: 'Entry ₹230 (Indians) / ₹460 (Foreigners)',
    openingHours: '10:00 AM - 05:30 PM',
    openingHour: 10,
    closingHour: 17,
    closedDays: [],
    recommendedDuration: 75,
    heroImage: 'https://images.unsplash.com/photo-1600100397608-f010e42e0573?auto=format&fit=crop&w=1200&q=80',
    rating: 4.6,
    tags: ['Tudor Style', 'Wadiyar Royalty', 'Palace', 'Woodcarvings']
  },
  {
    name: 'Lalbagh Botanical Garden & Glass House',
    slug: 'lalbagh-botanical-garden',
    citySlug: 'bengaluru',
    stateSlug: 'karnataka',
    categorySlug: 'nature-parks',
    address: 'Mavalli, Bengaluru, Karnataka 560004',
    coordinates: [77.5844, 12.9507],
    description:
      'Commissioned in 1760 by Hyder Ali and completed by Tipu Sultan, this 240-acre botanical haven houses over 1,800 species of flora, a 3,000-million-year-old geological rock, and the iconic Victorian Glass House modeled on London\'s Crystal Palace.',
    specialty: 'Victorian Glass House and the ancient 3-billion-year-old Peninsular Gneiss rock',
    priceRange: 'Entry ₹30',
    openingHours: '06:00 AM - 07:00 PM',
    openingHour: 6,
    closingHour: 19,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1600100397608-f010e42e0573?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    tags: ['Botanical Garden', 'Glass House', 'Centuries Old', 'Morning Walks']
  },
  {
    name: 'Mavalli Tiffin Room (MTR Lalbagh)',
    slug: 'mtr-lalbagh-bengaluru',
    citySlug: 'bengaluru',
    stateSlug: 'karnataka',
    categorySlug: 'restaurants-food',
    address: '14 Lal Bagh Main Rd, Doddamavalli, Sudhama Nagar, Bengaluru 560027',
    coordinates: [77.5885, 12.9554],
    description:
      'Founded in 1924, MTR is an institution of South Indian culinary heritage, renowned for inventing Rava Idli during World War II grain shortages, served with pure ghee, filter coffee, and spiced bisibelebath.',
    specialty: 'Original Rava Idli soaked in pure ghee and brass tumbler filter coffee',
    priceRange: '₹ (Approx ₹350 for two)',
    openingHours: '06:30 AM - 11:00 AM, 12:30 PM - 08:30 PM (Closed Mondays)',
    openingHour: 6,
    closingHour: 20,
    closedDays: ['Monday'],
    recommendedDuration: 45,
    heroImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Heritage Tiffin', 'Rava Idli', 'Filter Coffee', 'Legendary Breakfast']
  },

  // -------------------------------------------------------------------------
  // HAMPI DESTINATIONS
  // -------------------------------------------------------------------------
  {
    name: 'Vittala Temple & Iconic Stone Chariot',
    slug: 'vittala-temple-hampi',
    citySlug: 'hampi',
    stateSlug: 'karnataka',
    categorySlug: 'heritage-architecture',
    address: 'Hampi Historical Site, Bellary District, Karnataka 583239',
    coordinates: [76.4795, 15.3359],
    description:
      'The crown jewel of Vijayanagara architecture from the 16th century, featuring the world-famous monolithic Stone Chariot (Garuda Shrine) and 56 musical pillars that chime harmonic musical notes when tapped.',
    specialty: 'Monolithic Stone Chariot featured on the ₹50 currency note and musical granite pillars',
    priceRange: 'Entry ₹40 (ASI ticket includes multiple monuments)',
    openingHours: '08:30 AM - 05:30 PM',
    openingHour: 8,
    closingHour: 17,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1600100397608-f010e42e0573?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Stone Chariot', 'Musical Pillars', 'Vijayanagara Empire', 'UNESCO']
  },

  // -------------------------------------------------------------------------
  // CHENNAI & MADURAI DESTINATIONS
  // -------------------------------------------------------------------------
  {
    name: 'Kapaleeshwarar Temple (Mylapore)',
    slug: 'kapaleeshwarar-temple-chennai',
    citySlug: 'chennai',
    stateSlug: 'tamil-nadu',
    categorySlug: 'temples-religious',
    address: 'Vadakku Maada Veedi, Mylapore, Chennai, Tamil Nadu 600004',
    coordinates: [80.2699, 13.0336],
    description:
      'A supreme example of Dravidian temple architecture rebuilt by the Vijayanagara rulers in the 16th century, crowned by a 37-metre multi-coloured gopuram adorned with thousands of detailed mythological stucco sculptures.',
    specialty: 'Soaring 120-foot painted Dravidian gopuram and ancient temple water tank',
    priceRange: 'Free',
    openingHours: '05:30 AM - 12:00 PM, 04:00 PM - 09:30 PM (Closed Mondays midday)',
    openingHour: 5,
    closingHour: 21,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Dravidian Architecture', 'Mylapore', 'Shiva Sanctum', 'Painted Gopuram']
  },
  {
    name: 'Meenakshi Amman Temple (Madurai)',
    slug: 'meenakshi-amman-temple-madurai',
    citySlug: 'madurai',
    stateSlug: 'tamil-nadu',
    categorySlug: 'temples-religious',
    address: 'Madurai Main, Madurai, Tamil Nadu 625001',
    coordinates: [78.1198, 9.9195],
    description:
      'A 2,500-year-old architectural marvel spanning 14 acres with 14 soaring gopurams reaching up to 52 metres, adorned with over 33,000 vibrantly painted deities, and the Hall of 1,000 Carved Granite Pillars.',
    specialty: '14 towering painted gopurams, Hall of 1,000 Pillars, and the sacred Golden Lotus tank',
    priceRange: 'Free general entry (₹50 for special darshan)',
    openingHours: '05:00 AM - 12:30 PM, 04:00 PM - 10:00 PM',
    openingHour: 5,
    closingHour: 22,
    closedDays: [],
    recommendedDuration: 120,
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    rating: 5.0,
    tags: ['Living Heritage', '1000 Pillars', 'Painted Gopurams', 'Madurai Wonder']
  },

  // -------------------------------------------------------------------------
  // GOA DESTINATIONS
  // -------------------------------------------------------------------------
  {
    name: 'Basilica of Bom Jesus (Old Goa)',
    slug: 'basilica-of-bom-jesus-goa',
    citySlug: 'panaji',
    stateSlug: 'goa',
    categorySlug: 'heritage-architecture',
    address: 'Old Goa Rd, Bainguinim, Goa 403402',
    coordinates: [73.9126, 15.5009],
    description:
      'Consecrated in 1605, this UNESCO World Heritage basilica is one of the finest examples of Jesuit Baroque architecture in India, holding the sacred relics of St. Francis Xavier in a silver casket inside a Florentine marble mausoleum.',
    specialty: 'Unplastered red laterite facade, gilded baroque altarpiece, and sacred silver reliquary',
    priceRange: 'Free',
    openingHours: '09:00 AM - 06:30 PM (Sunday opens 10:30 AM)',
    openingHour: 9,
    closingHour: 18,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Baroque Architecture', 'UNESCO World Heritage', 'Old Goa', 'Jesuit Relics']
  },
  {
    name: 'Fontainhas Latin Quarter',
    slug: 'fontainhas-latin-quarter-goa',
    citySlug: 'panaji',
    stateSlug: 'goa',
    categorySlug: 'culture-traditions',
    address: 'Fontainhas, Panaji, Goa 403001',
    coordinates: [73.8322, 15.4989],
    description:
      'Asia’s only surviving Portuguese Latin Quarter, characterized by narrow cobblestone streets, terracotta-tiled roofs, overhanging wooden balconies painted in vivid canary yellow, cobalt blue, and pale green, and quaint Goan bakeries.',
    specialty: 'Living Portuguese heritage quarter with azulejo ceramic tiles and historic bakeries',
    priceRange: 'Free to stroll',
    openingHours: 'Open all day (Best photographed in morning light)',
    openingHour: 0,
    closingHour: 24,
    closedDays: [],
    recommendedDuration: 75,
    heroImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    tags: ['Portuguese Quarter', 'Cobblestone Alleys', 'Azulejos', 'Photography']
  },

  // -------------------------------------------------------------------------
  // BODH GAYA DESTINATIONS
  // -------------------------------------------------------------------------
  {
    name: 'Mahabodhi Temple & The Sacred Bodhi Tree',
    slug: 'mahabodhi-temple-bodhgaya',
    citySlug: 'bodh-gaya',
    stateSlug: 'bihar',
    categorySlug: 'temples-religious',
    address: 'Bodh Gaya, Bihar 824231',
    coordinates: [84.9916, 24.6963],
    description:
      'The most sacred pilgrimage site in Buddhism, marking the exact spot where Prince Siddhartha Gautama achieved supreme enlightenment under the Bodhi Tree in 528 BCE. The 55-metre pyramidal brick temple dates to the Gupta Empire.',
    specialty: 'Direct descendant of the original Bodhi Tree and the Diamond Throne (Vajrasana) carved by Emperor Ashoka',
    priceRange: 'Free',
    openingHours: '05:00 AM - 09:00 PM',
    openingHour: 5,
    closingHour: 21,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1609137144820-7f28247076a0?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Buddhism Holiest Site', 'Bodhi Tree', 'Ashoka Vajrasana', 'UNESCO']
  },

  // -------------------------------------------------------------------------
  // KHAJURAHO DESTINATIONS
  // -------------------------------------------------------------------------
  {
    name: 'Kandariya Mahadeva Temple',
    slug: 'kandariya-mahadeva-khajuraho',
    citySlug: 'khajuraho',
    stateSlug: 'madhya-pradesh',
    categorySlug: 'heritage-architecture',
    address: 'Sevagram, Khajuraho, Madhya Pradesh 471606',
    coordinates: [79.9199, 24.8532],
    description:
      'The largest and loftiest temple of the Khajuraho complex, built around 1030 CE by Chandela King Vidyadhara. Its central shikhara rises 31 metres to simulate Mount Kailash, carved with over 800 celestial figures and celebrated erotic mithuna sculptures.',
    specialty: 'Supreme achievement of medieval Indian stone carving with 870 intricately sculpted friezes',
    priceRange: 'Entry ₹40 (ASI ticket covers Western Group)',
    openingHours: '06:00 AM - 06:00 PM',
    openingHour: 6,
    closingHour: 18,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1609137144820-7f28247076a0?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Chandela Sculpture', 'Western Group', 'UNESCO World Heritage', 'Masterpiece']
  },

  // -------------------------------------------------------------------------
  // SRINAGAR & LEH DESTINATIONS
  // -------------------------------------------------------------------------
  {
    name: 'Dal Lake Shikara Cruise & Floating Gardens',
    slug: 'dal-lake-shikara-srinagar',
    citySlug: 'srinagar',
    stateSlug: 'jammu-and-kashmir',
    categorySlug: 'nature-parks',
    address: 'Boulevard Road, Dal Lake, Srinagar 190001',
    coordinates: [74.8465, 34.0837],
    description:
      'The jewel in the crown of Kashmir, spanning 18 square kilometres ringed by snow-capped Pir Panjal peaks. Hand-paddled wooden shikaras glide past floating vegetable markets, lotus gardens, and wooden houseboats.',
    specialty: 'Dawn shikara ride through the century-old floating vegetable and flower market',
    priceRange: 'Shikara rides approx ₹500-₹1,000 per hour',
    openingHours: 'Open 24 hours (Best at dawn: 05:30 AM or dusk)',
    openingHour: 5,
    closingHour: 20,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Dal Lake', 'Shikara Ride', 'Floating Market', 'Paradise on Earth']
  },
  {
    name: 'Thiksey Monastery (Gompa)',
    slug: 'thiksey-monastery-ladakh',
    citySlug: 'leh',
    stateSlug: 'ladakh',
    categorySlug: 'temples-religious',
    address: 'Leh Manali Highway, Thiksey, Ladakh 194201',
    coordinates: [77.6669, 34.0583],
    description:
      'Perched atop a hill 19 km from Leh, this 12-storey Tibetan Buddhist gompa closely resembles Lhasa’s Potala Palace. It houses ten temples, nunneries, and a breathtaking 15-metre tall statue of Maitreya Buddha.',
    specialty: '15-metre Maitreya Buddha statue and sunrise morning prayer chanting with Tibetan horns',
    priceRange: 'Entry ₹30',
    openingHours: '07:00 AM - 07:00 PM (Morning puja at 07:00 AM)',
    openingHour: 7,
    closingHour: 19,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Tibetan Buddhism', 'Maitreya Buddha', 'Potala Style', 'Morning Chants']
  },

  // -------------------------------------------------------------------------
  // RISHIKESH & GANGTOK DESTINATIONS
  // -------------------------------------------------------------------------
  {
    name: 'Triveni Ghat Evening Maha Aarti',
    slug: 'triveni-ghat-rishikesh',
    citySlug: 'rishikesh',
    stateSlug: 'uttarakhand',
    categorySlug: 'culture-traditions',
    address: 'Mayakund, Rishikesh, Uttarakhand 249201',
    coordinates: [78.2938, 30.1034],
    description:
      'The biggest and most sacred ghat in Rishikesh at the mythical confluence of the Ganga, Yamuna, and Saraswati rivers, renowned for its daily sunset Ganga Aarti ceremony accompanied by Vedic chants, beating drums, and floating leaf diyas.',
    specialty: 'Soul-stirring sunset river prayer with Vedic chants, conch blowing, and illuminated lamps',
    priceRange: 'Free',
    openingHours: 'Aarti begins at 06:00 PM (Summer) / 05:30 PM (Winter)',
    openingHour: 5,
    closingHour: 21,
    closedDays: [],
    recommendedDuration: 75,
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Ganga Aarti', 'Yoga Capital', 'Confluence', 'Spiritual Peace']
  },
  {
    name: 'Rumtek Dharma Chakra Centre',
    slug: 'rumtek-monastery-sikkim',
    citySlug: 'gangtok',
    stateSlug: 'sikkim',
    categorySlug: 'temples-religious',
    address: 'Tsurphu Labrang Pal Karmae Sangha, Rumtek, Sikkim 737135',
    coordinates: [88.5815, 27.3039],
    description:
      'The largest monastery in Sikkim and the principal seat-in-exile of the Gyalwang Karmapa (head of the Karma Kagyu lineage). Features a golden stupa containing the relics of the 16th Karmapa and extraordinary Tibetan thangkas.',
    specialty: 'Golden stupa containing holy relics and 1,001 miniature golden statues of the Buddha',
    priceRange: 'Entry ₹10',
    openingHours: '06:00 AM - 06:00 PM',
    openingHour: 6,
    closingHour: 18,
    closedDays: [],
    recommendedDuration: 75,
    heroImage: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Tibetan Buddhism', 'Karmapa Seat', 'Golden Stupa', 'Himalayan Monastery']
  }
];

module.exports = { destinationsPart2 };

