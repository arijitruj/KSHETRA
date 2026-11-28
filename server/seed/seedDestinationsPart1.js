/**
 * Verified National Destinations across all major Indian States & Cities
 * Coordinates are formatted as [longitude, latitude] for GeoJSON Point compatibility.
 */

const destinationsPart1 = [
  // -------------------------------------------------------------------------
  // DELHI DESTINATIONS
  // -------------------------------------------------------------------------
  {
    name: 'Red Fort (Lal Qila)',
    slug: 'red-fort-delhi',
    citySlug: 'new-delhi',
    stateSlug: 'delhi',
    categorySlug: 'heritage-architecture',
    address: 'Netaji Subhash Marg, Lal Qila, Chandni Chowk, New Delhi 110006',
    coordinates: [77.241, 28.6562],
    description:
      'The historic octagonal citadel of red sandstone built by Emperor Shah Jahan in 1648, serving as the sovereign seat of Mughal power and the iconic symbol of Indian Independence.',
    specialty: 'Diwan-i-Aam, Diwan-i-Khas marble pavilion, and the Lahori Gate',
    priceRange: 'Entry ₹50 (Indians) / ₹550 (Foreigners)',
    openingHours: '09:30 AM - 04:30 PM (Closed Mondays)',
    openingHour: 9,
    closingHour: 17,
    closedDays: ['Monday'],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Mughal Empire', 'UNESCO World Heritage', 'Red Sandstone', 'History']
  },
  {
    name: 'Qutub Minar & Mehrauli Complex',
    slug: 'qutub-minar-delhi',
    citySlug: 'new-delhi',
    stateSlug: 'delhi',
    categorySlug: 'heritage-architecture',
    address: 'Seth Sarai, Mehrauli, New Delhi 110030',
    coordinates: [77.1855, 28.5245],
    description:
      'A 72.5-metre tapering fluted red sandstone minaret commissioned in 1192 by Qutb-ud-din Aibak, alongside the rust-resistant 1,600-year-old Iron Pillar of Chandragupta II.',
    specialty: 'World\'s tallest brick minaret and ancient metallurgical marvel Iron Pillar',
    priceRange: 'Entry ₹50 (Indians) / ₹600 (Foreigners)',
    openingHours: '07:00 AM - 05:00 PM',
    openingHour: 7,
    closingHour: 17,
    closedDays: [],
    recommendedDuration: 75,
    heroImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    tags: ['Delhi Sultanate', 'Architecture', 'Iron Pillar', 'UNESCO']
  },
  {
    name: 'Humayun’s Tomb',
    slug: 'humayuns-tomb-delhi',
    citySlug: 'new-delhi',
    stateSlug: 'delhi',
    categorySlug: 'heritage-architecture',
    address: 'Mathura Road, Nizamuddin East, New Delhi 110013',
    coordinates: [77.2507, 28.5933],
    description:
      'Commissioned in 1558 by Empress Bega Begum, this magnificent Persian-style garden mausoleum is the direct architectural inspiration for the Taj Mahal, surrounded by formal Charbagh water gardens.',
    specialty: 'Grand Charbagh water canals and double-domed Persian architecture',
    priceRange: 'Entry ₹50 (Indians) / ₹600 (Foreigners)',
    openingHours: '06:00 AM - 06:00 PM',
    openingHour: 6,
    closingHour: 18,
    closedDays: [],
    recommendedDuration: 75,
    heroImage: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Charbagh Gardens', 'Persian Architecture', 'Taj Precursor']
  },
  {
    name: 'Paranthe Wali Gali (Chandni Chowk)',
    slug: 'paranthe-wali-gali-delhi',
    citySlug: 'new-delhi',
    stateSlug: 'delhi',
    categorySlug: 'street-food',
    address: 'Gali Paranthe Wali, Chandni Chowk, Old Delhi 110006',
    coordinates: [77.2312, 28.6559],
    description:
      'A legendary 17th-century culinary lane serving deep-fried stuffed parathas filled with paneer, rabri, dry fruits, papad, and khoya, fried in pure desi ghee since the 1870s.',
    specialty: 'Desi ghee deep-fried crisp parathas with spicy pumpkin sabzi and sweet chutney',
    priceRange: '₹ (Approx ₹200 per person)',
    openingHours: '09:00 AM - 11:00 PM',
    openingHour: 9,
    closingHour: 23,
    closedDays: [],
    recommendedDuration: 45,
    heroImage: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    tags: ['Street Food Legend', 'Desi Ghee Parathas', 'Old Delhi Vibe']
  },

  // -------------------------------------------------------------------------
  // MUMBAI DESTINATIONS
  // -------------------------------------------------------------------------
  {
    name: 'Gateway of India',
    slug: 'gateway-of-india-mumbai',
    citySlug: 'mumbai',
    stateSlug: 'maharashtra',
    categorySlug: 'heritage-architecture',
    address: 'Apollo Bandar, Colaba, Mumbai, Maharashtra 400001',
    coordinates: [72.8347, 18.922],
    description:
      'Erected to commemorate the 1911 landing of King George V, this monumental basalt triumphal arch stands at the edge of Mumbai Harbour overlooking the Arabian Sea, flanked by the iconic Taj Mahal Palace Hotel.',
    specialty: 'Indo-Saracenic arch of yellow basalt overlooking Arabian Sea ferries',
    priceRange: 'Free',
    openingHours: 'Open 24 hours',
    openingHour: 0,
    closingHour: 24,
    closedDays: [],
    recommendedDuration: 45,
    heroImage: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Iconic Monument', 'Arabian Sea', 'Indo-Saracenic', 'Colaba']
  },
  {
    name: 'Chhatrapati Shivaji Maharaj Terminus (CSMT)',
    slug: 'csmt-terminus-mumbai',
    citySlug: 'mumbai',
    stateSlug: 'maharashtra',
    categorySlug: 'heritage-architecture',
    address: 'Chhatrapati Shivaji Maharaj Terminus, Fort, Mumbai 400001',
    coordinates: [72.8354, 18.9401],
    description:
      'A masterpiece of Victorian Gothic Revival architecture blended with traditional Indian styles, designed by F. W. Stevens and opened in 1887. The illuminated stone dome and gargoyles are legendary.',
    specialty: 'Victorian Gothic turreted railway palace and UNESCO World Heritage building',
    priceRange: 'Free',
    openingHours: 'Open 24 hours (Best photographed in evening illumination)',
    openingHour: 0,
    closingHour: 24,
    closedDays: [],
    recommendedDuration: 40,
    heroImage: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Victorian Gothic', 'UNESCO Heritage', 'Railway Architecture']
  },
  {
    name: 'Marine Drive & Queen’s Necklace',
    slug: 'marine-drive-mumbai',
    citySlug: 'mumbai',
    stateSlug: 'maharashtra',
    categorySlug: 'nature-parks',
    address: 'Netaji Subhash Chandra Bose Road, Marine Drive, Mumbai 400020',
    coordinates: [72.8236, 18.9432],
    description:
      'A 3.6-kilometre sweeping seaside promenade curving around Back Bay, flanked by the world’s second-largest concentration of Art Deco buildings and lined with tetrapods.',
    specialty: 'Sunset sea breeze, coastal Art Deco skyline, and night-lit Queen\'s Necklace arc',
    priceRange: 'Free',
    openingHours: 'Open 24 hours',
    openingHour: 0,
    closingHour: 24,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Promenade', 'Arabian Sea', 'Art Deco', 'Sunset']
  },

  // -------------------------------------------------------------------------
  // AGRA DESTINATIONS
  // -------------------------------------------------------------------------
  {
    name: 'Taj Mahal',
    slug: 'taj-mahal-agra',
    citySlug: 'agra',
    stateSlug: 'uttar-pradesh',
    categorySlug: 'heritage-architecture',
    address: 'Dharmapuri, Forest Colony, Tajganj, Agra, Uttar Pradesh 282001',
    coordinates: [78.0421, 27.1751],
    description:
      'Universally recognized as the pinnacle of Mughal art and one of the Wonders of the World, built between 1632 and 1653 by Emperor Shah Jahan in pure white Makrana marble as an eternal mausoleum for Mumtaz Mahal.',
    specialty: 'Flawless symmetrical white marble dome with pietra dura floral inlays in semi-precious stones',
    priceRange: 'Entry ₹50 (Indians) / ₹1,100 (Foreigners)',
    openingHours: '06:00 AM - 06:30 PM (Closed Fridays)',
    openingHour: 6,
    closingHour: 18,
    closedDays: ['Friday'],
    recommendedDuration: 120,
    heroImage: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
    rating: 5.0,
    tags: ['Wonder of the World', 'UNESCO World Heritage', 'White Marble', 'Mughal Art']
  },
  {
    name: 'Agra Fort (Lal Qila of Agra)',
    slug: 'agra-fort',
    citySlug: 'agra',
    stateSlug: 'uttar-pradesh',
    categorySlug: 'heritage-architecture',
    address: 'Agra Fort, Rakabganj, Agra, Uttar Pradesh 282003',
    coordinates: [78.0211, 27.1795],
    description:
      'A colossal 94-acre red sandstone fortress where Akbar ruled and where Shah Jahan spent his final years gazing across the Yamuna at the Taj Mahal from the octagonal Musamman Burj tower.',
    specialty: 'Musamman Burj marble tower, Sheesh Mahal, and Diwan-i-Khas overlooking the Taj',
    priceRange: 'Entry ₹50 (Indians) / ₹650 (Foreigners)',
    openingHours: '06:00 AM - 06:00 PM',
    openingHour: 6,
    closingHour: 18,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Mughal Fortress', 'Red Sandstone', 'UNESCO Heritage']
  },

  // -------------------------------------------------------------------------
  // VARANASI DESTINATIONS
  // -------------------------------------------------------------------------
  {
    name: 'Dashashwamedh Ghat & Evening Ganga Aarti',
    slug: 'dashashwamedh-ghat-varanasi',
    citySlug: 'varanasi',
    stateSlug: 'uttar-pradesh',
    categorySlug: 'culture-traditions',
    address: 'Dashashwamedh Ghat Road, Bangali Tola, Varanasi 221001',
    coordinates: [83.0107, 25.3076],
    description:
      'The vibrant spiritual epicentre of Varanasi where saffron-robed priests perform the synchronized Maha Aarti at sunset, swinging multi-tiered brass oil lamps in devotion to Mother Ganga amid conch shells and incense.',
    specialty: 'Spectacular sunset Ganga Aarti ceremony with flaming brass lamps and floating diyas',
    priceRange: 'Free (Boat seating approx ₹200-₹500)',
    openingHours: 'Aarti begins at 06:45 PM daily',
    openingHour: 5,
    closingHour: 22,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Ganga Aarti', 'Spiritual Ritual', 'Sacred Ghat', 'Must Visit']
  },
  {
    name: 'Kashi Vishwanath Jyotirlinga Temple',
    slug: 'kashi-vishwanath-temple',
    citySlug: 'varanasi',
    stateSlug: 'uttar-pradesh',
    categorySlug: 'temples-religious',
    address: 'Lahori Tola, Varanasi, Uttar Pradesh 221001',
    coordinates: [83.0105, 25.3109],
    description:
      'One of the twelve supreme Jyotirlingas of Lord Shiva, crowned with a 15.5-metre golden spire donated by Maharaja Ranjit Singh in 1835 and transformed by the riverfront corridor.',
    specialty: 'Ancient golden-spired Shiva Jyotirlinga connecting the ghats with the sanctum',
    priceRange: 'Free general darshan',
    openingHours: '03:00 AM - 11:00 PM',
    openingHour: 3,
    closingHour: 23,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1600100397608-f010e42e0573?auto=format&fit=crop&w=1200&q=80',
    rating: 4.9,
    tags: ['Jyotirlinga', 'Sacred Shiva', 'Golden Spire', 'Kashi Corridor']
  },

  // -------------------------------------------------------------------------
  // AMRITSAR DESTINATIONS
  // -------------------------------------------------------------------------
  {
    name: 'Sri Harmandir Sahib (The Golden Temple)',
    slug: 'golden-temple-amritsar',
    citySlug: 'amritsar',
    stateSlug: 'punjab',
    categorySlug: 'temples-religious',
    address: 'Golden Temple Road, Atta Mandi, Amritsar, Punjab 143006',
    coordinates: [74.8765, 31.62],
    description:
      'The preeminent spiritual sanctuary of Sikhism, coated in 500 kg of pure gold leaf and shimmering in the centre of the sacred Amrit Sarovar (Pool of Nectar). Runs the world’s largest free community kitchen (Langar) feeding 100,000 pilgrims daily.',
    specialty: 'Pure gold-plated sanctum floating in holy sarovar, Gurbani kirtan 24/7, and free community Langar',
    priceRange: 'Free for everyone regardless of faith',
    openingHours: 'Open 24 hours',
    openingHour: 0,
    closingHour: 24,
    closedDays: [],
    recommendedDuration: 120,
    heroImage: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=1200&q=80',
    rating: 5.0,
    tags: ['Golden Temple', 'Sikhism', 'World Langar', 'Spiritual Peace']
  },
  {
    name: 'Wagah Border Beating Retreat Ceremony',
    slug: 'wagah-border-amritsar',
    citySlug: 'amritsar',
    stateSlug: 'punjab',
    categorySlug: 'culture-traditions',
    address: 'Grand Trunk Road, Wagah, Amritsar, Punjab 143108',
    coordinates: [74.5714, 31.6047],
    description:
      'The electrifying military drill and flag-lowering pageant conducted daily at sunset by India\'s BSF and Pakistan Rangers with high kicks, patriotic roars, and ceremonial gate closures.',
    specialty: 'Electrifying military choreography, high kicks, and patriotic stadium cheer',
    priceRange: 'Free entry (Arrive by 03:30 PM for seats)',
    openingHours: '04:30 PM - 06:00 PM',
    openingHour: 16,
    closingHour: 18,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Border Ceremony', 'BSF Pageantry', 'Patriotic Drill', 'Grand Trunk Road']
  },

  // -------------------------------------------------------------------------
  // HYDERABAD DESTINATIONS
  // -------------------------------------------------------------------------
  {
    name: 'Charminar & Laad Bazaar',
    slug: 'charminar-hyderabad',
    citySlug: 'hyderabad',
    stateSlug: 'telangana',
    categorySlug: 'heritage-architecture',
    address: 'Charminar Rd, Char Kaman, Ghansi Bazaar, Hyderabad 500002',
    coordinates: [78.4747, 17.3616],
    description:
      'Constructed in 1591 by Muhammad Quli Qutb Shah, this square granite monument features four soaring 56-metre minarets and an upper mosque, surrounded by the colourful lacquer bangle shops of Laad Bazaar.',
    specialty: 'Four soaring minarets and traditional lacquer bangle shopping in Laad Bazaar',
    priceRange: 'Entry ₹25 (Indians) / ₹300 (Foreigners)',
    openingHours: '09:30 AM - 05:30 PM',
    openingHour: 9,
    closingHour: 17,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Qutb Shahi', 'Laad Bazaar', 'Bangles', 'Iconic']
  },
  {
    name: 'Golconda Fort & Whispering Acoustic Vaults',
    slug: 'golconda-fort-hyderabad',
    citySlug: 'hyderabad',
    stateSlug: 'telangana',
    categorySlug: 'heritage-architecture',
    address: 'Ibrahim Bagh, Hyderabad, Telangana 500008',
    coordinates: [78.4011, 17.3833],
    description:
      'A medieval fortress built on a 120-metre granite hill, renowned for its diamond mines (which produced the Koh-i-Noor and Hope diamonds) and astonishing acoustic architecture where a clap at the entry dome sounds clearly at the hilltop pavilion.',
    specialty: 'Acoustic clapping pavilion warning system and vault where world\'s greatest diamonds were evaluated',
    priceRange: 'Entry ₹25 (Indians) / ₹300 (Foreigners)',
    openingHours: '09:00 AM - 05:30 PM',
    openingHour: 9,
    closingHour: 17,
    closedDays: [],
    recommendedDuration: 90,
    heroImage: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80',
    rating: 4.8,
    tags: ['Diamonds', 'Acoustic Vault', 'Granite Citadel', 'Qutb Shahi']
  },
  {
    name: 'Paradise Biryani (Secunderabad Flagship)',
    slug: 'paradise-biryani-hyderabad',
    citySlug: 'hyderabad',
    stateSlug: 'telangana',
    categorySlug: 'restaurants-food',
    address: 'SD Road, Sappu Bagh Enclave, Sindhi Colony, Secunderabad 500003',
    coordinates: [78.4867, 17.4418],
    description:
      'Serving Hyderabadi Dum Biryani since 1953, where long-grain basmati is sealed in handis with marinated mutton, saffron, and aromatic spices over charcoal embers.',
    specialty: 'Authentic Hyderabadi Mutton Dum Biryani with Mirchi ka Salan and creamy Raita',
    priceRange: '₹₹ (Approx ₹700 for two)',
    openingHours: '11:00 AM - 11:00 PM',
    openingHour: 11,
    closingHour: 23,
    closedDays: [],
    recommendedDuration: 60,
    heroImage: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80',
    rating: 4.7,
    tags: ['Dum Biryani', 'Hyderabadi Cuisine', 'Mirchi ka Salan', 'Legend']
  }
];

module.exports = { destinationsPart1 };

