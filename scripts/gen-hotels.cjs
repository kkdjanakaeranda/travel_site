const fs = require("fs");
const path = require("path");

const baseHotels = [
  { n: "Heritance Kandalama", dest: "Sigiriya", loc: "Dambulla / Sigiriya, Sri Lanka", t: "Eco Lodge", p: 240, r: 4.92, img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80", desc: "Architectural masterpiece by Geoffrey Bawa built into rocky cliff facing Sigiriya Rock." },
  { n: "98 Acres Resort & Spa", dest: "Ella", loc: "Ella Pass, Sri Lanka", t: "Luxury Resort", p: 310, r: 4.96, img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80", desc: "Boutique chalets perched on a working tea estate facing Little Adam’s Peak." },
  { n: "Amangalla Galle Fort", dest: "Galle", loc: "Church Street, Galle Fort, Sri Lanka", t: "Heritage Manor", p: 550, r: 4.97, img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80", desc: "300-year-old Dutch colonial residence featuring four-poster antique beds and hydrotherapy baths." },
  { n: "Wild Coast Tented Lodge", dest: "Yala", loc: "Yala Border, Sri Lanka", t: "Luxury Resort", p: 720, r: 4.98, img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80", desc: "Arched cocoon tents where jungle meets rugged beach with naturalist game drives." },
  { n: "The Grand Hotel Nuwara Eliya", dest: "Nuwara Eliya", loc: "Nuwara Eliya, Sri Lanka", t: "Heritage Manor", p: 210, r: 4.86, img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80", desc: "Former colonial governor residence celebrated for rose gardens, fireplaces, and high tea." },
  { n: "Cape Weligama Luxury Resort", dest: "Mirissa", loc: "Weligama Headland, Sri Lanka", t: "Luxury Resort", p: 480, r: 4.94, img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80", desc: "Cliffside stone villas 40m above the Indian Ocean with crescent infinity pool." },
  { n: "Uga Jungle Beach", dest: "Trincomalee", loc: "Nilaveli, Sri Lanka", t: "Eco Lodge", p: 260, r: 4.88, img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80", desc: "Cabins nestled inside coastal forest on a 4km stretch of golden sand." },
  { n: "Hideaway Resort Arugam Bay", dest: "Arugam Bay", loc: "Arugam Bay, Sri Lanka", t: "Boutique Hotel", p: 165, r: 4.89, img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80", desc: "Tranquil oasis in lush tropical gardens minutes from world-class surf breaks." },
  { n: "Gion Hatanaka Ryokan", dest: "Kyoto", loc: "Gion, Kyoto, Japan", t: "Boutique Hotel", p: 520, r: 4.96, img: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80", desc: "Authentic Kyoto ryokan offering tatami rooms, cedar baths, and Kaiseki gastronomy." },
  { n: "Alila Villas Uluwatu", dest: "Bali", loc: "Uluwatu, Bali, Indonesia", t: "Villa", p: 850, r: 4.98, img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80", desc: "Contemporary architectural marvel on limestone cliffs 100 meters above the sea." },
  { n: "Le Sirenuse Positano", dest: "Amalfi Coast", loc: "Positano, Italy", t: "Luxury Resort", p: 1200, r: 4.99, img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80", desc: "Aristocratic crimson palace filled with museum antiques overlooking Positano Bay." },
  { n: "Anantara Kihavah Maldives", dest: "Maldives", loc: "Baa Atoll, Maldives", t: "Villa", p: 1650, r: 5.0, img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80", desc: "Overwater pool villas with underwater dining and overwater stargazing observatory." },
  { n: "The Rees Hotel Queenstown", dest: "Queenstown", loc: "Lake Wakatipu, New Zealand", t: "Luxury Resort", p: 380, r: 4.91, img: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=800&q=80", desc: "Lakefront luxury with private wharf, alpine views, and curated wine cellar." },
  { n: "The Fort Printers", dest: "Galle", loc: "Pedlar Street, Galle Fort, Sri Lanka", t: "Heritage Manor", p: 230, r: 4.88, img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80", desc: "18th-century Dutch mansion restored into an elegant boutique retreat." },
  { n: "Aliya Resort & Spa", dest: "Sigiriya", loc: "Audangawa, Sigiriya, Sri Lanka", t: "Eco Lodge", p: 190, r: 4.85, img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80", desc: "Infinity pool facing both Sigiriya and Pidurangala rocks in tranquil scrubland." },
  { n: "Topas Ecolodge Sapa", dest: "Ha Long Bay & Sapa", loc: "Muong Hoa Valley, Vietnam", t: "Eco Lodge", p: 280, r: 4.93, img: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80", desc: "National Geographic Unique Lodge atop twin conical hills overlooking rice terraces." }
];

const data = baseHotels.map((h, idx) => ({
  id: `hotel-${idx + 1}`,
  name: h.n,
  slug: h.n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  destinationId: `dest-${(idx % 16) + 1}`,
  destinationName: h.dest,
  image: h.img,
  gallery: [h.img, "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80"],
  location: h.loc,
  rating: h.r,
  reviewCount: 110 + idx * 12,
  type: h.t,
  facilities: ["Swimming Pool", "Spa & Wellness", "Gourmet Restaurant", "Free High-Speed Wi-Fi", "Concierge Service", "Airport Shuttle"],
  pricePerNight: h.p,
  currency: "$",
  description: h.desc
}));

fs.writeFileSync(path.resolve(__dirname, "../src/data/hotels.ts"), `import { Hotel } from "../types";\n\nexport const hotelsData: Hotel[] = ${JSON.stringify(data, null, 2)};\n`, "utf8");
console.log(`Generated ${data.length} hotels!`);
