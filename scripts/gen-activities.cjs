const fs = require("fs");
const path = require("path");

const cats = ['Adventure','Wildlife','Hiking','Beaches','Culture','Food','Photography','Water Sports','Wellness','Nightlife'];
const base = [
  { n: "Dawn Hot Air Ballooning over Sigiriya", c: "Adventure", d: "Sigiriya", l: "Sigiriya Plains, Sri Lanka", p: 210, dur: "3.5 Hours", r: 4.95, img: "https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=800&q=80", desc: "Drift weightlessly above the jungle canopy as dawn reveals Sigiriya Rock." },
  { n: "Private Leopard Safari in Yala", c: "Wildlife", d: "Yala", l: "Yala National Park, Sri Lanka", p: 135, dur: "4.5 Hours", r: 4.91, img: "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=800&q=80", desc: "Track elusive leopards, wild elephants, and sloth bears across sand dunes." },
  { n: "Little Adam’s Peak & Ella Rock Hike", c: "Hiking", d: "Ella", l: "Ella, Sri Lanka", p: 45, dur: "5 Hours", r: 4.88, img: "https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=800&q=80", desc: "Ascend tea estates to take in views of Ella Gap and waterfalls." },
  { n: "Blue Whale & Dolphin Watching", c: "Wildlife", d: "Mirissa", l: "Mirissa, Sri Lanka", p: 75, dur: "4 Hours", r: 4.84, img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80", desc: "Cruise into the Indian Ocean to observe the largest creatures on Earth." },
  { n: "Weligama Surf Coaching", c: "Water Sports", d: "Mirissa", l: "Weligama Bay, Sri Lanka", p: 40, dur: "2 Hours", r: 4.92, img: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=800&q=80", desc: "Catch peeling waves in the calm bay with ISA-certified instructors." },
  { n: "Ceylon Tea Plucking & Tasting", c: "Culture", d: "Nuwara Eliya", l: "Nuwara Eliya, Sri Lanka", p: 55, dur: "3 Hours", r: 4.87, img: "https://images.unsplash.com/photo-1566296517009-d183b7e8770d?auto=format&fit=crop&w=800&q=80", desc: "Don plucking baskets, pick two leaves and a bud, and tour an operational factory." },
  { n: "Sri Lankan Village Cooking Masterclass", c: "Food", d: "Sigiriya", l: "Habarana, Sri Lanka", p: 48, dur: "3 Hours", r: 4.96, img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80", desc: "Harvest fresh spices and cook clay-pot curries over coconut wood hearths." },
  { n: "Pigeon Island Shark Snorkeling", c: "Water Sports", d: "Trincomalee", l: "Nilaveli, Sri Lanka", p: 85, dur: "4 Hours", r: 4.89, img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80", desc: "Snorkel alongside harmless blacktip reef sharks and sea turtles." },
  { n: "Galle Fort Sunset History Walk", c: "Culture", d: "Galle", l: "Galle Fort, Sri Lanka", p: 35, dur: "2.5 Hours", r: 4.93, img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80", desc: "Explore Dutch colonial villas and ramparts at sunset with a local historian." },
  { n: "Traditional Kyoto Tea Ceremony", c: "Culture", d: "Kyoto", l: "Gion, Kyoto, Japan", p: 95, dur: "2 Hours", r: 4.97, img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80", desc: "Dress in silk kimono and partake in meditative Chado matcha ritual." },
  { n: "Mount Batur Sunrise Volcano Trek", c: "Hiking", d: "Bali", l: "Kintamani, Bali, Indonesia", p: 65, dur: "6 Hours", r: 4.90, img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80", desc: "Hike under the stars to watch sunrise over volcanic caldera." },
  { n: "Private Gozzo Boat to Capri", c: "Beaches", d: "Amalfi Coast", l: "Positano, Italy", p: 490, dur: "7 Hours", r: 4.98, img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80", desc: "Sail past dramatic limestone sea stacks with champagne and swimming stops." },
  { n: "Swim with Manta Rays in Hanifaru Bay", c: "Water Sports", d: "Maldives", l: "Baa Atoll, Maldives", p: 195, dur: "3 Hours", r: 4.99, img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80", desc: "Snorkel in the world's greatest gathering site for oceanic manta rays." },
  { n: "Shotover River Canyon Jet Boating", c: "Adventure", d: "Queenstown", l: "Queenstown, New Zealand", p: 110, dur: "1.5 Hours", r: 4.94, img: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=800&q=80", desc: "Race through narrow sheer-walled rocky canyons with 360-degree spins." },
  { n: "Sunset Acoustic Catamaran Cruise", c: "Beaches", d: "Colombo Coast", l: "Negombo, Sri Lanka", p: 60, dur: "2.5 Hours", r: 4.83, img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80", desc: "Sip king coconut cocktails while sailing along the coastline at sunset." },
  { n: "Ubud Yoga & Sound Healing", c: "Wellness", d: "Bali", l: "Ubud, Bali, Indonesia", p: 35, dur: "2 Hours", r: 4.92, img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80", desc: "Restorative yoga and Tibetan singing bowls in open-air bamboo shala." }
];

const data = base.map((item, i) => ({
  id: `act-${i + 1}`,
  name: item.n,
  slug: item.n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  destinationId: `dest-${(i % 16) + 1}`,
  destinationName: item.d,
  category: item.c,
  image: item.img,
  location: item.l,
  duration: item.dur,
  rating: item.r,
  reviewCount: 90 + (i * 14),
  price: item.p,
  currency: "$",
  description: item.desc,
  highlights: ["Verified professional guide", "Full safety equipment included", "Small group guaranteed"]
}));

fs.writeFileSync(path.resolve(__dirname, "../src/data/activities.ts"), `import { Activity } from "../types";\n\nexport const activitiesData: Activity[] = ${JSON.stringify(data, null, 2)};\n`, "utf8");
console.log(`Generated ${data.length} activities!`);
