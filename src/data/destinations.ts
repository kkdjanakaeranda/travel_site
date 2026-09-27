import { Destination } from "../types";

export const destinationsData: Destination[] = [
  {
    id: "dest-1",
    name: "Sigiriya & The Cultural Triangle",
    slug: "sigiriya-cultural-triangle",
    country: "Sri Lanka",
    region: "Central Province",
    image: "https://images.unsplash.com/photo-1588598198321-9735fd52455b?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1588598198321-9735fd52455b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Rising dramatically nearly 200 meters above the central plains, the ancient citadel of Sigiriya is an archaeological masterpiece featuring fifth-century water gardens, world-renowned frescoes, and the iconic Lion Rock fortress.",
    shortDescription: "Ascend the legendary 5th-century UNESCO Lion Rock fortress with panoramic views over ancient royal water gardens.",
    rating: 4.9,
    reviewCount: 342,
    tourCount: 6,
    startingPrice: 549,
    travelType: ["Culture", "Nature", "Adventure"],
    bestTimeToVisit: "December to April",
    topAttractions: ["Sigiriya Lion Rock Fortress", "Pidurangala Rock Sunrise", "Dambulla Cave Temple", "Minneriya Elephant Gathering"],
    thingsToDo: ["Climb to the summit at sunrise", "Explore the ancient water gardens", "Cycle through rural paddy fields", "Hot air ballooning over the plains"],
    travelTips: ["Start climbing early at 6:30 AM to avoid midday heat and crowds", "Wear comfortable shoes with solid grip", "Respect local temple dress codes when visiting Dambulla"],
    faqs: [
      { question: "How many steps to reach the top of Sigiriya?", answer: "There are approximately 1,200 steps to reach the summit, with multiple shaded resting terraces along the ascent." },
      { question: "Is Pidurangala Rock worth visiting alongside Sigiriya?", answer: "Yes! Pidurangala offers the absolute best panoramic photography vantage point overlooking Sigiriya Rock itself." }
    ],
    featured: true
  },
  {
    id: "dest-2",
    name: "Ella & The Hill Country",
    slug: "ella-hill-country",
    country: "Sri Lanka",
    region: "Uva Province",
    image: "https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566296517009-d183b7e8770d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Nestled high amidst cloud forests, lush rolling tea plantations, and dramatic mountain gaps, Ella is Sri Lanka’s premier adventure and hiking destination, famous for the Nine Arch Bridge and scenic blue train rides.",
    shortDescription: "Misty mountain peaks, emerald tea estates, cascading waterfalls, and the world-famous scenic train journey.",
    rating: 4.8,
    reviewCount: 420,
    tourCount: 8,
    startingPrice: 420,
    travelType: ["Nature", "Adventure", "Hiking"],
    bestTimeToVisit: "January to May",
    topAttractions: ["Nine Arch Demodara Bridge", "Little Adam's Peak", "Ravana Falls", "Ella Rock Summit"],
    thingsToDo: ["Watch the blue train cross the Nine Arch Bridge", "Hike Little Adam's Peak for sunrise", "Tour historic Ceylon tea factories", "Zipline across lush green valleys"],
    travelTips: ["Book scenic train tickets from Kandy to Ella at least 30 days in advance", "Evenings can get chilly; bring a light windbreaker"],
    faqs: [
      { question: "What is the train schedule for Nine Arch Bridge photo spots?", answer: "Trains generally cross between 9:20 AM, 11:45 AM, 3:30 PM, and 5:30 PM daily." }
    ],
    featured: true
  },
  {
    id: "dest-3",
    name: "Galle Fort & Southern Coast",
    slug: "galle-southern-coast",
    country: "Sri Lanka",
    region: "Southern Province",
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A 17th-century Portuguese and Dutch coastal bastion boasting cobblestone alleys, boutique heritage hotels, artisanal jewelry shops, and sweeping Indian Ocean sunsets from the ramparts.",
    shortDescription: "Colonial Dutch ramparts, oceanfront lighthouses, cobblestone cafes, and pristine golden sand beaches.",
    rating: 4.9,
    reviewCount: 388,
    tourCount: 5,
    startingPrice: 380,
    travelType: ["Culture", "Beaches", "Food"],
    bestTimeToVisit: "November to April",
    topAttractions: ["Galle Dutch Fort Ramparts", "Galle Lighthouse", "Maritime Archaeology Museum", "Unawatuna Beach"],
    thingsToDo: ["Sunset stroll along the ocean ramparts", "Boutique shopping and gelato tasting", "Snorkel with green sea turtles at Dalawella", "Surfing lessons at beginner-friendly breaks"],
    travelTips: ["Galle Fort is entirely pedestrian friendly; spend an entire afternoon wandering on foot", "Try local fresh seafood curry at the fort cafes"],
    faqs: [
      { question: "Is Galle Fort free to enter?", answer: "Yes, the living UNESCO Fort is completely open to the public without admission tickets." }
    ],
    featured: true
  },
  {
    id: "dest-4",
    name: "Yala National Park",
    slug: "yala-national-park",
    country: "Sri Lanka",
    region: "Southern / Uva",
    image: "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Boasting one of the world's highest densities of wild leopards, Yala is Sri Lanka’s premier wildlife sanctuary, where coastal lagoons meet dense dry scrub teeming with elephants, sloth bears, and crocodiles.",
    shortDescription: "Thrilling 4x4 wildlife safaris in search of elusive leopards, majestic Asian elephants, and sloth bears.",
    rating: 4.8,
    reviewCount: 295,
    tourCount: 4,
    startingPrice: 480,
    travelType: ["Wildlife", "Adventure", "Nature"],
    bestTimeToVisit: "February to June",
    topAttractions: ["Block 1 Safari Zone", "Patanangala Coastal Rock", "Sithulpawwa Ancient Rock Monastery", "Kumbukkan Oya River"],
    thingsToDo: ["Early morning and late afternoon game drives", "Glamping in luxury safari tented camps", "Birdwatching around freshwater lagoons"],
    travelTips: ["Book private safari jeeps with experienced naturalist trackers for better sightings", "Park is closed for maintenance in September and early October"],
    faqs: [
      { question: "What are the chances of seeing a leopard in Yala?", answer: "Block 1 has one of the highest leopard densities globally; multi-day safaris yield high sighting success rates." }
    ],
    featured: true
  },
  {
    id: "dest-5",
    name: "Kandy & The Sacred City",
    slug: "kandy-sacred-city",
    country: "Sri Lanka",
    region: "Central Province",
    image: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=800&q=80"
    ],
    description: "The last royal capital of Sri Lanka, cradled between lush mountain ridges and a serene central lake, home to the sacred Temple of the Tooth Relic and the Royal Botanical Gardens of Peradeniya.",
    shortDescription: "Spiritual heart of Ceylon, ancient royal palaces, cultural drumming dances, and botanical sanctuaries.",
    rating: 4.7,
    reviewCount: 310,
    tourCount: 5,
    startingPrice: 350,
    travelType: ["Culture", "Nature"],
    bestTimeToVisit: "December to April",
    topAttractions: ["Temple of the Sacred Tooth Relic (Sri Dalada Maligawa)", "Peradeniya Royal Botanical Gardens", "Kandy Lake Promenade", "Bahirawakanda Buddha Statue"],
    thingsToDo: ["Witness the evening Thevava ceremony at the temple", "Stroll through the giant palm avenues at Peradeniya", "Watch traditional Kandyan dance performances"],
    travelTips: ["Dress modestly covering shoulders and knees when visiting sacred temples", "Take a morning walk around Kandy Lake for quiet birdwatching"],
    faqs: [
      { question: "When is the Kandy Esala Perahera festival held?", answer: "The world-famous torchlit procession takes place annually during the July/August full moon season." }
    ]
  },
  {
    id: "dest-6",
    name: "Mirissa & Southern Coast",
    slug: "mirissa-southern-coast",
    country: "Sri Lanka",
    region: "Southern Province",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A tropical crescent haven famed for ethical blue whale watching cruises, swaying Coconut Tree Hill panoramas, vibrant beachfront dining, and laid-back surf breaks.",
    shortDescription: "Gentle blue ocean waters, majestic blue whales, palm-fringed coastlines, and barefoot beachfront seafood grills.",
    rating: 4.8,
    reviewCount: 275,
    tourCount: 4,
    startingPrice: 310,
    travelType: ["Beaches", "Wildlife", "Water Sports"],
    bestTimeToVisit: "November to April",
    topAttractions: ["Coconut Tree Hill", "Secret Beach", "Parrot Rock", "Mirissa Fishing Harbor"],
    thingsToDo: ["Morning blue whale watching boat expeditions", "Sunset photos at Coconut Tree Hill", "Catch beginner surf waves at Weligama bay", "Nighttime candlelit seafood barbecue on the sand"],
    travelTips: ["Choose accredited tour operators that maintain safe distance from marine life", "Visit Coconut Tree Hill early in the morning for fewer crowds"],
    faqs: [
      { question: "What whales can be spotted in Mirissa?", answer: "Blue whales, sperm whales, Bryde's whales, and playful spinner dolphins are regularly spotted." }
    ]
  },
  {
    id: "dest-7",
    name: "Nuwara Eliya & Little England",
    slug: "nuwara-eliya-little-england",
    country: "Sri Lanka",
    region: "Central Province",
    image: "https://images.unsplash.com/photo-1566296517009-d183b7e8770d?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1566296517009-d183b7e8770d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Perched at 1,868 meters above sea level with a refreshing crisp climate, Tudor-style colonial mansions, manicured Victoria Park gardens, Lake Gregory, and world-renowned Ceylon tea estates.",
    shortDescription: "Cool mountain breezes, manicured colonial estates, tea factories, and tranquil lakeside boat rides.",
    rating: 4.7,
    reviewCount: 220,
    tourCount: 3,
    startingPrice: 390,
    travelType: ["Nature", "Culture"],
    bestTimeToVisit: "February to May",
    topAttractions: ["Pedro Tea Estate & Factory", "Lake Gregory", "Horton Plains National Park & World's End", "Victoria Park"],
    thingsToDo: ["High tea at the historic Grand Hotel", "Hike to the World’s End cliff drop in Horton Plains", "Boating and horse riding at Lake Gregory"],
    travelTips: ["Pack warm layers and jackets as nighttime temperatures frequently drop to 10°C (50°F)"],
    faqs: [
      { question: "How early should you visit World's End?", answer: "Arrive at Horton Plains gate by 6:00 AM to reach the viewpoint before mist covers the abyss by 9:30 AM." }
    ]
  },
  {
    id: "dest-8",
    name: "Arugam Bay Surf Haven",
    slug: "arugam-bay",
    country: "Sri Lanka",
    region: "Eastern Province",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Ranked among the top ten surf points on earth, Arugam Bay is a bohemian surf sanctuary featuring world-class right-hand point breaks, lagoon safaris, and chilled-out beach shacks.",
    shortDescription: "Legendary right-hand point breaks, bohemian beach cafes, yoga retreats, and mangrove lagoon safaris.",
    rating: 4.9,
    reviewCount: 198,
    tourCount: 3,
    startingPrice: 340,
    travelType: ["Water Sports", "Beaches", "Adventure"],
    bestTimeToVisit: "May to October",
    topAttractions: ["Main Point Surf Break", "Elephant Rock", "Whiskey Point", "Kottukal Lagoon"],
    thingsToDo: ["Surf world-class waves", "Climb Elephant Rock for dramatic coastal sunset vistas", "Lagoon boat safari to spot wild elephants and water birds"],
    travelTips: ["Peak surf season runs opposite to the south coast, making Arugam Bay ideal from May through September"],
    faqs: [
      { question: "Are there beginner-friendly surf spots in Arugam Bay?", answer: "Yes, Peanut Farm and Baby Point have gentle rolling waves ideal for learners." }
    ]
  },
  {
    id: "dest-9",
    name: "Trincomalee & Pigeon Island",
    slug: "trincomalee-pigeon-island",
    country: "Sri Lanka",
    region: "Eastern Province",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80"],
    description: "Deep natural harbors, turquoise snorkeling coves with blacktip reef sharks at Pigeon Island Marine Park, and clifftop Koneswaram Temple overlooking the Indian Ocean.",
    shortDescription: "Crystal-clear coral reefs, blacktip reef sharks, secluded white sand beaches, and clifftop Hindu temples.",
    rating: 4.8,
    reviewCount: 184,
    tourCount: 4,
    startingPrice: 410,
    travelType: ["Beaches", "Water Sports", "Culture"],
    bestTimeToVisit: "May to October",
    topAttractions: ["Pigeon Island Marine National Park", "Koneswaram Temple & Swami Rock", "Nilaveli Beach", "Fort Frederick"],
    thingsToDo: ["Snorkel along living coral reefs", "Watch wild spotted deer roaming Fort Frederick", "Whale watching for sperm whales off the deep continental shelf"],
    travelTips: ["Carry reef-safe sunscreen and obey marine park guidelines regarding touching corals"],
    faqs: [
      { question: "Is snorkeling safe for children at Pigeon Island?", answer: "Yes, shallow nearshore reefs offer easy snorkeling with gentle waters during summer months." }
    ]
  },
  {
    id: "dest-10",
    name: "Kyoto & Ancient Japan",
    slug: "kyoto-ancient-japan",
    country: "Japan",
    region: "Kansai",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80"],
    description: "The cultural heart of Japan boasting thousands of classical Buddhist temples, serene Zen rock gardens, crimson torii gate tunnels, and preserved geisha districts in Gion.",
    shortDescription: "Golden pavilions, vermillion torii paths at Fushimi Inari, bamboo groves, and authentic tea ceremony rituals.",
    rating: 4.9,
    reviewCount: 520,
    tourCount: 7,
    startingPrice: 1250,
    travelType: ["Culture", "Food", "Photography"],
    bestTimeToVisit: "March to May & October to November",
    topAttractions: ["Fushimi Inari-taisha", "Kinkaku-ji (Golden Pavilion)", "Arashiyama Bamboo Grove", "Gion District"],
    thingsToDo: ["Walk through thousands of torii gates at dawn", "Attend a traditional matcha tea ceremony", "Savor Kaiseki multi-course dining"],
    travelTips: ["Purchase an ICOCA card for seamless metro and bus transit throughout Kyoto"],
    faqs: [
      { question: "When is the cherry blossom season?", answer: "Cherry blossoms typically peak from late March to early April depending on yearly weather." }
    ],
    featured: true
  },
  {
    id: "dest-11",
    name: "Bali & The Island of the Gods",
    slug: "bali-island-of-the-gods",
    country: "Indonesia",
    region: "Lesser Sunda Islands",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80"],
    description: "A spiritual paradise of terraced emerald rice fields in Ubud, clifftop sea temples in Uluwatu, black and golden sand beaches, and world-class holistic wellness retreats.",
    shortDescription: "Cascading rice terraces, sacred sea temples, vibrant tropical culture, and restorative yoga sanctuaries.",
    rating: 4.8,
    reviewCount: 460,
    tourCount: 6,
    startingPrice: 890,
    travelType: ["Wellness", "Culture", "Beaches"],
    bestTimeToVisit: "April to October",
    topAttractions: ["Tegallalang Rice Terraces", "Uluwatu Clifftop Temple", "Mount Batur Sunrise Volcano", "Sacred Monkey Forest Sanctuary"],
    thingsToDo: ["Sunrise hike up Mount Batur volcano", "Traditional Kecak fire dance at Uluwatu", "Balinese cooking workshop"],
    travelTips: ["Dress respectfully in sarongs when entering temples; rental sarongs are provided at gates"],
    faqs: [
      { question: "Is Bali suitable for solo travelers?", answer: "Bali is one of the safest and most welcoming destinations for solo travelers globally." }
    ],
    featured: true
  },
  {
    id: "dest-12",
    name: "Amalfi Coast & Southern Italy",
    slug: "amalfi-coast-italy",
    country: "Italy",
    region: "Campania",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80"],
    description: "Dramatic Mediterranean cliffs tumbling into cobalt waters, pastel-painted seaside villages, fragrant lemon groves, and cliffside dining in Positano and Ravello.",
    shortDescription: "Dramatic seaside cliffs, pastel-hued villages, cliff-edge infinity gardens, and Mediterranean cuisine.",
    rating: 4.9,
    reviewCount: 390,
    tourCount: 5,
    startingPrice: 1450,
    travelType: ["Beaches", "Food", "Culture"],
    bestTimeToVisit: "May to June & September to October",
    topAttractions: ["Positano Cliffside Village", "Path of the Gods (Sentiero degli Dei)", "Villa Rufolo in Ravello", "Capri Island"],
    thingsToDo: ["Hike the Path of the Gods trail", "Charter a private wooden gozzo boat to Capri", "Sip authentic limoncello overlooking the sea"],
    travelTips: ["Take ferry transfers rather than buses along the winding coastal roads to avoid traffic"],
    faqs: [
      { question: "How to best get around the Amalfi Coast?", answer: "Passenger ferries connect Salerno, Amalfi, and Positano quickly with spectacular views." }
    ]
  },
  {
    id: "dest-13",
    name: "Maldives & Coral Atolls",
    slug: "maldives-coral-atolls",
    country: "Maldives",
    region: "Indian Ocean",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80"],
    description: "The pinnacle of tropical luxury: overwater bungalows suspended over luminous turquoise lagoons, vibrant coral reefs teeming with manta rays, and private island romance.",
    shortDescription: "Iconic overwater bungalows, powder-soft white sand, manta ray cleaning stations, and barefoot luxury.",
    rating: 5.0,
    reviewCount: 312,
    tourCount: 4,
    startingPrice: 1850,
    travelType: ["Beaches", "Wellness", "Water Sports"],
    bestTimeToVisit: "November to April",
    topAttractions: ["North Malé Atoll", "Baa Atoll UNESCO Biosphere", "Ari Atoll Whale Shark Spots", "Vaadhoo Bioluminescent Beach"],
    thingsToDo: ["Swim alongside gentle giant manta rays", "Dine at an underwater glass restaurant", "Sunset dolphin catamaran cruise"],
    travelTips: ["Speedboats service nearby atolls, while distant luxury resorts require scenic seaplane transfers"],
    faqs: [
      { question: "Do you need a visa to visit the Maldives?", answer: "A 30-day tourist visa is granted on arrival for travelers of all nationalities with confirmed bookings." }
    ]
  },
  {
    id: "dest-14",
    name: "Ha Long Bay & Northern Vietnam",
    slug: "ha-long-bay-vietnam",
    country: "Vietnam",
    region: "Quang Ninh",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80"],
    description: "Thousands of towering limestone karsts draped in emerald rainforests emerging from tranquil emerald waters, best experienced aboard luxury overnight wooden junks.",
    shortDescription: "Dramatic limestone karsts rising from emerald waters, floating fishing villages, and hidden grotto caves.",
    rating: 4.8,
    reviewCount: 360,
    tourCount: 5,
    startingPrice: 620,
    travelType: ["Nature", "Adventure", "Culture"],
    bestTimeToVisit: "October to December & March to May",
    topAttractions: ["Sung Sot (Surprise Cave)", "Ti Top Island Peak", "Lan Ha Bay", "Cua Van Floating Village"],
    thingsToDo: ["Kayak through hidden karst lagoons", "Early morning Tai Chi on cruise sundecks", "Squid fishing by night"],
    travelTips: ["Choose 2-night/3-day cruises into quieter Lan Ha or Bai Tu Long bays for greater seclusion"],
    faqs: [
      { question: "How far is Ha Long Bay from Hanoi?", answer: "The modern expressway transfer from Hanoi takes around 2.5 hours by luxury limousine van." }
    ]
  },
  {
    id: "dest-15",
    name: "Queenstown & Southern Alps",
    slug: "queenstown-southern-alps",
    country: "New Zealand",
    region: "Otago",
    image: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=800&q=80"],
    description: "The adventure capital of the world, set against the jagged peaks of The Remarkables and crystal-clear Lake Wakatipu, gateway to Milford Sound fiords.",
    shortDescription: "Pristine glacial lakes, towering alpine peaks, Milford Sound cruises, and world-class thrill-seeking.",
    rating: 4.9,
    reviewCount: 410,
    tourCount: 5,
    startingPrice: 1390,
    travelType: ["Adventure", "Nature", "Hiking"],
    bestTimeToVisit: "December to February (Summer) & July to August (Ski)",
    topAttractions: ["Milford Sound Fiord", "Lake Wakatipu", "The Remarkables Mountain Range", "Bob's Peak Skyline"],
    thingsToDo: ["Scenic flight and cruise across Milford Sound", "Skyline Gondola and luge rides", "Central Otago Pinot Noir winery tours"],
    travelTips: ["Allow a full day for the overland Milford Sound trip or take a scenic fixed-wing flight to save time"],
    faqs: [
      { question: "Is Queenstown only for extreme adrenaline junkies?", answer: "Not at all; Queenstown is equally celebrated for world-class dining, spas, wine estates, and serene cruises." }
    ]
  },
  {
    id: "dest-16",
    name: "Phuket & The Andaman Islands",
    slug: "phuket-andaman-islands",
    country: "Thailand",
    region: "Southern Thailand",
    image: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=800&q=80"],
    description: "Thailand's premier island escape featuring dramatic limestone sea caves in Phang Nga Bay, vibrant Old Phuket Sino-Portuguese heritage, and turquoise Phi Phi waters.",
    shortDescription: "Limestone sea cliffs, vibrant night markets, Sino-Portuguese shophouses, and island-hopping adventures.",
    rating: 4.7,
    reviewCount: 445,
    tourCount: 5,
    startingPrice: 580,
    travelType: ["Beaches", "Food", "Water Sports"],
    bestTimeToVisit: "November to April",
    topAttractions: ["Phang Nga Bay & James Bond Island", "Phi Phi Islands", "Big Buddha Phuket", "Old Phuket Town"],
    thingsToDo: ["Speedboat island tour to Maya Bay", "Explore Sino-Portuguese cafe culture and street art", "Sunset cocktail cruise off Promthep Cape"],
    travelTips: ["Rent a scooter only if you have international licensing and prior experience; use Grab or taxi apps otherwise"],
    faqs: [
      { question: "How is the weather during the green season?", answer: "May to October sees monsoon rains, but mornings are often bright with fewer crowds and lower resort rates." }
    ]
  }
];
