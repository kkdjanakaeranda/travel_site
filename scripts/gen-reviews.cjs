const fs = require("fs");
const path = require("path");

const reviewers = [
  { name: "Sophia Montgomery", c: "United Kingdom", tour: "7-Day Sri Lanka Grand Adventure", t: "The 7-Day Sri Lanka Grand Adventure was without doubt the finest travel experience of our lives! Watching our leopard tracker spot a mother and cub in Yala was heart-stopping. Everything was flawlessly organized from airport to airport." },
  { name: "Lukas & Hannah Weber", c: "Germany", tour: "Ella Mountain Escape & Tea Trails", t: "The scenic blue train through Ceylon tea hills exceeded all expectations. Our guide Roshan was knowledgeable, kind, and always knew the best quiet viewpoints away from the crowds." },
  { name: "Claire Dupont", c: "France", tour: "Ancient Ceylon Heritage & UNESCO Citadel", t: "Climbing Sigiriya rock at sunrise and staying at Heritance Kandalama was pure architectural poetry. The booking process was seamless and customer support was exceptional." },
  { name: "David Miller", c: "Australia", tour: "Southern Sri Lanka Coast, Surf & Whales", t: "Swimming with blacktip reef sharks in Trincomalee and then catching sunset cocktails on Galle Fort ramparts. WanderLuxe crafted an itinerary that struck the ideal balance between adventure and luxury." },
  { name: "Emily Zhao", c: "Singapore", tour: "Amalfi Coast Dream & Capri Private Yacht", t: "The private yacht day around Capri was magical. WanderLuxe took care of every single detail. We will definitely be booking our next Japan trip with them!" },
  { name: "Oliver Smith", c: "Canada", tour: "Wild Yala & Bundala Safari Expedition", t: "Four game drives in Yala yielded three separate leopard sightings and a herd of elephants at sunset! The luxury tented camp was extraordinary." },
  { name: "Mia Lindqvist", c: "Sweden", tour: "Southern Sri Lanka Coast, Surf & Whales", t: "Loved every minute of our surf lessons in Weligama and seeing massive blue whales out at sea. Authentic, ethical, and beautifully run." },
  { name: "Liam O'Connor", c: "Ireland", tour: "7-Day Sri Lanka Grand Adventure", t: "The hospitality in Sri Lanka blew us away. From fresh coconut welcome drinks to mountain tea estates, this is the gold standard for guided travel." },
  { name: "Isabella Rossi", c: "Italy", tour: "Kyoto Autumn Leaves & Spiritual Temples", t: "Walking the torii gates of Fushimi Inari in the quiet mist of early dawn was transcendent. The traditional Ryokan onsen was pure bliss." },
  { name: "Noah Jensen", c: "Denmark", tour: "Bali Holistic Wellness & Sacred Volcano", t: "The sunrise hike up Mount Batur followed by volcanic hot springs cured all my city stress. Delicious organic food and wonderful instructors." },
  { name: "Ava Van Der Berg", c: "Netherlands", tour: "New Zealand Southern Alps & Milford Sound", t: "Milford Sound by air and water took our breath away. Flawless logistics, incredible boutique lodges, and very warm local guides." },
  { name: "Ethan Brown", c: "United States", tour: "Maldives Overwater Luxury & Coral Safari", t: "Snorkeling with manta rays in Hanifaru Bay was a bucket-list dream fulfilled. The overwater villa with private pool was paradise on earth." },
  { name: "Charlotte Taylor", c: "Australia", tour: "Ha Long Bay Luxury Cruise & Sapa Terraces", t: "Sailing through the limestone karsts of Lan Ha Bay and trekking the rice terraces in Sapa was mesmerizing. Wonderful crew and delicious food." },
  { name: "Lucas Silva", c: "Brazil", tour: "Arugam Bay Surf Camp & Kumana Safari", t: "Incredible right-hand point breaks and virtually empty waves at secret spots. The safari in Kumana was an awesome bonus with wild elephants." },
  { name: "Amara Fernando", c: "Sri Lanka", tour: "Ceylon Colonial Splendor & Nuwara Eliya", t: "Even as a local, experiencing the historic high tea at The Grand Hotel and trekking Horton Plains with WanderLuxe felt completely world-class." },
  { name: "Felix Wagner", c: "Switzerland", tour: "10-Day Complete Sri Lanka Grand Loop", t: "The definitive Sri Lanka itinerary. Perfectly paced, wonderful hotels, air-conditioned luxury coach, and our guide treated us like family." },
  { name: "Harper Davis", c: "New Zealand", tour: "Tokyo to Kyoto Shinkansen Explorer", t: "The contrast between futuristic Tokyo and tranquil Kyoto was brilliant. Shinkansen transfers were smooth and the tour guide app was super handy." },
  { name: "Oscar Morales", c: "Spain", tour: "Phang Nga Bay & Phi Phi Island Hopper", t: "Sea canoeing inside limestone sea caves in Phang Nga was unforgettable. Pristine turquoise water and great small-group dynamics." },
  { name: "Zoe Chen", c: "Hong Kong", tour: "Trincomalee Deep Blue Snorkel & Marine Safari", t: "Pigeon Island coral reefs are full of marine life! Seeing sea turtles glide right past my mask was exhilarating." },
  { name: "Mateo Bianchi", c: "Italy", tour: "Amalfi Coastal Walking & Lemon Trails", t: "Hiking the high trails among lemon groves looking down upon the Amalfi sea was breathtaking. Outstanding local lunches and limoncello." }
];

const reviews = reviewers.map((r, i) => ({
  id: `rev-${i + 1}`,
  author: {
    name: r.name,
    country: r.c,
    avatar: `https://images.unsplash.com/photo-${1534528741775 + i * 2000}?auto=format&fit=crop&w=150&q=80`
  },
  rating: 5,
  date: `2026-08-${10 + (i % 20)}`,
  comment: r.t,
  tourTitle: r.tour
}));

fs.writeFileSync(path.resolve(__dirname, "../src/data/reviews.ts"), `import { Review } from "../types";\n\nexport const reviewsData: Review[] = ${JSON.stringify(reviews, null, 2)};\n`, "utf8");
console.log(`Generated ${reviews.length} reviews!`);
