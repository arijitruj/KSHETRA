/**
 * Curated Cross-State Cultural Connections & Comparative Heritage
 * Explicitly fulfills Master Prompt Section 13:
 * - Architectural Connections
 * - Visual & Traditional Arts
 * - Culinary Philosophies
 * - Performing Arts & Ritual Traditions
 */

const culturalThemes = [
  {
    id: 'architecture',
    title: 'Architectural Traditions & Spatial Design',
    subtitle: 'From Bengal Terracotta Temples to Desert Hill Forts and Kerala Timber Sanctuaries',
    description:
      'India’s architectural traditions evolved directly from local geography, geology, and seasonal climates—transforming clay in Bengal, red sandstone in Rajasthan, and teakwood in Kerala into world-renowned spatial masterpieces.',
    comparisons: [
      {
        stateName: 'West Bengal',
        stateSlug: 'west-bengal',
        tradition: 'Terracotta Brickwork & Curved Chala Roofs',
        description:
          'Due to the lack of building stone in the alluvial delta of the lower Gangetic plains, Bengali artisans baked local river clay into ornate terracotta tiles depicting epics at Bishnupur, crowned by graceful thatched-hut curved eaves (Bangla chala roof style) that inspired later Mughal architecture.',
        heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
        keyMonuments: ['Rasmancha (Bishnupur)', 'Jor Bangla Temple', 'Hazarduari Palace (Murshidabad)', 'Victoria Memorial (Kolkata)']
      },
      {
        stateName: 'Rajasthan',
        stateSlug: 'rajasthan',
        tradition: 'Sandstone Hill Forts, Jharokhas & Stepwells',
        description:
          'Carved from rugged desert red sandstone and Makrana marble, Rajput architecture emphasizes defensive citadels, intricate stone lattice jali work to filter harsh sunlight and dust, overhanging balconies (jharokhas), and subterranean stepwells (baolis) for precious water storage.',
        heroImage: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80',
        keyMonuments: ['Amber Fort (Jaipur)', 'Hawa Mahal Palace of Winds', 'Mehrangarh Citadel', 'Chand Baori Stepwell']
      },
      {
        stateName: 'Kerala',
        stateSlug: 'kerala',
        tradition: 'Monsoon-Adapted Timber Joinery & Sloping Clay Tile Roofs',
        description:
          'Crafted to withstand torrential maritime monsoons, indigenous Kerala architecture (Nalukettu) uses interlocking teakwood joinery without metal nails, expansive low-hanging gabled eaves, and open inner courtyards that optimize cross-ventilation and monsoon drainage.',
        heroImage: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
        keyMonuments: ['Padmanabhapuram Palace', 'Mattancherry Dutch Palace', 'Vadakkunnathan Temple (Thrissur)']
      }
    ]
  },
  {
    id: 'culinary',
    title: 'Culinary Philosophy & Flavor Geography',
    subtitle: 'From Freshwater Mustard Gravies to Arid Preservation and Spice Coast Coconut Curries',
    description:
      'India’s regional cuisines reflect ecological adaptation: Bengal’s bounty of river delta freshwater fish, Rajasthan’s ingenious milk-and-lentil preservation techniques for water scarcity, and Kerala’s tropical abundance of black pepper, curry leaves, and grated coconut.',
    comparisons: [
      {
        stateName: 'West Bengal',
        stateSlug: 'west-bengal',
        tradition: 'Mustard Oil, Freshwater Ilish & Chhena Sweets',
        description:
          'The Bengali palate reveres freshwater fish cooked in cold-pressed pungent mustard oil with Panch Phoron (5-seed spice blend), subtle bitter opening courses (Shukto), and an unparalleled canon of cottage cheese (Chhena) sweets like Rosogolla and Mishti Doi.',
        heroImage: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80',
        signatureDishes: ['Shorshe Ilish (Hilsa in mustard paste)', 'Kosha Mangsho', 'Cholar Dal with Luchi', 'Mishti Doi & Sandesh']
      },
      {
        stateName: 'Rajasthan',
        stateSlug: 'rajasthan',
        tradition: 'Gram Flour (Besan), Desi Ghee & Desert Sun-Dried Ker Sangri',
        description:
          'Adapted to arid warfare and scarcity of fresh vegetables, Rajasthani cuisine relies heavily on lentils, gram flour, yogurt, and desi ghee. Sun-dried desert beans and wild capers (Ker Sangri) and durable whole-wheat breads withstand weeks of travel.',
        heroImage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80',
        signatureDishes: ['Dal Baati Churma', 'Laal Maas (Smoked mutton with Mathania chilies)', 'Gatte ki Sabzi', 'Ghevar']
      },
      {
        stateName: 'Kerala',
        stateSlug: 'kerala',
        tradition: 'Fresh Grated Coconut, Malabar Black Pepper & Banana Leaf Sadyas',
        description:
          'Rooted in the ancient spice coast trade that drew Roman and Arab sailors, Kerala cooking infuses dishes with fresh coconut milk, black pepper, curry leaves, and shallots, crowned by the vegetarian ceremonial 26-dish feast—the Onam Sadya.',
        heroImage: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80',
        signatureDishes: ['Kerala Sadya on Banana Leaf', 'Appam with Coconut Vegetable Stew', 'Karimeen Pollichathu', 'Malabar Parotta']
      }
    ]
  },
  {
    id: 'performing-arts',
    title: 'Performing Arts & Ritual Theater',
    subtitle: 'From Masked Martial Chhau to Hypnotic Theyyam and Regal Ghoomar',
    description:
      'Dance and dramatic traditions in India transcend mere entertainment—they are living sacred rituals, martial arts, and cosmological storytelling passed down orally across generations.',
    comparisons: [
      {
        stateName: 'West Bengal',
        stateSlug: 'west-bengal',
        tradition: 'Purulia Chhau & Baul Mystic Songs',
        description:
          'Purulia Chhau is a vigorous semi-classical martial dance where performers don elaborate oversized papier-mâché masks and acrobatic somersaults to reenact battles from the Ramayana and Mahabharata, accompanied by thunderous Dhol drums.',
        heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
        keyArtForms: ['Purulia Chhau Masked Dance', 'Baul Folk Ballads', 'Gaudiya Nritya', 'Rabindra Nritya']
      },
      {
        stateName: 'Rajasthan',
        stateSlug: 'rajasthan',
        tradition: 'Ghoomar & Kalbelia Folk Dances',
        description:
          'Ghoomar, traditionally performed by Rajput women in swirling flared ghagra skirts, features fluid twirls and veil movements. The UNESCO-recognized Kalbelia dance of the nomadic snake-charmer community mimics the supple, serpentine movements of cobras.',
        heroImage: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80',
        keyArtForms: ['Ghoomar Twirling Dance', 'Kalbelia Snake-Charmers Dance', 'Bhavai Balancing Dance', 'Kathputli Puppetry']
      },
      {
        stateName: 'Kerala',
        stateSlug: 'kerala',
        tradition: 'Kathakali Dance-Drama & Theyyam Ritual Trance',
        description:
          'Kathakali combines dramatic facial mudras, elaborate makeup (Chutti), and eye movements to enact epic narratives. In North Kerala, Theyyam transforms the performer into a living deity through trance, colossal headdresses (Mudi), and fire-walking rites.',
        heroImage: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
        keyArtForms: ['Kathakali Classical Drama', 'Theyyam Deity Invocation', 'Mohiniyattam (Dance of Enchantress)', 'Kalaripayattu Martial Art']
      }
    ]
  },
  {
    id: 'visual-arts',
    title: 'Visual Arts, Textiles & Indigenous Crafts',
    subtitle: 'From Kalighat Patachitra Scrolls to Blue Pottery and Sacred Metal Mirrors',
    description:
      'Handloom weaves and artisanal masterworks evolved under royal patronage and temple rituals, representing sustainable indigenous metallurgy, natural dyes, and narrative painting.',
    comparisons: [
      {
        stateName: 'West Bengal',
        stateSlug: 'west-bengal',
        tradition: 'Kalighat Patachitra, Kantha & Baluchari Weaving',
        description:
          '19th-century scroll painters near Kalighat temple birthed a bold secular art movement depicting social satire. In textiles, Baluchari silk sarees depict mythological chariot scenes woven into the pallu, while Kantha upcycles vintage sarees with running-stitch embroideries.',
        heroImage: 'https://images.unsplash.com/photo-1571679654681-ba01b9e1e117?auto=format&fit=crop&w=800&q=80',
        masterpieces: ['Kalighat Patachitra', 'Baluchari Silk Weaves', 'Bankura Terracotta Horses', 'Kantha Embroidery']
      },
      {
        stateName: 'Rajasthan',
        stateSlug: 'rajasthan',
        tradition: 'Jaipur Blue Pottery, Miniature Paintings & Bandhani Tie-Dye',
        description:
          'Imported via Turko-Persian artisans, Jaipur Blue Pottery is crafted from quartz stone without clay, glazed with distinctive cobalt blues. Rajput court miniatures utilize microscopic single-hair squirrel brushes and real gold leaf.',
        heroImage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80',
        masterpieces: ['Jaipur Blue Pottery', 'Mewar/Marwar Court Miniatures', 'Bandhani Tie-Dye', 'Meenakari Enamel Work']
      },
      {
        stateName: 'Kerala',
        stateSlug: 'kerala',
        tradition: 'Aranmula Metal Mirror & Temple Wall Murals',
        description:
          'Aranmula Kannadi is a front-surface metal alloy mirror made exclusively by a single lineage of artisans in Aranmula without glass or silvering. Kerala temple murals paint dynamic gods on laterite walls using natural ochre and indigo pigments.',
        heroImage: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80',
        masterpieces: ['Aranmula Kannadi (Front-surface mirror)', 'Kerala Temple Murals', 'Kasavu Gold-bordered Sarees', 'Nettipattam Elephant Caparisons']
      }
    ]
  }
];

module.exports = { culturalThemes };

