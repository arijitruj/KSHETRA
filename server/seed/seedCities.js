/**
 * City data for all major Indian states.
 * Coordinates: { latitude, longitude, defaultZoom }
 * Slugs must match the stateSlug values in seedData.js states array.
 */

const cities = [
  // -------------------------------------------------------------------------
  // WEST BENGAL
  // -------------------------------------------------------------------------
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
      'Century-old tramways — Asia\'s oldest running network',
      'Historic College Street with the world\'s largest secondhand book market'
    ],
    isFeatured: true
  },
  {
    name: 'Darjeeling',
    slug: 'darjeeling',
    stateSlug: 'west-bengal',
    tagline: 'Queen of the Hills, Toy Train & Champagne of Teas',
    overview:
      'Nestled in the lesser Himalayas at 2,042 metres, Darjeeling offers sweeping vistas of Kanchenjunga, UNESCO World Heritage Himalayan Railway steam engines, and emerald tea gardens that produce the finest first-flush teas in the world.',
    coordinates: { latitude: 27.041, longitude: 88.2663, defaultZoom: 14 },
    heroImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Kanchenjunga sunrise from Tiger Hill', 'Darjeeling Himalayan Toy Train', 'Glenary\'s Bakery & Cafe'],
    isFeatured: false
  },
  {
    name: 'Howrah',
    slug: 'howrah',
    stateSlug: 'west-bengal',
    tagline: 'Industrial Twin City & Spiritual Sanctuary on the Hooghly',
    overview:
      'Directly across the river from Kolkata, Howrah is home to the iconic Howrah Railway Terminus, Belur Math global headquarters of the Ramakrishna Mission, and the 250-year-old Great Banyan Tree at the Indian Botanic Garden.',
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
      'The sovereign seat of the Nawabs of Bengal before the Battle of Plassey (1757), Murshidabad retains extraordinary Nawabi grandeur centered around the 1,000-door Hazarduari Palace and the grand Katra Mosque.',
    coordinates: { latitude: 24.1759, longitude: 88.2679, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Hazarduari Palace with 1,000 doors', 'Katra Mosque', 'Nizamat Imambara'],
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
      'Perched at 1,250 metres overlooking the Teesta River valley, Kalimpong was the historic gateway for silk trade caravans into Tibet, renowned for Bhutanese gompas and exotic orchid nurseries.',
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

  // -------------------------------------------------------------------------
  // RAJASTHAN
  // -------------------------------------------------------------------------
  {
    name: 'Jaipur',
    slug: 'jaipur',
    stateSlug: 'rajasthan',
    tagline: 'The Pink City of Fortresses, Observatories & Bazaars',
    overview:
      'Founded in 1727 by Maharaja Sawai Jai Singh II, Jaipur is India\'s first planned city, painted terracotta pink in 1876 to welcome the Prince of Wales, forming a cornerstone of the world-famous Golden Triangle tourist circuit.',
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
      'Set around the tranquil azure waters of Lake Pichola, Udaipur is often called the Venice of the East, famed for its floating island palaces, the majestic City Palace complex, and Mewar dynasty heritage.',
    coordinates: { latitude: 24.5854, longitude: 73.7125, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Lake Pichola Boat Cruise', 'City Palace Complex', 'Jag Mandir Island Palace'],
    isFeatured: false
  },
  {
    name: 'Jodhpur',
    slug: 'jodhpur',
    stateSlug: 'rajasthan',
    tagline: 'The Blue City & Mehrangarh\'s Mighty Ramparts',
    overview:
      'Dominated by the colossal Mehrangarh Fort rising 125 metres above a tangle of indigo-painted lanes, Jodhpur is Rajasthan\'s second-largest city and the gateway to the Thar Desert, alive with spice markets and camel culture.',
    coordinates: { latitude: 26.2389, longitude: 73.0243, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Mehrangarh Fort commanding the Blue City', 'Toorji Ka Jhalra stepwell', 'Makhaniya Lassi at Shri Mishrilal Hotel'],
    isFeatured: false
  },
  {
    name: 'Jaisalmer',
    slug: 'jaisalmer',
    stateSlug: 'rajasthan',
    tagline: 'The Golden City & Living Desert Fortress',
    overview:
      'Jaisalmer Fort, the Sonar Qila or Golden Fortress, is one of the world\'s few living forts where a quarter of the city\'s population still resides within its honey-gold sandstone ramparts, surrounded by the vast Sam Sand Dunes.',
    coordinates: { latitude: 26.9157, longitude: 70.9083, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Jaisalmer Living Fort (Sonar Qila)', 'Sam Sand Dunes camel safari', 'Patwon Ki Haveli carved facade'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // KERALA
  // -------------------------------------------------------------------------
  {
    name: 'Kochi',
    slug: 'kochi',
    stateSlug: 'kerala',
    tagline: 'Queen of the Arabian Sea: Chinese Nets & Spice Quarters',
    overview:
      'A cosmopolitan coastal port where ancient Chinese fishing nets dip into the harbour, colonial Portuguese and Dutch architecture adorns Fort Kochi, and the aroma of cinnamon and cardamom fills Mattancherry lanes.',
    coordinates: { latitude: 9.9312, longitude: 76.2673, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Cantilevered Chinese Fishing Nets', 'Mattancherry Jewish Synagogue', 'Fort Kochi colonial streets'],
    isFeatured: true
  },
  {
    name: 'Alleppey',
    slug: 'alleppey',
    stateSlug: 'kerala',
    tagline: 'Venice of the East: Backwater Canals & Houseboat Trails',
    overview:
      'Alappuzha, locally known as Alleppey, is the nerve centre of Kerala\'s fabled backwater network — a vast labyrinth of lagoons, canals, and paddy-fringed waterways best explored aboard a traditional kettuvallam rice-boat houseboat.',
    coordinates: { latitude: 9.4981, longitude: 76.3388, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Houseboat cruises on Vembanad Lake', 'Nehru Trophy Snake Boat Race', 'Alappuzha Beach & lighthouse'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // DELHI (Union Territory)
  // -------------------------------------------------------------------------
  {
    name: 'New Delhi',
    slug: 'new-delhi',
    stateSlug: 'delhi',
    tagline: 'Eight Cities in One: Imperial Avenues & Mughal Monuments',
    overview:
      'India\'s capital is a layered palimpsest of eight historic cities, where Mughal mausoleums stand opposite Lutyens\' imperial sandstone boulevards, and bazaars of Chandni Chowk spill into glass-and-steel corridors of modernity.',
    coordinates: { latitude: 28.6139, longitude: 77.209, defaultZoom: 12 },
    heroImage: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1920&q=80',
    highlights: [
      'Red Fort — Mughal citadel of red sandstone on the Yamuna',
      'Humayun\'s Tomb — precursor to the Taj Mahal in white marble',
      'Qutub Minar — world\'s tallest brick minaret at 72.5 metres'
    ],
    isFeatured: true
  },

  // -------------------------------------------------------------------------
  // MAHARASHTRA
  // -------------------------------------------------------------------------
  {
    name: 'Mumbai',
    slug: 'mumbai',
    stateSlug: 'maharashtra',
    tagline: 'Maximum City: Gateway of India, Bollywood & the Arabian Sea',
    overview:
      'Mumbai is India\'s financial, cinematic, and fashion capital — a teeming megalopolis of Art Deco boulevards, colonial heritage precincts, street food on Juhu Chowpatty, and the dazzling excess of Bollywood.',
    coordinates: { latitude: 19.076, longitude: 72.8777, defaultZoom: 12 },
    heroImage: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1920&q=80',
    highlights: [
      'Gateway of India — basalt arch overlooking the Arabian Sea',
      'Elephanta Caves — UNESCO cave temples on Gharapuri Island',
      'Chhatrapati Shivaji Maharaj Terminus — Victorian Gothic railway palace'
    ],
    isFeatured: true
  },
  {
    name: 'Pune',
    slug: 'pune',
    stateSlug: 'maharashtra',
    tagline: 'Oxford of the East: Peshwa Heritage & Intellectual Energy',
    overview:
      'The cultural capital of Maharashtra, Pune blends the martial Maratha heritage of Shaniwar Wada with a thriving university belt, a booming IT industry, and a legendary café culture along the banks of the Mutha River.',
    coordinates: { latitude: 18.5204, longitude: 73.8567, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Shaniwar Wada Peshwa Fortress', 'Aga Khan Palace & Gandhi Memorial', 'Osho International Meditation Resort'],
    isFeatured: false
  },
  {
    name: 'Aurangabad',
    slug: 'aurangabad',
    stateSlug: 'maharashtra',
    tagline: 'Gateway to Ajanta & Ellora: Caves, Forts & Bibi Ka Maqbara',
    overview:
      'Founded by Mughal Emperor Aurangzeb, this city serves as the launching point for two UNESCO World Heritage Sites — the rock-cut Buddhist murals of Ajanta and the Hindu-Buddhist-Jain cave temples of Ellora.',
    coordinates: { latitude: 19.8762, longitude: 75.3433, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Ajanta Caves — 30 rock-cut Buddhist prayer halls', 'Ellora Caves — 34 Hindu, Jain & Buddhist temples', 'Bibi Ka Maqbara — Aurangzeb\'s Taj'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // TAMIL NADU
  // -------------------------------------------------------------------------
  {
    name: 'Chennai',
    slug: 'chennai',
    stateSlug: 'tamil-nadu',
    tagline: 'Gateway to South India: Dravidian Temples & Marina Sands',
    overview:
      'The capital of Tamil Nadu and cultural gateway to South India, Chennai combines the grandeur of Dravidian gopuram temple towers, the colonial legacy of Fort St. George, the world\'s second-longest urban beach at Marina, and a fiercely proud Carnatic music tradition.',
    coordinates: { latitude: 13.0827, longitude: 80.2707, defaultZoom: 12 },
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Kapaleeshwarar Temple gopuram in Mylapore', 'Marina Beach — world\'s second longest urban beach', 'Fort St. George — first British fortress in India'],
    isFeatured: false
  },
  {
    name: 'Madurai',
    slug: 'madurai',
    stateSlug: 'tamil-nadu',
    tagline: 'The Temple City: Meenakshi Amman & Living Pandya Heritage',
    overview:
      'One of the oldest continuously inhabited cities in the world, Madurai has been a seat of Tamil culture, Sangam poetry, and Shaivite devotion for over 2,500 years, anchored by the magnificent Meenakshi Amman Temple.',
    coordinates: { latitude: 9.9252, longitude: 78.1198, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Meenakshi Amman Temple — 14 painted gopurams', 'Thirumalai Nayakkar Mahal Palace', 'Famous Jigarthanda milk dessert'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // KARNATAKA
  // -------------------------------------------------------------------------
  {
    name: 'Bengaluru',
    slug: 'bengaluru',
    stateSlug: 'karnataka',
    tagline: 'Silicon Plateau: Garden City, Craft Beer & Vijayanagara Heritage',
    overview:
      'India\'s technology capital perches on the Deccan Plateau at 920 metres, blending the glass towers of its booming IT corridors with Tipu Sultan\'s summer palace, century-old botanical gardens, and an emerging craft-beer culture.',
    coordinates: { latitude: 12.9716, longitude: 77.5946, defaultZoom: 12 },
    heroImage: 'https://images.unsplash.com/photo-1600100397608-f010e42e0573?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Vidhana Soudha — neo-Dravidian legislative building', 'Lalbagh Botanical Garden — 240 acres', 'MTR (Mavalli Tiffin Rooms) — legendary South Indian breakfast'],
    isFeatured: false
  },
  {
    name: 'Mysuru',
    slug: 'mysuru',
    stateSlug: 'karnataka',
    tagline: 'City of Palaces, Dasara Grandeur & Sandalwood',
    overview:
      'The royal seat of the Wadiyar dynasty, Mysuru is renowned for the illuminated Mysore Palace — one of the most visited monuments in India — the vibrant Dasara procession, and the fragrance of sandalwood and incense filling its streets.',
    coordinates: { latitude: 12.2958, longitude: 76.6394, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1600100397608-f010e42e0573?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Mysore Palace illuminated with 97,000 bulbs', 'Chamundeshwari Temple atop Chamundi Hill', 'Devaraja Market — silk, sandalwood & flowers'],
    isFeatured: false
  },
  {
    name: 'Hampi',
    slug: 'hampi',
    stateSlug: 'karnataka',
    tagline: 'Ruins of the Vijayanagara Empire Among Boulder-Strewn Landscapes',
    overview:
      'A UNESCO World Heritage Site, Hampi was the capital of the last great Hindu empire of South India — the Vijayanagara — before its destruction in 1565. Its surreal landscape of giant granite boulders, lotus-shaped stone chariots, and ancient temples is utterly unlike anywhere else on Earth.',
    coordinates: { latitude: 15.335, longitude: 76.46, defaultZoom: 14 },
    heroImage: 'https://images.unsplash.com/photo-1600100397608-f010e42e0573?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Vittala Temple & iconic Stone Chariot', 'Virupaksha Temple — still active place of worship', 'Royal Enclosure & Lotus Mahal'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // UTTAR PRADESH
  // -------------------------------------------------------------------------
  {
    name: 'Agra',
    slug: 'agra',
    stateSlug: 'uttar-pradesh',
    tagline: 'The Taj: A Marble Poem to Eternal Love on the Yamuna',
    overview:
      'Agra was the Mughal imperial capital under Akbar, Jahangir, and Shah Jahan, who commissioned the Taj Mahal — the perfect white marble mausoleum widely regarded as the most beautiful building ever constructed — as an eternal testament to love.',
    coordinates: { latitude: 27.1767, longitude: 78.0081, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Taj Mahal — UNESCO pinnacle of Mughal architecture', 'Agra Fort — Mughal power and prison on the Yamuna', 'Fatehpur Sikri — Akbar\'s abandoned sandstone capital'],
    isFeatured: true
  },
  {
    name: 'Varanasi',
    slug: 'varanasi',
    stateSlug: 'uttar-pradesh',
    tagline: 'The Eternal City: Ganga Ghats, Moksha & Silk Weaving',
    overview:
      'Varanasi — ancient Kashi — is one of the oldest continuously inhabited cities on Earth and the holiest place in Hinduism. The evening Ganga Aarti on Dashashwamedh Ghat, burning pyres of Manikarnika, and the labyrinthine lanes of the old city make this unlike any other destination in India.',
    coordinates: { latitude: 25.3176, longitude: 82.9739, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Dashashwamedh Ghat — grand evening Ganga Aarti', 'Kashi Vishwanath Temple — Jyotirlinga', 'Sarnath — where Buddha first taught'],
    isFeatured: true
  },
  {
    name: 'Lucknow',
    slug: 'lucknow',
    stateSlug: 'uttar-pradesh',
    tagline: 'City of Nawabs: Awadhi Tehzeeb, Kebabs & Imambaras',
    overview:
      'The capital of Uttar Pradesh and former seat of the Nawabs of Awadh, Lucknow is celebrated throughout India for its exquisite Awadhi cuisine — especially the dum biryani and galouti kebab — its gracious Nawabi etiquette (tehzeeb), and its monumental Imambaras.',
    coordinates: { latitude: 26.8467, longitude: 80.9462, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Bara Imambara & the Bhul-Bhulaiya labyrinth', 'Tunday Kababi — legendary Galawat Kebab since 1905', 'Chowk Street Food Trail'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // GUJARAT
  // -------------------------------------------------------------------------
  {
    name: 'Ahmedabad',
    slug: 'ahmedabad',
    stateSlug: 'gujarat',
    tagline: 'Walled City of Stepwells, Gandhi\'s Ashram & Textile Heritage',
    overview:
      'India\'s first UNESCO World Heritage City, Ahmedabad\'s walled old city contains a remarkable concentration of intricate carved wooden havelis, ancient stepwells, and mosques, while Sabarmati Ashram on the river Sabarmati honours Mahatma Gandhi\'s legacy.',
    coordinates: { latitude: 23.0225, longitude: 72.5714, defaultZoom: 12 },
    heroImage: 'https://images.unsplash.com/photo-1609137144820-7f28247076a0?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Sabarmati Ashram — Gandhi\'s spinning wheel headquarters', 'Adalaj Vav — 15th-century ornate stepwell', 'Manek Chowk — open-air food market by night'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // PUNJAB
  // -------------------------------------------------------------------------
  {
    name: 'Amritsar',
    slug: 'amritsar',
    stateSlug: 'punjab',
    tagline: 'Spiritual Heart of Sikhism: Golden Temple & Wagah Pageantry',
    overview:
      'The holiest city in Sikhism, Amritsar was founded in 1577 by Guru Ram Das. The Sri Harmandir Sahib — the Golden Temple — submerged in the sacred Amrit Sarovar pool receives more daily visitors than the Taj Mahal, offering free langar (community meal) to all.',
    coordinates: { latitude: 31.634, longitude: 74.8723, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Sri Harmandir Sahib (Golden Temple) — 24/7 open to all', 'Jallianwala Bagh — site of 1919 massacre', 'Wagah Border Beating Retreat ceremony'],
    isFeatured: true
  },

  // -------------------------------------------------------------------------
  // HIMACHAL PRADESH
  // -------------------------------------------------------------------------
  {
    name: 'Shimla',
    slug: 'shimla',
    stateSlug: 'himachal-pradesh',
    tagline: 'The Summer Capital: Victorian Hill Station at 2,200 Metres',
    overview:
      'The former summer capital of British India sits on a ridge in the lower Himalayas, its colonnaded Mall Road flanked by neo-Gothic Christ Church, Victorian-era hotels, and pine forests dropping to valleys bright with rhododendron blossoms.',
    coordinates: { latitude: 31.1048, longitude: 77.1734, defaultZoom: 14 },
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80',
    highlights: ['The Ridge & neo-Gothic Christ Church', 'Jakhu Temple — 33-metre Hanuman statue', 'Kalka-Shimla Heritage Toy Train'],
    isFeatured: false
  },
  {
    name: 'Manali',
    slug: 'manali',
    stateSlug: 'himachal-pradesh',
    tagline: 'Alpine Gateway: Rohtang Glaciers, Riverside Orchards & Devi Temples',
    overview:
      'Perched at 2,050 metres in the Kullu Valley, Manali is the launching pad for Rohtang Pass, Spiti Valley, and the Leh-Ladakh highway. Its cedar forests hide ancient temples, its river banks overflow with apple orchards, and its markets sell Kullu shawls and Tibetan curios.',
    coordinates: { latitude: 32.2432, longitude: 77.1892, defaultZoom: 14 },
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Hadimba Devi Temple in Dhungri forest', 'Rohtang Pass at 3,978 metres', 'Solang Valley skiing and paragliding'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // JAMMU & KASHMIR
  // -------------------------------------------------------------------------
  {
    name: 'Srinagar',
    slug: 'srinagar',
    stateSlug: 'jammu-and-kashmir',
    tagline: 'Paradise on Earth: Shikhara Rides, Chinar Gardens & Dal Lake',
    overview:
      'The summer capital of Jammu & Kashmir sits on the shores of Dal Lake, ringed by the Himalayas and famous for its hand-carved walnut houseboats, centuries-old Mughal Gardens, and the bustling Lal Chowk where Nehru hoisted the Indian flag.',
    coordinates: { latitude: 34.0837, longitude: 74.7973, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Dal Lake shikhara rides at dawn', 'Shalimar & Nishat Mughal Gardens', 'Shankaracharya Temple atop Takht-e-Suleiman hill'],
    isFeatured: true
  },

  // -------------------------------------------------------------------------
  // LADAKH
  // -------------------------------------------------------------------------
  {
    name: 'Leh',
    slug: 'leh',
    stateSlug: 'ladakh',
    tagline: 'The Roof of the World: Lunar Landscapes & Himalayan Monasteries',
    overview:
      'At 3,524 metres, Leh is the administrative capital of Ladakh — a cold desert plateau of surreal moonscapes, turquoise high-altitude lakes, and ancient Tibetan Buddhist monasteries perched on clifftops above braided glacier rivers.',
    coordinates: { latitude: 34.1526, longitude: 77.5771, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Pangong Tso — turquoise lake at 4,350m altitude', 'Thiksey Monastery — 12-storey cliff-face gompa', 'Nubra Valley & Bactrian double-humped camels'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // GOA
  // -------------------------------------------------------------------------
  {
    name: 'Panaji',
    slug: 'panaji',
    stateSlug: 'goa',
    tagline: 'Portuguese Baroque, Latin Quarters & the Spirit of Susegad',
    overview:
      'The compact capital of Goa sits at the mouth of the Mandovi River, retaining the character of a Portuguese colonial town with its colourful Fontainhas Latin Quarter, baroque churches of Old Goa, and the laid-back susegad (Goan contentment) way of life.',
    coordinates: { latitude: 15.4989, longitude: 73.8278, defaultZoom: 14 },
    heroImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Basilica of Bom Jesus — St. Francis Xavier\'s relics', 'Fontainhas Latin Quarter', 'Old Goa UNESCO World Heritage churches'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // ODISHA
  // -------------------------------------------------------------------------
  {
    name: 'Bhubaneswar',
    slug: 'bhubaneswar',
    stateSlug: 'odisha',
    tagline: 'Temple City of India: Kalinga Architecture & Lingaraj',
    overview:
      'Bhubaneswar, the capital of Odisha, earned the title "Temple City" for its extraordinary concentration of over 500 medieval Kalinga-style temples — many still active — centred on the towering spire of the 11th-century Lingaraj Temple.',
    coordinates: { latitude: 20.2961, longitude: 85.8245, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1600100397608-f010e42e0573?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Lingaraj Temple — 55-metre Kalinga shikhara', 'Mukteshwar Temple — finest Odishan carving', 'Dhauli Peace Pagoda on Ashoka\'s battle site'],
    isFeatured: false
  },
  {
    name: 'Puri',
    slug: 'puri',
    stateSlug: 'odisha',
    tagline: 'Lord Jagannath\'s Abode: Ratha Yatra & Sacred Beach',
    overview:
      'One of the four sacred dhams of Hinduism, Puri is home to the mighty Jagannath Temple and the spectacular annual Rath Yatra chariot festival that draws millions of devotees. The town also fronts the Bay of Bengal with a sweeping golden beach.',
    coordinates: { latitude: 19.8135, longitude: 85.8312, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1600100397608-f010e42e0573?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Jagannath Temple — one of the four sacred Hindu dhams', 'Konark Sun Temple — 13th-century stone chariot', 'Puri Beach & Swargadwar'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // BIHAR
  // -------------------------------------------------------------------------
  {
    name: 'Bodh Gaya',
    slug: 'bodh-gaya',
    stateSlug: 'bihar',
    tagline: 'Navel of the Earth: Where the Buddha Attained Enlightenment',
    overview:
      'The most sacred site in Buddhism, Bodh Gaya is where Siddhartha Gautama attained enlightenment under the Bodhi Tree around 528 BCE. The UNESCO-listed Mahabodhi Temple complex receives pilgrims from every Buddhist nation on Earth.',
    coordinates: { latitude: 24.6963, longitude: 84.9916, defaultZoom: 14 },
    heroImage: 'https://images.unsplash.com/photo-1609137144820-7f28247076a0?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Mahabodhi Temple — UNESCO World Heritage Site', 'Sacred Bodhi Tree descendant', 'Great Buddha Statue — 25-metre seated figure'],
    isFeatured: false
  },
  {
    name: 'Patna',
    slug: 'patna',
    stateSlug: 'bihar',
    tagline: 'Ancient Pataliputra: Mauryan Capital on the Ganga',
    overview:
      'One of the oldest continuously inhabited cities in the world, Patna was ancient Pataliputra — the Mauryan imperial capital under Chandragupta and Ashoka. Today it retains vestiges of this grandeur alongside Sikh heritage at Takht Patna Sahib.',
    coordinates: { latitude: 25.5941, longitude: 85.1376, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1609137144820-7f28247076a0?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Golghar — Mughal-era granary dome', 'Patna Museum — Yakshi figurine & Mauryan relics', 'Takht Patna Sahib — Sikh sacred shrine'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // MADHYA PRADESH
  // -------------------------------------------------------------------------
  {
    name: 'Khajuraho',
    slug: 'khajuraho',
    stateSlug: 'madhya-pradesh',
    tagline: 'Chandela Temple Masterpieces: Erotic Sculpture & Divine Grace',
    overview:
      'The Khajuraho Group of Monuments is a UNESCO World Heritage Site comprising 25 surviving temples built by the Chandela dynasty between 950 and 1050 CE, celebrated worldwide for their extraordinary sculptural programmes depicting every dimension of human existence.',
    coordinates: { latitude: 24.8318, longitude: 79.9199, defaultZoom: 14 },
    heroImage: 'https://images.unsplash.com/photo-1609137144820-7f28247076a0?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Kandariya Mahadeva Temple — supreme example of Chandela art', 'Lakshmana Temple & erotic sculpture panels', 'Evening Sound & Light Show'],
    isFeatured: false
  },
  {
    name: 'Ujjain',
    slug: 'ujjain',
    stateSlug: 'madhya-pradesh',
    tagline: 'Mahakaleshwar Jyotirlinga & the Ancient Hindu Prime Meridian',
    overview:
      'One of the seven sacred Hindu pilgrimage cities (Sapta Puri), Ujjain on the Shipra River is home to the Mahakaleshwar Jyotirlinga — one of only 12 self-manifested Shivalingams — and was historically recognised as the Hindu world\'s prime meridian.',
    coordinates: { latitude: 23.1765, longitude: 75.7885, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1609137144820-7f28247076a0?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Mahakaleshwar Temple — Jyotirlinga with daily Bhasma Aarti', 'Ram Ghat & Kumbh Mela grounds on the Shipra', 'Kal Bhairav Temple'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // TELANGANA
  // -------------------------------------------------------------------------
  {
    name: 'Hyderabad',
    slug: 'hyderabad',
    stateSlug: 'telangana',
    tagline: 'City of Pearls: Charminar, Biryani & Nizami Grandeur',
    overview:
      'Founded in 1591 by Muhammad Quli Qutb Shah on the Musi River, Hyderabad blends the grandeur of Golconda Fort and the Charminar quarter with a world-famous biryani culture, the gem-trading lanes of Laad Bazaar, and India\'s booming information technology hub.',
    coordinates: { latitude: 17.385, longitude: 78.4867, defaultZoom: 12 },
    heroImage: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Charminar — four-minaret symbol of Hyderabad', 'Golconda Fort — acoustic whispering gallery', 'Paradise Biryani — the original Hyderabadi dum'],
    isFeatured: true
  },

  // -------------------------------------------------------------------------
  // ASSAM
  // -------------------------------------------------------------------------
  {
    name: 'Guwahati',
    slug: 'guwahati',
    stateSlug: 'assam',
    tagline: 'Gateway to the Northeast: Brahmaputra River & Kamakhya Shakti',
    overview:
      'The largest city in Northeast India sits astride the mighty Brahmaputra River, serving as the region\'s commercial hub and spiritual centre, home to the celebrated Kamakhya Devi temple atop Nilachal Hill — one of the most powerful Shakti Peethas.',
    coordinates: { latitude: 26.1445, longitude: 91.7362, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Kamakhya Temple — foremost Tantric Shakti Peetha', 'Umananda Island Temple on the Brahmaputra', 'Brahmaputra River cruise at twilight'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // SIKKIM
  // -------------------------------------------------------------------------
  {
    name: 'Gangtok',
    slug: 'gangtok',
    stateSlug: 'sikkim',
    tagline: 'Alpine Capital: Rumtek Monastery, Tsomgo Lake & Himalayan Vistas',
    overview:
      'Perched at 1,650 metres on a ridge in the Eastern Himalayas, Gangtok is the vibrant capital of India\'s smallest state. Colourful Tibetan Buddhist monasteries dot its hillsides, MG Marg is a pedestrian promenade of boutiques and cafes, and the horizon is commanded by Kanchenjunga.',
    coordinates: { latitude: 27.3314, longitude: 88.6138, defaultZoom: 14 },
    heroImage: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Rumtek Monastery — seat of the Karma Kagyu lineage', 'Tsomgo Lake at 3,753m frozen in winter', 'Namgyal Institute of Tibetology'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // UTTARAKHAND
  // -------------------------------------------------------------------------
  {
    name: 'Rishikesh',
    slug: 'rishikesh',
    stateSlug: 'uttarakhand',
    tagline: 'Yoga Capital of the World & White-Water Rafting on the Ganga',
    overview:
      'Set at the foothills of the Himalayas where the Ganga descends from the mountains, Rishikesh is the global headquarters of yoga and wellness tourism, dotted with ashrams, suspension bridges, and ghats alive with evening aarti rituals.',
    coordinates: { latitude: 30.0869, longitude: 78.2676, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Laxman Jhula suspension bridge over the Ganga', 'Triveni Ghat evening aarti ceremony', 'The Beatles Ashram (Chaurasi Kutia)'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // CHANDIGARH
  // -------------------------------------------------------------------------
  {
    name: 'Chandigarh',
    slug: 'chandigarh-city',
    stateSlug: 'chandigarh',
    tagline: 'The City Beautiful: Le Corbusier\'s Modernist Dream in India',
    overview:
      'India\'s best-planned city was designed from scratch by Swiss-French architect Le Corbusier after Partition, creating a grid of tree-lined sectors, the Capitol Complex of government buildings, and the remarkable Rock Garden of Nek Chand — a 40-acre sculpture park built from industrial waste.',
    coordinates: { latitude: 30.7333, longitude: 76.7794, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=1200&q=80',
    highlights: ['Rock Garden — 5,000 sculptures from industrial waste', 'Capitol Complex — Le Corbusier UNESCO masterpiece', 'Sukhna Lake & morning promenade'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // ANDHRA PRADESH
  // -------------------------------------------------------------------------
  {
    name: 'Visakhapatnam',
    slug: 'visakhapatnam',
    stateSlug: 'andhra-pradesh',
    tagline: 'City of Destiny: Submarine Museums, Hills & Eastern Ghats Coffee',
    overview:
      'Andhra Pradesh\'s largest city and principal seaport sprawls between the Eastern Ghats and the Bay of Bengal, offering a rare combination of scenic beaches, tribal Araku Valley coffee hills, and India\'s only submarine open to the public.',
    coordinates: { latitude: 17.6868, longitude: 83.2185, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1920&q=80',
    highlights: ['INS Kurusura Submarine Museum', 'Simhachalam Temple on a forested hill', 'Araku Valley tribal coffee trail'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // ANDAMAN AND NICOBAR ISLANDS
  // -------------------------------------------------------------------------
  {
    name: 'Port Blair',
    slug: 'port-blair',
    stateSlug: 'andaman-and-nicobar-islands',
    tagline: 'Emerald Capital of Cellular Jail, Coral Reefs & Island History',
    overview:
      'The tropical capital of the Andaman archipelago, Port Blair combines poignant Indian freedom struggle heritage at the historic Cellular Jail with pristine coral waters, colonial ruins on Ross Island, and coastal forest trails.',
    coordinates: { latitude: 11.6234, longitude: 92.7265, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Cellular Jail National Memorial', 'Ross Island (Netaji Subhash Chandra Bose Island)', 'Corbyn\'s Cove & Chidiya Tapu Sunset Point'],
    isFeatured: true
  },

  // -------------------------------------------------------------------------
  // ARUNACHAL PRADESH
  // -------------------------------------------------------------------------
  {
    name: 'Tawang',
    slug: 'tawang',
    stateSlug: 'arunachal-pradesh',
    tagline: 'Himalayan Citadel: India\'s Largest Buddhist Monastery at 3,048m',
    overview:
      'Perched high in the Eastern Himalayas near the Bhutan and Tibet borders, Tawang is renowned for the 400-year-old Tawang Monastery, frozen high-altitude glacial lakes like Madhuri Lake, and the snow-capped Sela Pass at 4,170m.',
    coordinates: { latitude: 27.5861, longitude: 91.8594, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1626014303757-6466336e4f35?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Tawang Monastery (Galden Namgey Lhatse)', 'Sela Pass & Sela Lake at 4,170 metres', 'Madhuri (Sangetsar) Lake surrounded by snow peaks'],
    isFeatured: true
  },

  // -------------------------------------------------------------------------
  // CHHATTISGARH
  // -------------------------------------------------------------------------
  {
    name: 'Raipur',
    slug: 'raipur',
    stateSlug: 'chhattisgarh',
    tagline: 'Heartland Gateway to Bastar Crafts, Waterfalls & Ancient Temples',
    overview:
      'The capital of Chhattisgarh combines ancient tribal craft traditions — like Dhokra bell metal and ironwork — with serene lakes, historic temples of Sirpur, and access to the thundering Chitrakote Waterfalls.',
    coordinates: { latitude: 21.2514, longitude: 81.6296, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1628172935272-3580521e1a5f?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Mahant Ghasidas Memorial Museum', 'Swami Vivekananda Sarovar (Budha Talab)', 'Sirpur Buddhist & Shiva Temple Complex'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // DADRA AND NAGAR HAVELI AND DAMAN AND DIU
  // -------------------------------------------------------------------------
  {
    name: 'Daman',
    slug: 'daman',
    stateSlug: 'dadra-and-nagar-haveli-and-daman-and-diu',
    tagline: 'Portuguese Coastal Fortress & Sun-Drenched Arabian Sea Promenade',
    overview:
      'Guarding the mouth of the Daman Ganga River, Daman features two monumental 16th-century Portuguese fortresses — Moti Daman and Nani Daman — surrounded by palm-fringed black sand beaches and colonial ramparts.',
    coordinates: { latitude: 20.3974, longitude: 72.8328, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Moti Daman Portuguese Fort & Ramparts', 'Church of Bom Jesus with gilded wood carvings', 'Jampore Beach watersports & coastal promenade'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // HARYANA
  // -------------------------------------------------------------------------
  {
    name: 'Kurukshetra',
    slug: 'kurukshetra',
    stateSlug: 'haryana',
    tagline: 'The Sacred Land of the Bhagavad Gita & Epic Mahabharata',
    overview:
      'One of India\'s most ancient sacred sites, Kurukshetra is where Lord Krishna delivered the immortal Bhagavad Gita to Arjuna beneath the banyan tree of Jyotisar, anchored by the vast sacred waters of Brahma Sarovar.',
    coordinates: { latitude: 29.9695, longitude: 76.8783, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Brahma Sarovar sacred water pool (1,800m long)', 'Jyotisar — birthplace of the Bhagavad Gita', 'Sheikh Chilli\'s Tomb & Mughal Garden Complex'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // JHARKHAND
  // -------------------------------------------------------------------------
  {
    name: 'Ranchi',
    slug: 'ranchi',
    stateSlug: 'jharkhand',
    tagline: 'City of Waterfalls: Chota Nagpur Forests & Tagore Hill',
    overview:
      'Set on the verdant Chota Nagpur Plateau at 650 metres, Ranchi is famous for its cascading waterfalls like Hundru and Dassam, ancient tribal cultural traditions, and serene vantage points atop Tagore Hill.',
    coordinates: { latitude: 23.3441, longitude: 85.3096, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1628172935272-3580521e1a5f?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Hundru Falls plummeting 98 metres on the Subarnarekha', 'Tagore Hill where Jyotirindranath Tagore stayed', 'Jagannath Temple built in 1691 atop a granite hillock'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // LAKSHADWEEP
  // -------------------------------------------------------------------------
  {
    name: 'Kavaratti',
    slug: 'kavaratti',
    stateSlug: 'lakshadweep',
    tagline: 'Coral Atoll Capital: Turquoise Lagoons & Pristine Marine Sanctuaries',
    overview:
      'The administrative capital of Lakshadweep is a pristine coral atoll with crystalline turquoise waters, swaying coconut palms, intricate driftwood and coral architecture at the Ujra Mosque, and protected marine turtle habitats.',
    coordinates: { latitude: 10.5667, longitude: 72.6417, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Kavaratti Marine Aquarium & Coral Reef Dive Sites', '17th-century Ujra Mosque with carved driftwood ceilings', 'Crystal-clear lagoon kayaking & glass-bottom boat tours'],
    isFeatured: true
  },

  // -------------------------------------------------------------------------
  // MANIPUR
  // -------------------------------------------------------------------------
  {
    name: 'Imphal',
    slug: 'imphal',
    stateSlug: 'manipur',
    tagline: 'Jeweled Valley: Floating Loktak Lake & Asia\'s All-Women Market',
    overview:
      'The historic capital of Manipur is surrounded by lush green hills, home to the ancient Kangla Palace citadel, the famous Ima Keithel — Asia\'s largest market run exclusively by 5,000 women — and the floating phumdis of Loktak Lake.',
    coordinates: { latitude: 24.817, longitude: 93.9368, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1626014303757-6466336e4f35?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Kangla Fort ancient royal palace on the Imphal River', 'Ima Keithel (Mother\'s Market) run entirely by women', 'Loktak Lake & Keibul Lamjao (World\'s only floating national park)'],
    isFeatured: true
  },

  // -------------------------------------------------------------------------
  // MEGHALAYA
  // -------------------------------------------------------------------------
  {
    name: 'Shillong',
    slug: 'shillong',
    stateSlug: 'meghalaya',
    tagline: 'Scotland of the East: Pine Hills, Living Root Bridges & Waterfalls',
    overview:
      'Perched at 1,525 metres, Shillong is the vibrant music and cultural capital of the Khasi Hills, celebrated for its cool highland climate, cascading waterfalls like Elephant Falls, living root bridges, and crystal-clear lakes.',
    coordinates: { latitude: 25.5788, longitude: 91.8933, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Umiam Lake (Barapani) panoramic water reservoir', 'Elephant Falls two-tier mountain cascade', 'Living Root Bridges of Nongriat and Cherrapunji'],
    isFeatured: true
  },

  // -------------------------------------------------------------------------
  // MIZORAM
  // -------------------------------------------------------------------------
  {
    name: 'Aizawl',
    slug: 'aizawl',
    stateSlug: 'mizoram',
    tagline: 'Cliffside Cloud City: Blue Mountains & Bamboo Dance Heritage',
    overview:
      'Built upon steep alpine ridges at 1,130 metres overlooking the Tlawng River valley, Aizawl is the cultural heartbeat of the Mizo people, known for its tranquil traffic discipline, traditional handlooms, and bamboo dance (Cheraw).',
    coordinates: { latitude: 23.7271, longitude: 92.7176, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Durtlang Hills viewpoint commanding the mountain city', 'Solomon\'s Temple white marble cathedral', 'Bara Bazar vibrant tribal handloom market'],
    isFeatured: false
  },

  // -------------------------------------------------------------------------
  // NAGALAND
  // -------------------------------------------------------------------------
  {
    name: 'Kohima',
    slug: 'kohima',
    stateSlug: 'nagaland',
    tagline: 'Warrior Highlands: Hornbill Festival Heritage & Dzukou Valley',
    overview:
      'The scenic hill capital of Nagaland sits at 1,444 metres, famous for the annual Hornbill Festival celebrating 16 distinct Naga tribes, the historic World War II Battle of Kohima Memorial, and treks into the emerald Dzukou Valley.',
    coordinates: { latitude: 25.6751, longitude: 94.1086, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1626014303757-6466336e4f35?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Kohima War Cemetery on Garrison Hill', 'Kisama Heritage Village (Venue of Hornbill Festival)', 'Dzukou Valley trekking trail & endemic lilies'],
    isFeatured: true
  },

  // -------------------------------------------------------------------------
  // PUDUCHERRY
  // -------------------------------------------------------------------------
  {
    name: 'Puducherry Town',
    slug: 'puducherry-town',
    stateSlug: 'puducherry',
    tagline: 'French Colonial Quarters, Auroville & Bay of Bengal Promenade',
    overview:
      'A unique enclave on the Coromandel Coast featuring the mustard-yellow colonial villas of White Town, bougainvillea-draped avenues, the experimental universal community of Auroville, and the spiritual sanctuary of Sri Aurobindo Ashram.',
    coordinates: { latitude: 11.9416, longitude: 79.8083, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1920&q=80',
    highlights: ['White Town (French Quarter) colonial heritage walk', 'Auroville & the golden Matrimandir sphere', 'Rock Beach Promenade & Sri Aurobindo Ashram'],
    isFeatured: true
  },

  // -------------------------------------------------------------------------
  // TRIPURA
  // -------------------------------------------------------------------------
  {
    name: 'Agartala',
    slug: 'agartala',
    stateSlug: 'tripura',
    tagline: 'Royal Manikya Palace City & Forest Rock Carvings',
    overview:
      'The royal capital of Tripura is centered around the majestic white Ujjayanta Palace, combining Bengali and indigenous Tripuri cultural heritage with bamboo handicrafts and access to the floating Neermahal Water Palace.',
    coordinates: { latitude: 23.8315, longitude: 91.2868, defaultZoom: 13 },
    heroImage: 'https://images.unsplash.com/photo-1626014303757-6466336e4f35?auto=format&fit=crop&w=1920&q=80',
    highlights: ['Ujjayanta Palace royal museum and Mughal gardens', 'Neermahal Water Palace on Rudrasagar Lake', 'Tripura Sundari Temple at Udaipur (One of 51 Shakti Peethas)'],
    isFeatured: false
  }
];

module.exports = { cities };

