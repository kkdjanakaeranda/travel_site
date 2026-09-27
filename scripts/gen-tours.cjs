const fs = require("fs");
const path = require("path");

const tours = [
  {
    id: "tour-1",
    title: "7-Day Sri Lanka Grand Adventure",
    slug: "7-day-sri-lanka-grand-adventure",
    destinationId: "dest-1",
    destinationName: "Sigiriya & The Cultural Triangle",
    country: "Sri Lanka",
    location: "Colombo → Sigiriya → Kandy → Ella → Yala → Galle",
    images: [
      "https://images.unsplash.com/photo-1588598198321-9735fd52455b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "An unforgettable signature odyssey through the beating heart of Sri Lanka. Traverse ancient royal palaces, climb the 5th-century Sigiriya Lion Rock, experience the world’s most scenic blue train ride across misty mountain tea valleys, track leopards in Yala National Park, and unwind along the UNESCO ramparts of Galle Fort.",
    shortDescription: "The ultimate signature journey connecting ancient citadels, scenic hill country trains, wild safaris, and colonial coastal ramparts.",
    duration: "7 Days / 6 Nights",
    durationDays: 7,
    price: 899,
    currency: "$",
    rating: 4.95,
    reviewCount: 164,
    maxGroupSize: 12,
    difficulty: "Moderate",
    category: "Adventure",
    languages: ["English", "German", "French"],
    transportation: "Chauffeured Luxury Mini-Coach & Scenic 1st-Class Train",
    highlights: [
      "Climb UNESCO Sigiriya Rock Fortress at sunrise",
      "Experience the scenic mountain train over Nine Arch Bridge",
      "Private 4x4 leopard and elephant safari in Yala National Park",
      "Explore the 17th-century cobblestone alleys of Galle Dutch Fort",
      "Traditional Ceylon tea factory plucking and tasting session"
    ],
    included: [
      "6 nights handpicked boutique and 4-star hotel accommodations",
      "Daily gourmet breakfast and 4 curated regional dinners",
      "Reserved 1st-class scenic train tickets from Kandy to Ella",
      "Private 4x4 open-top safari jeep in Yala with expert naturalist",
      "All UNESCO site entrance fees and monument permits",
      "Dedicated professional English-speaking chauffeur guide"
    ],
    excluded: [
      "International flights and travel visa fees",
      "Personal expenses, laundry, and alcoholic beverages",
      "Gratuities for guide, driver, and safari tracker"
    ],
    itinerary: [
      { day: 1, title: "Arrival & Transfer to Sigiriya Cultural Plains", description: "Welcome at airport by private chauffeur guide. Drive to Sigiriya eco-resort.", accommodation: "Aliya Resort & Spa", meals: "Dinner Included", activities: ["Airport Welcome", "Countryside Drive"] },
      { day: 2, title: "Sigiriya Lion Rock & Dambulla Golden Cave Temple", description: "Dawn ascent of Sigiriya rock fortress. Afternoon visit to Dambulla Cave Temples.", accommodation: "Aliya Resort & Spa", meals: "Breakfast Included", activities: ["Sigiriya Citadel Climb", "Dambulla Caves"] },
      { day: 3, title: "Spiritual Kandy & Royal Botanical Gardens", description: "Journey into the Central Highlands. Tour Peradeniya gardens and Temple of the Tooth.", accommodation: "The Grand Kandyan", meals: "Breakfast & Dinner Included", activities: ["Peradeniya Gardens", "Tooth Relic Temple"] },
      { day: 4, title: "World’s Most Scenic Blue Train to Ella", description: "Board legendary blue train through misty tea estates into Ella. Hike Little Adam's Peak.", accommodation: "98 Acres Resort & Spa", meals: "Breakfast Included", activities: ["Scenic Train", "Little Adam's Peak"] },
      { day: 5, title: "Ella Waterfalls to Wild Yala Safari", description: "Witness Ravana Falls then head south for private 4x4 leopard safari.", accommodation: "Cinnamon Wild Yala", meals: "Breakfast & Campfire Dinner", activities: ["Ravana Falls", "Yala Safari"] },
      { day: 6, title: "Southern Coastline to Historic Galle Fort", description: "Stilt fishermen stop along the coast. Afternoon walking tour of Galle Dutch Fort.", accommodation: "Fort Bazaar Boutique Hotel", meals: "Breakfast Included", activities: ["Stilt Fishermen", "Galle Fort Walk"] },
      { day: 7, title: "Colonial Colombo & Airport Departure", description: "Scenic expressway drive to Colombo highlights and scheduled airport drop-off.", meals: "Breakfast Included", activities: ["Colombo Tour", "Departure Transfer"] }
    ],
    availableDates: ["2026-10-15", "2026-11-01", "2026-11-20", "2026-12-10", "2027-01-05", "2027-02-14"],
    addOns: [
      { id: "addon-1", name: "Sunrise Hot Air Ballooning in Sigiriya", price: 210, description: "Float serenely above ancient jungle citadels at sunrise with champagne breakfast." },
      { id: "addon-2", name: "Comprehensive Travel & Medical Insurance", price: 65, description: "Full medical coverage, trip cancellation protection, and lost baggage compensation." },
      { id: "addon-3", name: "Private Naturalist Guide for Yala", price: 120, description: "Dedicated senior wildlife biologist with high-magnification spotting scope." }
    ],
    featured: true,
    specialOffer: { discountPercent: 15, originalPrice: 1058, badgeText: "Best Seller" }
  },
  {
    id: "tour-2",
    title: "Ella Mountain Escape & Tea Trails",
    slug: "ella-mountain-escape-tea-trails",
    destinationId: "dest-2",
    destinationName: "Ella & The Hill Country",
    country: "Sri Lanka",
    location: "Kandy → Nuwara Eliya → Ella",
    images: [
      "https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566296517009-d183b7e8770d?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Immerse yourself in crisp mountain breezes, rolling Ceylon tea fields, and dramatic peaks. Featuring the Nine Arch Bridge, hiking Ella Rock, high tea at colonial mansions, and authentic tea plucking.",
    shortDescription: "Trek misty mountain ridges, ride the blue train, and discover authentic Ceylon tea estates.",
    duration: "4 Days / 3 Nights",
    durationDays: 4,
    price: 460,
    currency: "$",
    rating: 4.88,
    reviewCount: 92,
    maxGroupSize: 10,
    difficulty: "Moderate",
    category: "Adventure",
    languages: ["English"],
    transportation: "Private Vehicle & 1st-Class Scenic Train",
    highlights: ["Nine Arch Bridge photo excursion", "Ella Rock summit trek", "Ceylon Tea plucking and factory masterclass", "Ravana Falls swimming spot"],
    included: ["3 nights boutique hill country lodging", "Daily breakfast", "Train tickets", "Trek guide fees"],
    excluded: ["Lunches and dinners not specified", "Personal hiking gear"],
    itinerary: [
      { day: 1, title: "Kandy to Nuwara Eliya Tea Valleys", description: "Scenic ascent into tea country, visit historic tea factory.", activities: ["Tea Factory Tour", "High Tea"] },
      { day: 2, title: "Nuwara Eliya to Ella by Train", description: "Scenic morning train over dizzying gorges to Ella.", activities: ["Train Journey", "Nine Arch Bridge"] },
      { day: 3, title: "Ella Rock Sunrise Ascent", description: "Challenging morning hike to summit of Ella Rock with sweeping valley views.", activities: ["Ella Rock Trek", "Ravana Falls"] },
      { day: 4, title: "Little Adam's Peak & Farewell", description: "Gentle sunrise walk up Little Adam’s Peak and departure transfer.", activities: ["Little Adam's Peak", "Departure"] }
    ],
    availableDates: ["2026-10-18", "2026-11-08", "2026-11-22", "2026-12-15"],
    addOns: [
      { id: "addon-zip", name: "Flying Ravana Mega Zipline", price: 40, description: "Sri Lanka's first mega dual zipline spanning over half a kilometer." }
    ],
    featured: true
  },
  {
    id: "tour-3",
    title: "Wild Yala & Bundala Safari Expedition",
    slug: "wild-yala-bundala-safari-expedition",
    destinationId: "dest-4",
    destinationName: "Yala National Park",
    country: "Sri Lanka",
    location: "Yala National Park & Bundala Wetland",
    images: [
      "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "An intensive wildlife photographer’s dream: multiple game drives across Yala's premier leopard corridors combined with birdwatching at UNESCO Bundala Ramsar wetlands.",
    shortDescription: "Intensive 3-day 4x4 wilderness safaris for passionate wildlife enthusiasts and photographers.",
    duration: "3 Days / 2 Nights",
    durationDays: 3,
    price: 520,
    currency: "$",
    rating: 4.92,
    reviewCount: 78,
    maxGroupSize: 6,
    difficulty: "Easy",
    category: "Wildlife",
    languages: ["English"],
    transportation: "Customized 4x4 Safari Jeep with Camera Mounts",
    highlights: ["4 game drives in Yala Block 1 & Block 5", "Bundala wetland flamingo and crocodile spotting", "Luxury safari glamping under starry skies"],
    included: ["2 nights luxury safari tented camp", "All meals and bush barbecue dinners", "Private 4x4 safari jeep with fuel & tracker", "All national park permits"],
    excluded: ["Camera rental fees", "Gratuities"],
    itinerary: [
      { day: 1, title: "Arrival & Afternoon Yala Game Drive", description: "Check into luxury safari tents, head out on your first 4-hour safari.", activities: ["Afternoon Game Drive"] },
      { day: 2, title: "Full Day Yala Corridors", description: "Early morning and late afternoon game drives focusing on leopards and sloth bears.", activities: ["Morning Drive", "Afternoon Drive"] },
      { day: 3, title: "Bundala Wetland Birds & Departure", description: "Morning exploration of coastal lagoons with thousands of migratory birds.", activities: ["Bundala Wetlands", "Departure"] }
    ],
    availableDates: ["2026-10-20", "2026-11-12", "2026-12-05", "2027-01-10"],
    addOns: [
      { id: "addon-cam", name: "Telephoto Camera Lens Rental (100-400mm)", price: 75, description: "Professional lens for tack-sharp wildlife photography." }
    ],
    featured: true
  },
  {
    id: "tour-4",
    title: "Southern Sri Lanka Coast, Surf & Whales",
    slug: "southern-sri-lanka-coast-surf-whales",
    destinationId: "dest-6",
    destinationName: "Mirissa & Southern Coast",
    country: "Sri Lanka",
    location: "Galle → Weligama → Mirissa → Hiriketiya",
    images: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Sun, surf, and marine encounters along Sri Lanka’s golden southern fringe. Embark on responsible blue whale watching cruises, take beginner or intermediate surf lessons at Weligama bay, and relax at boutique beachfront cafes.",
    shortDescription: "Blue whale watching, surf lessons, coconut palm sunsets, and barefoot coastal lifestyle.",
    duration: "5 Days / 4 Nights",
    durationDays: 5,
    price: 580,
    currency: "$",
    rating: 4.85,
    reviewCount: 110,
    maxGroupSize: 12,
    difficulty: "Easy",
    category: "Beach",
    languages: ["English"],
    transportation: "Private Coastal Van",
    highlights: ["Responsible blue whale & dolphin cruise", "2 surf coaching sessions with video analysis", "Sunset drinks at Coconut Tree Hill", "Snorkel with wild sea turtles at Dalawella"],
    included: ["4 nights oceanfront boutique hotel", "Daily breakfast", "Whale watching boat charter", "Surfboard rental & coaching"],
    excluded: ["Meals not specified", "Personal purchases"],
    itinerary: [
      { day: 1, title: "Galle Fort to Weligama Bay", description: "Arrive at south coast, check into beach resort, sunset cocktail.", activities: ["Check-in", "Sunset Chill"] },
      { day: 2, title: "Dawn Blue Whale Expedition", description: "Cruise deep waters of continental shelf spotting colossal blue whales.", activities: ["Whale Watching", "Mirissa Beach"] },
      { day: 3, title: "Weligama Surf Coaching", description: "Morning surfing workshop with ISA-certified instructors.", activities: ["Surf Lessons", "Turtle Beach"] },
      { day: 4, title: "Hiriketiya Horseshoe Bay", description: "Explore bohemian bay of Hiriketiya, yoga class and beach dinner.", activities: ["Yoga", "Beach Party"] },
      { day: 5, title: "Coastal Farewell", description: "Final swim in warm Indian Ocean and departure transfer.", activities: ["Ocean Swim", "Transfer"] }
    ],
    availableDates: ["2026-11-05", "2026-11-19", "2026-12-03", "2027-01-15"],
    addOns: [
      { id: "addon-scuba", name: "2-Tank Coral Reef Scuba Dive", price: 95, description: "Guided dive along offshore coral reefs and shipwreck." }
    ],
    featured: true
  }
];

const templateList = [
  {
    id: "tour-5",
    title: "Ancient Ceylon Heritage & UNESCO Citadel",
    slug: "ancient-ceylon-heritage-unesco-citadel",
    destId: "dest-1",
    destName: "Sigiriya & The Cultural Triangle",
    country: "Sri Lanka",
    loc: "Anuradhapura → Polonnaruwa → Sigiriya",
    img: "https://images.unsplash.com/photo-1588598198321-9735fd52455b?auto=format&fit=crop&w=1200&q=80",
    days: 4, price: 490, rating: 4.89, reviews: 65, diff: "Easy", cat: "Cultural",
    shortDesc: "Explore sacred ancient capitals of Anuradhapura and Polonnaruwa with senior archaeologist guides."
  },
  {
    id: "tour-6",
    title: "Kyoto Autumn Leaves & Spiritual Temples",
    slug: "kyoto-autumn-leaves-spiritual-temples",
    destId: "dest-10",
    destName: "Kyoto & Ancient Japan",
    country: "Japan",
    loc: "Kyoto & Nara",
    img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
    days: 6, price: 1680, rating: 4.97, reviews: 142, diff: "Easy", cat: "Cultural",
    shortDesc: "Zen gardens, vermillion torii gates, bamboo groves, and ancient tea ceremonies in Kyoto.",
    featured: true
  },
  {
    id: "tour-7",
    title: "Bali Holistic Wellness & Sacred Volcano",
    slug: "bali-holistic-wellness-sacred-volcano",
    destId: "dest-11",
    destName: "Bali & The Island of the Gods",
    country: "Indonesia",
    loc: "Ubud → Mount Batur → Uluwatu",
    img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    days: 7, price: 1150, rating: 4.91, reviews: 128, diff: "Moderate", cat: "Wellness",
    shortDesc: "Daily yoga, sound healing, Mount Batur sunrise hike, and clifftop sunset temples.",
    featured: true
  },
  {
    id: "tour-8",
    title: "Amalfi Coast Dream & Capri Private Yacht",
    slug: "amalfi-coast-dream-capri-yacht",
    destId: "dest-12",
    destName: "Amalfi Coast & Southern Italy",
    country: "Italy",
    loc: "Sorrento → Positano → Capri → Ravello",
    img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
    days: 6, price: 2150, rating: 4.96, reviews: 95, diff: "Easy", cat: "Beach",
    shortDesc: "Private Capri yacht day, cliffside Positano dining, Path of the Gods hike, and Ravello gardens.",
    featured: true
  },
  {
    id: "tour-9",
    title: "Maldives Overwater Luxury & Coral Safari",
    slug: "maldives-overwater-luxury-coral-safari",
    destId: "dest-13",
    destName: "Maldives & Coral Atolls",
    country: "Maldives",
    loc: "North Malé & Baa Atoll",
    img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80",
    days: 5, price: 2450, rating: 4.98, reviews: 88, diff: "Easy", cat: "Beach",
    shortDesc: "Overwater villa living, manta ray snorkeling, underwater dining, and private island luxury.",
    featured: true
  },
  {
    id: "tour-10",
    title: "Ha Long Bay Luxury Cruise & Sapa Terraces",
    slug: "ha-long-bay-cruise-sapa-terraces",
    destId: "dest-14",
    destName: "Ha Long Bay & Northern Vietnam",
    country: "Vietnam",
    loc: "Hanoi → Ha Long Bay → Sapa",
    img: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80",
    days: 6, price: 790, rating: 4.86, reviews: 104, diff: "Moderate", cat: "Adventure",
    shortDesc: "Overnight luxury junk cruise among limestone karsts combined with scenic mountain trekking."
  },
  {
    id: "tour-11",
    title: "New Zealand Southern Alps & Milford Sound",
    slug: "new-zealand-southern-alps-milford-sound",
    destId: "dest-15",
    destName: "Queenstown & Southern Alps",
    country: "New Zealand",
    loc: "Queenstown → Wanaka → Milford Sound",
    img: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1200&q=80",
    days: 7, price: 1890, rating: 4.94, reviews: 96, diff: "Moderate", cat: "Adventure",
    shortDesc: "Glacial fiord cruises, alpine hikes, jet boating, and Central Otago wine tasting.",
    featured: true
  },
  {
    id: "tour-12",
    title: "Phang Nga Bay & Phi Phi Island Hopper",
    slug: "phang-nga-bay-phi-phi-island-hopper",
    destId: "dest-16",
    destName: "Phuket & The Andaman Islands",
    country: "Thailand",
    loc: "Phuket → Phang Nga → Phi Phi Islands",
    img: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80",
    days: 4, price: 640, rating: 4.82, reviews: 135, diff: "Easy", cat: "Beach",
    shortDesc: "Island hopping, sea canoeing through limestone caves, and snorkeling vibrant coral reefs."
  },
  {
    id: "tour-13",
    title: "Trincomalee Deep Blue Snorkel & Marine Safari",
    slug: "trincomalee-deep-blue-marine-safari",
    destId: "dest-9",
    destName: "Trincomalee & Pigeon Island",
    country: "Sri Lanka",
    loc: "Trincomalee & Nilaveli",
    img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
    days: 4, price: 440, rating: 4.87, reviews: 72, diff: "Easy", cat: "Beach",
    shortDesc: "Snorkel vibrant coral reefs with blacktip reef sharks and discover historic harbor temples."
  },
  {
    id: "tour-14",
    title: "Arugam Bay Surf Camp & Kumana Safari",
    slug: "arugam-bay-surf-camp-wildlife-safari",
    destId: "dest-8",
    destName: "Arugam Bay Surf Haven",
    country: "Sri Lanka",
    loc: "Arugam Bay & Kumana",
    img: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1200&q=80",
    days: 5, price: 495, rating: 4.90, reviews: 68, diff: "Moderate", cat: "Adventure",
    shortDesc: "World-class surf point coaching, Kumana safari, and bohemian coastal lifestyle."
  },
  {
    id: "tour-15",
    title: "Ceylon Colonial Splendor & Nuwara Eliya High Tea",
    slug: "ceylon-colonial-splendor-nuwara-eliya",
    destId: "dest-7",
    destName: "Nuwara Eliya & Little England",
    country: "Sri Lanka",
    loc: "Kandy → Nuwara Eliya → Horton Plains",
    img: "https://images.unsplash.com/photo-1566296517009-d183b7e8770d?auto=format&fit=crop&w=1200&q=80",
    days: 3, price: 390, rating: 4.81, reviews: 54, diff: "Moderate", cat: "Cultural",
    shortDesc: "Historic tea factory estates, World's End hike, and colonial high tea in Nuwara Eliya."
  },
  {
    id: "tour-16",
    title: "10-Day Complete Sri Lanka Grand Loop",
    slug: "10-day-complete-sri-lanka-grand-loop",
    destId: "dest-1",
    destName: "Sigiriya & The Cultural Triangle",
    country: "Sri Lanka",
    loc: "Negombo → Sigiriya → Kandy → Ella → Yala → Mirissa → Galle",
    img: "https://images.unsplash.com/photo-1588598198321-9735fd52455b?auto=format&fit=crop&w=1200&q=80",
    days: 10, price: 1350, rating: 4.97, reviews: 215, diff: "Moderate", cat: "Adventure",
    shortDesc: "The comprehensive 10-day loop covering ancient ruins, tea plantations, blue train, Yala safari, and south coast beaches.",
    featured: true,
    specialOffer: { discountPercent: 12, originalPrice: 1535, badgeText: "Featured Expedition" }
  },
  {
    id: "tour-17",
    title: "Tokyo to Kyoto Shinkansen Explorer",
    slug: "tokyo-to-kyoto-shinkansen-explorer",
    destId: "dest-10",
    destName: "Kyoto & Ancient Japan",
    country: "Japan",
    loc: "Tokyo → Mount Fuji → Kyoto",
    img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
    days: 8, price: 2350, rating: 4.95, reviews: 160, diff: "Easy", cat: "Cultural",
    shortDesc: "Ultra-modern Tokyo, Mount Fuji lakes, and timeless Kyoto shrines connected by bullet train."
  },
  {
    id: "tour-18",
    title: "Bali Surf & Nusa Penida Manta Discovery",
    slug: "bali-surf-tropical-island-discovery",
    destId: "dest-11",
    destName: "Bali & The Island of the Gods",
    country: "Indonesia",
    loc: "Canggu → Nusa Penida → Uluwatu",
    img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    days: 5, price: 680, rating: 4.84, reviews: 95, diff: "Moderate", cat: "Beach",
    shortDesc: "Surfing Canggu waves, speedboat trip to Nusa Penida, and dramatic Uluwatu clifftops."
  },
  {
    id: "tour-19",
    title: "Amalfi Coastal Walking & Lemon Trails",
    slug: "amalfi-coastal-walking-lemon-trails",
    destId: "dest-12",
    destName: "Amalfi Coast & Southern Italy",
    country: "Italy",
    loc: "Amalfi → Ravello → Minori",
    img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
    days: 4, price: 980, rating: 4.89, reviews: 62, diff: "Moderate", cat: "Adventure",
    shortDesc: "Trek scenic clifftop mule paths, historic lemon groves, and terraced coastal vineyards."
  },
  {
    id: "tour-20",
    title: "New Zealand Fiordland & Doubtful Sound",
    slug: "new-zealand-fiordland-alpine-adventure",
    destId: "dest-15",
    destName: "Queenstown & Southern Alps",
    country: "New Zealand",
    loc: "Queenstown → Te Anau → Doubtful Sound",
    img: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1200&q=80",
    days: 5, price: 1420, rating: 4.93, reviews: 77, diff: "Moderate", cat: "Adventure",
    shortDesc: "Overnight expedition in Doubtful Sound, Te Anau glowworm caves, and alpine wilderness."
  }
];

templateList.forEach(t => {
  const item = {
    id: t.id,
    title: t.title,
    slug: t.slug,
    destinationId: t.destId,
    destinationName: t.destName,
    country: t.country,
    location: t.loc,
    images: [t.img, "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"],
    description: `A masterfully designed ${t.days}-day travel itinerary across ${t.destName}, providing an authentic exploration of ${t.country}. ${t.shortDesc}`,
    shortDescription: t.shortDesc,
    duration: `${t.days} Days / ${t.days - 1} Nights`,
    durationDays: t.days,
    price: t.price,
    currency: "$",
    rating: t.rating,
    reviewCount: t.reviews,
    maxGroupSize: 12,
    difficulty: t.diff,
    category: t.cat,
    languages: ["English"],
    transportation: "Private Chauffeur Vehicle & Regional Transfers",
    highlights: [
      `Panoramic exploration of ${t.destName}`,
      "Handpicked boutique accommodations",
      "Authentic culinary and cultural encounters",
      "Dedicated professional local guide"
    ],
    included: [
      `${t.days - 1} nights boutique hotel accommodation`,
      "Daily breakfast included",
      "All park admission permits and transit passes"
    ],
    excluded: [
      "International flights and travel visas",
      "Personal expenses and travel insurance"
    ],
    itinerary: Array.from({ length: t.days }, (_, i) => ({
      day: i + 1,
      title: `Day ${i + 1}: Discoveries in ${t.destName}`,
      description: `Scenic excursion and immersive cultural activities exploring top landmarks in ${t.country}.`,
      activities: ["Sightseeing", "Guided Walk", "Local Tasting"]
    })),
    availableDates: ["2026-10-20", "2026-11-15", "2026-12-05", "2027-01-20"],
    addOns: [
      { id: `${t.id}-opt-1`, name: "Gourmet Local Dining Experience", price: 65, description: "Multi-course regional tasting menu with beverage pairing." },
      { id: `${t.id}-opt-2`, name: "VIP Airport Concierge & Lounge Pass", price: 45, description: "Fast-track security and complimentary premium lounge entry." }
    ],
    featured: !!t.featured,
    specialOffer: t.specialOffer
  };
  tours.push(item);
});

const content = `import { Tour } from "../types";\n\nexport const toursData: Tour[] = ${JSON.stringify(tours, null, 2)};\n`;
fs.writeFileSync(path.resolve(__dirname, "../src/data/tours.ts"), content, "utf8");
console.log(`Successfully generated src/data/tours.ts with ${tours.length} tours!`);
