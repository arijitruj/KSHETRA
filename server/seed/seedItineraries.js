/**
 * Curated Pre-Configured Itineraries across ALL 36 Indian States & Union Territories
 * Seeded for instant viewing, exploration, and route optimization across India.
 */

const curatedItineraryTemplates = [
  // 1. DELHI
  {
    title: 'Delhi Imperial & Mughal Heritage Trail',
    stateSlug: 'delhi',
    citySlug: 'new-delhi',
    travelMode: 'driving',
    destinationSlugs: [
      'red-fort-delhi',
      'paranthe-wali-gali-delhi',
      'humayuns-tomb-delhi',
      'qutub-minar-delhi'
    ]
  },

  // 2. RAJASTHAN
  {
    title: 'Rajasthan Royal Citadel & Desert Forts Circuit',
    stateSlug: 'rajasthan',
    citySlug: 'jaipur',
    travelMode: 'driving',
    destinationSlugs: [
      'amber-palace-jaipur',
      'hawa-mahal-jaipur',
      'jantar-mantar-jaipur',
      'city-palace-udaipur',
      'mehrangarh-fort-jodhpur'
    ]
  },

  // 3. UTTAR PRADESH
  {
    title: 'Uttar Pradesh Sacred Ghats & Taj Mahal Trail',
    stateSlug: 'uttar-pradesh',
    citySlug: 'agra',
    travelMode: 'driving',
    destinationSlugs: [
      'taj-mahal-agra',
      'agra-fort',
      'bara-imambara-lucknow',
      'kashi-vishwanath-temple',
      'dashashwamedh-ghat-varanasi'
    ]
  },

  // 4. MAHARASHTRA
  {
    title: 'Maharashtra Coastline, Forts & Ellora Caves',
    stateSlug: 'maharashtra',
    citySlug: 'mumbai',
    travelMode: 'driving',
    destinationSlugs: [
      'gateway-of-india-mumbai',
      'csmt-terminus-mumbai',
      'marine-drive-mumbai',
      'shaniwar-wada-pune',
      'ellora-caves-kailasa'
    ]
  },

  // 5. KARNATAKA
  {
    title: 'Karnataka Vijayanagara & Mysore Royal Trail',
    stateSlug: 'karnataka',
    citySlug: 'bengaluru',
    travelMode: 'driving',
    destinationSlugs: [
      'bangalore-palace',
      'lalbagh-botanical-garden',
      'mysore-palace-amba-vilas',
      'vittala-temple-hampi'
    ]
  },

  // 6. TAMIL NADU
  {
    title: 'Tamil Nadu Great Dravidian Gopuram Circuit',
    stateSlug: 'tamil-nadu',
    citySlug: 'chennai',
    travelMode: 'driving',
    destinationSlugs: [
      'kapaleeshwarar-temple-chennai',
      'meenakshi-amman-temple-madurai'
    ]
  },

  // 7. KERALA
  {
    title: 'Kerala Tranquil Backwaters & Spice Hills Trail',
    stateSlug: 'kerala',
    citySlug: 'kochi',
    travelMode: 'driving',
    destinationSlugs: [
      'chinese-fishing-nets-kochi',
      'mattancherry-palace-kochi',
      'paradesi-synagogue-kochi',
      'vembanad-backwater-houseboat'
    ]
  },

  // 8. PUNJAB
  {
    title: 'Punjab Spiritual & Patriotism Trail',
    stateSlug: 'punjab',
    citySlug: 'amritsar',
    travelMode: 'driving',
    destinationSlugs: [
      'golden-temple-amritsar',
      'wagah-border-amritsar'
    ]
  },

  // 9. GOA
  {
    title: 'Goa Portuguese Baroque & Latin Quarter Trail',
    stateSlug: 'goa',
    citySlug: 'panaji',
    travelMode: 'driving',
    destinationSlugs: [
      'basilica-of-bom-jesus-goa',
      'fontainhas-latin-quarter-goa'
    ]
  },

  // 10. WEST BENGAL
  {
    title: 'Bengal Renaissance, Howrah & Cultural Trail',
    stateSlug: 'west-bengal',
    citySlug: 'kolkata',
    travelMode: 'driving',
    destinationSlugs: [
      'victoria-memorial',
      'howrah-bridge',
      'jorasanko-thakurbari',
      'dakshineswar-kali-temple',
      'princep-ghat'
    ]
  },

  // 11. HIMACHAL PRADESH
  {
    title: 'Himachal Alpine Sanctuaries & Pine Ridge Circuit',
    stateSlug: 'himachal-pradesh',
    citySlug: 'shimla',
    travelMode: 'driving',
    destinationSlugs: [
      'the-ridge-christ-church-shimla',
      'hadimba-devi-temple-manali'
    ]
  },

  // 12. ODISHA
  {
    title: 'Odisha Sacred Kalinga Architecture & Sun Temple',
    stateSlug: 'odisha',
    citySlug: 'puri',
    travelMode: 'driving',
    destinationSlugs: [
      'konark-sun-temple-odisha',
      'lingaraj-temple-bhubaneswar'
    ]
  },

  // 13. GUJARAT
  {
    title: 'Gujarat Stepwells, Sabarmati & Heritage Trail',
    stateSlug: 'gujarat',
    citySlug: 'ahmedabad',
    travelMode: 'driving',
    destinationSlugs: [
      'sabarmati-ashram-ahmedabad',
      'adalaj-stepwell-ahmedabad'
    ]
  },

  // 14. MADHYA PRADESH
  {
    title: 'Madhya Pradesh Heart of India Temples & Forts',
    stateSlug: 'madhya-pradesh',
    citySlug: 'khajuraho',
    travelMode: 'driving',
    destinationSlugs: [
      'gwalior-fort',
      'kandariya-mahadeva-khajuraho'
    ]
  },

  // 15. ANDHRA PRADESH
  {
    title: 'Andhra Coastal Citadel & Grand Canyon Circuit',
    stateSlug: 'andhra-pradesh',
    citySlug: 'visakhapatnam',
    travelMode: 'driving',
    destinationSlugs: [
      'ins-kurusura-submarine-vizag',
      'gandikota-fort-canyon'
    ]
  },

  // 16. TELANGANA
  {
    title: 'Telangana Nizam Charminar & Golconda Heritage',
    stateSlug: 'telangana',
    citySlug: 'hyderabad',
    travelMode: 'driving',
    destinationSlugs: [
      'charminar-hyderabad',
      'golconda-fort-hyderabad',
      'paradise-biryani-hyderabad'
    ]
  },

  // 17. BIHAR
  {
    title: 'Bihar Buddhist Enlightenment & Nalanda Trail',
    stateSlug: 'bihar',
    citySlug: 'patna',
    travelMode: 'driving',
    destinationSlugs: [
      'mahabodhi-temple-bodhgaya',
      'nalanda-university-ruins'
    ]
  },

  // 18. ASSAM
  {
    title: 'Assam Brahmaputra Tea & Kaziranga Wildlife Trail',
    stateSlug: 'assam',
    citySlug: 'guwahati',
    travelMode: 'driving',
    destinationSlugs: [
      'kamakhya-temple-guwahati',
      'kaziranga-rhino-safari'
    ]
  },

  // 19. JAMMU AND KASHMIR
  {
    title: 'Kashmir Valley Dal Lake & Gulmarg Alpine Circuit',
    stateSlug: 'jammu-and-kashmir',
    citySlug: 'srinagar',
    travelMode: 'driving',
    destinationSlugs: [
      'dal-lake-shikara-srinagar',
      'gulmarg-gondola',
      'shankaracharya-temple-srinagar'
    ]
  },

  // 20. LADAKH
  {
    title: 'Ladakh High-Pass Monasteries & Pangong Tso Trail',
    stateSlug: 'ladakh',
    citySlug: 'leh',
    travelMode: 'driving',
    destinationSlugs: [
      'thiksey-monastery-ladakh',
      'pangong-tso-lake'
    ]
  },

  // 21. UTTARAKHAND
  {
    title: 'Uttarakhand Sacred Ganga & Himalayan Foothills Trail',
    stateSlug: 'uttarakhand',
    citySlug: 'rishikesh',
    travelMode: 'driving',
    destinationSlugs: [
      'triveni-ghat-rishikesh',
      'har-ki-pauri-haridwar'
    ]
  },

  // 22. SIKKIM
  {
    title: 'Sikkim Kanchenjunga & Buddhist Gompa Circuit',
    stateSlug: 'sikkim',
    citySlug: 'gangtok',
    travelMode: 'driving',
    destinationSlugs: [
      'rumtek-monastery-sikkim',
      'gurudongmar-lake-sikkim'
    ]
  },

  // 23. ARUNACHAL PRADESH
  {
    title: 'Arunachal Tawang Monastery & Sela Pass Trail',
    stateSlug: 'arunachal-pradesh',
    citySlug: 'tawang',
    travelMode: 'driving',
    destinationSlugs: [
      'tawang-monastery-arunachal',
      'sela-pass-arunachal'
    ]
  },

  // 24. MEGHALAYA
  {
    title: 'Meghalaya Living Root Bridges & Waterfalls Trail',
    stateSlug: 'meghalaya',
    citySlug: 'shillong',
    travelMode: 'driving',
    destinationSlugs: [
      'living-root-bridges-meghalaya',
      'nohkalikai-falls-cherrapunji'
    ]
  },

  // 25. MANIPUR
  {
    title: 'Manipur Loktak Lake & Ancient Kangla Palace Trail',
    stateSlug: 'manipur',
    citySlug: 'imphal',
    travelMode: 'driving',
    destinationSlugs: [
      'ima-keithel-imphal',
      'kangla-fort-imphal'
    ]
  },

  // 26. NAGALAND
  {
    title: 'Nagaland Tribal Heritage & Kohima Memorial Trail',
    stateSlug: 'nagaland',
    citySlug: 'kohima',
    travelMode: 'driving',
    destinationSlugs: [
      'kisama-heritage-village-kohima',
      'kohima-war-cemetery'
    ]
  },

  // 27. MIZORAM
  {
    title: 'Mizoram Misty Highlands & Vantawng Falls Trail',
    stateSlug: 'mizoram',
    citySlug: 'aizawl',
    travelMode: 'driving',
    destinationSlugs: [
      'solomons-temple-aizawl',
      'vantawng-falls-serchhip'
    ]
  },

  // 28. TRIPURA
  {
    title: 'Tripura Royal Palaces & Neermahal Water Trail',
    stateSlug: 'tripura',
    citySlug: 'agartala',
    travelMode: 'driving',
    destinationSlugs: [
      'ujjayanta-palace-agartala',
      'neermahal-water-palace'
    ]
  },

  // 29. CHHATTISGARH
  {
    title: 'Chhattisgarh Chitrakote Falls & Bhoramdeo Heritage Trail',
    stateSlug: 'chhattisgarh',
    citySlug: 'raipur',
    travelMode: 'driving',
    destinationSlugs: [
      'chitrakote-falls-bastar',
      'bhoramdeo-temple-chhattisgarh'
    ]
  },

  // 30. JHARKHAND
  {
    title: 'Jharkhand Subarnarekha Falls & Baidyanath Sacred Trail',
    stateSlug: 'jharkhand',
    citySlug: 'ranchi',
    travelMode: 'driving',
    destinationSlugs: [
      'hundru-falls-ranchi',
      'baidyanath-dham-deoghar'
    ]
  },

  // 31. HARYANA
  {
    title: 'Haryana Kurukshetra Epic & Sacred Sarovar Trail',
    stateSlug: 'haryana',
    citySlug: 'kurukshetra',
    travelMode: 'driving',
    destinationSlugs: [
      'brahma-sarovar-kurukshetra',
      'jyotisar-kurukshetra'
    ]
  },

  // 32. CHANDIGARH
  {
    title: 'Chandigarh Modernist Architecture & Sukhna Lake Trail',
    stateSlug: 'chandigarh',
    citySlug: 'chandigarh-city',
    travelMode: 'driving',
    destinationSlugs: [
      'rock-garden-chandigarh',
      'sukhna-lake-chandigarh'
    ]
  },

  // 33. PUDUCHERRY
  {
    title: 'Puducherry French Promenade & Auroville Serenity Trail',
    stateSlug: 'puducherry',
    citySlug: 'puducherry-town',
    travelMode: 'driving',
    destinationSlugs: [
      'auroville-matrimandir-puducherry',
      'promenade-beach-puducherry'
    ]
  },

  // 34. ANDAMAN AND NICOBAR ISLANDS
  {
    title: 'Andaman Coral Haven & Cellular Jail Heritage Trail',
    stateSlug: 'andaman-and-nicobar-islands',
    citySlug: 'port-blair',
    travelMode: 'driving',
    destinationSlugs: [
      'cellular-jail-port-blair',
      'radhanagar-beach-havelock'
    ]
  },

  // 35. LAKSHADWEEP
  {
    title: 'Lakshadweep Turquoise Coral Atolls & Lagoon Trail',
    stateSlug: 'lakshadweep',
    citySlug: 'kavaratti',
    travelMode: 'driving',
    destinationSlugs: [
      'kavaratti-marine-aquarium',
      'bangaram-island-lagoon'
    ]
  },

  // 36. DADRA AND NAGAR HAVELI AND DAMAN AND DIU
  {
    title: 'Daman Portuguese Bastions & Coastal Trail',
    stateSlug: 'dadra-and-nagar-haveli-and-daman-and-diu',
    citySlug: 'daman',
    travelMode: 'driving',
    destinationSlugs: [
      'moti-daman-fort',
      'jampore-beach-daman'
    ]
  }
];

module.exports = { curatedItineraryTemplates };
