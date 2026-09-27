const fs = require("fs");
const path = require("path");

const blogArticles = [
  { t: "The Definitive Guide to Riding Sri Lanka’s Iconic Blue Train", cat: "Travel Guides", read: "7 min read", auth: "Ananya Senanayake", role: "Senior Travel Editor", img: "https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=800&q=80", exc: "Booking tickets, route highlights, photography tips, and what side of the train to sit on from Kandy to Ella." },
  { t: "Climbing Sigiriya: Sunrise vs Sunset and Why You Must Do Pidurangala", cat: "Destinations", read: "5 min read", auth: "Marcus Vance", role: "Adventure Specialist", img: "https://images.unsplash.com/photo-1588598198321-9735fd52455b?auto=format&fit=crop&w=800&q=80", exc: "Should you climb Sigiriya at dawn or dusk? Here is our insider comparison to capture the iconic photo." },
  { t: "10 Reasons Why Sri Lanka Is the World's Best Wildlife Destination", cat: "Adventure", read: "8 min read", auth: "Dr. Rohan Perera", role: "Resident Naturalist", img: "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=800&q=80", exc: "From Asian elephant gatherings in Minneriya to leopards in Yala and blue whales off Mirissa." },
  { t: "A Foodie’s Pilgrimage Through Sri Lankan Curry and Street Food", cat: "Food", read: "6 min read", auth: "Devika Jayawardene", role: "Culinary Writer", img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80", exc: "Black pork curry, egg hoppers, hot butter cuttlefish, and kottu roti: the rich spice profiles of Ceylon." },
  { t: "Walking the Living UNESCO Bastions of Galle Dutch Fort", cat: "Culture", read: "5 min read", auth: "Ananya Senanayake", role: "Senior Travel Editor", img: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80", exc: "Pastel colonial mansions, artisan jewelry boutiques, gelato bars, and sunset ramparts." },
  { t: "Kyoto in Autumn: Where to Catch the Most Spectacular Momiji Leaves", cat: "Destinations", read: "7 min read", auth: "Kenji Sato", role: "Japan Destination Lead", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80", exc: "Escape tourist crowds with our curated list of secluded Zen temples and night gardens." },
  { t: "First Timer's Essential Packing Checklist for Tropical Sri Lanka", cat: "Travel Tips", read: "4 min read", auth: "Devika Jayawardene", role: "Travel Writer", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80", exc: "From lightweight temple clothing to reef-safe sunscreen and rain gear." },
  { t: "Responsible Whale Watching: How to Choose Ethical Operators", cat: "Travel Guides", read: "6 min read", auth: "Dr. Rohan Perera", role: "Resident Naturalist", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80", exc: "How to ensure your boat excursion protects marine mammals." },
  { t: "Horton Plains and World’s End: A Dawn Trek Above the Clouds", cat: "Adventure", read: "5 min read", auth: "Marcus Vance", role: "Adventure Specialist", img: "https://images.unsplash.com/photo-1566296517009-d183b7e8770d?auto=format&fit=crop&w=800&q=80", exc: "Experience the sheer 1,000-meter precipice before the morning cloud roll in." },
  { t: "Arugam Bay Surf Season Guide: Best Points for Beginners and Pros", cat: "Adventure", read: "7 min read", auth: "Marcus Vance", role: "Adventure Specialist", img: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=800&q=80", exc: "Everything you need to know about swell consistency, point breaks, and board rentals." },
  { t: "Bali Beyond the Crowds: Hidden Waterfalls and Sacred Temples", cat: "Destinations", read: "6 min read", auth: "Elena Rostova", role: "Island Specialist", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80", exc: "Discover pristine northern cascades and mystical water temples." },
  { t: "Navigating Amalfi Coast Ferries, Scooters, and Scenic Trails", cat: "Travel Tips", read: "5 min read", auth: "Marco Rossi", role: "Italy Guide", img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80", exc: "Insider transit advice to avoid cliffside traffic jams." },
  { t: "Overwater Villas vs Beach Bungalows in the Maldives", cat: "Travel Guides", read: "6 min read", auth: "Elena Rostova", role: "Island Specialist", img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80", exc: "Direct lagoon access vs lush private garden beaches: which should you book?" },
  { t: "Mastering Travel Photography: Light, Framing, and Ethics", cat: "Photography", read: "8 min read", auth: "Marcus Vance", role: "Adventure Specialist", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80", exc: "Essential camera settings, golden hour strategies, and respectful candid portraits." },
  { t: "The Secret History of Ceylon Tea: From Blight to Global Empire", cat: "Culture", read: "6 min read", auth: "Ananya Senanayake", role: "Senior Travel Editor", img: "https://images.unsplash.com/photo-1566296517009-d183b7e8770d?auto=format&fit=crop&w=800&q=80", exc: "How a devastated 19th-century coffee colony gave birth to world-renowned tea." },
  { t: "Queenstown Fiords, Mountain Passes, and Winery Trails", cat: "Destinations", read: "5 min read", auth: "Chloe Martin", role: "New Zealand Lead", img: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=800&q=80", exc: "Top itineraries for exploring Milford Sound and Central Otago pinot noirs." }
];

const data = blogArticles.map((b, i) => ({
  id: `blog-${i + 1}`,
  title: b.t,
  slug: b.t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  excerpt: b.exc,
  content: `## ${b.t}\n\nTravel with curiosity, cultural humility, and thoughtful preparation. This guide provides detailed first-hand insights designed to enrich your journey.\n\n### Essential Insights\n- Research seasonal conditions and local customs before booking.\n- Support locally owned eco-lodges, guides, and artisanal eateries.\n- Tread lightly to preserve historic sites and delicate natural habitats for future generations.\n\n### Practical Recommendations\n1. Early mornings provide softer lighting for photography and fewer crowds.\n2. Always carry reusable water bottles and minimize single-use plastics.\n3. Keep emergency contacts and digital copies of travel documents accessible.`,
  category: b.cat,
  image: b.img,
  author: {
    name: b.auth,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    role: b.role
  },
  date: `2026-09-${10 + (i % 18)}`,
  readTime: b.read,
  tags: ["Travel Tips", "WanderLuxe", b.cat, "Culture"],
  tableOfContents: [
    { id: "essential-insights", title: "Essential Insights" },
    { id: "practical-recommendations", title: "Practical Recommendations" }
  ]
}));

fs.writeFileSync(path.resolve(__dirname, "../src/data/blogs.ts"), `import { Blog } from "../types";\n\nexport const blogsData: Blog[] = ${JSON.stringify(data, null, 2)};\n`, "utf8");
console.log(`Generated ${data.length} blogs!`);
