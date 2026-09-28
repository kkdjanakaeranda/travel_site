import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

// Import data from the frontend mock dataset
import { destinationsData } from "../../src/data/destinations";
import { toursData } from "../../src/data/tours";
import { activitiesData } from "../../src/data/activities";
import { hotelsData } from "../../src/data/hotels";
import { blogsData } from "../../src/data/blogs";
import { reviewsData } from "../../src/data/reviews";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting PostgreSQL database seeding for WanderLuxe...");

  // 1. Clean existing records
  console.log("🧹 Cleaning old records...");
  await prisma.tripPlan.deleteMany();
  await prisma.wishlistItem.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.review.deleteMany();
  await prisma.tour.deleteMany();
  await prisma.hotel.deleteMany();
  await prisma.activity.deleteMany();
  await prisma.destination.deleteMany();
  await prisma.blog.deleteMany();
  await prisma.user.deleteMany();

  // 2. Seed Users
  console.log("👤 Seeding demo users...");
  const hashedPassword = await bcrypt.hash("travel2026", 10);
  const adminPassword = await bcrypt.hash("admin2026", 10);

  const demoUser = await prisma.user.create({
    data: {
      name: "Alex Morgan",
      email: "alex@wanderluxe.travel",
      password: hashedPassword,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
      phone: "+1 (555) 234-5678",
      country: "United States",
      bio: "Global nomad, adventure seeker, and travel photographer. Passionate about heritage railways and wildlife conservation.",
      role: "user",
    },
  });

  const adminUser = await prisma.user.create({
    data: {
      name: "Platform Admin",
      email: "admin@wanderluxe.travel",
      password: adminPassword,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
      phone: "+1 (555) 987-6543",
      country: "United States",
      bio: "Head Administrator for WanderLuxe Travel Platform.",
      role: "admin",
    },
  });

  // 3. Seed Destinations
  console.log(`📍 Seeding ${destinationsData.length} destinations...`);
  for (const dest of destinationsData) {
    await prisma.destination.create({
      data: {
        id: dest.id,
        name: dest.name,
        slug: dest.slug,
        country: dest.country,
        region: dest.region,
        image: dest.image,
        gallery: dest.gallery || [],
        description: dest.description,
        shortDescription: dest.shortDescription,
        rating: dest.rating,
        reviewCount: dest.reviewCount,
        tourCount: dest.tourCount || 0,
        startingPrice: dest.startingPrice,
        travelType: dest.travelType || [],
        bestTimeToVisit: dest.bestTimeToVisit,
        topAttractions: dest.topAttractions || [],
        thingsToDo: dest.thingsToDo || [],
        travelTips: dest.travelTips || [],
        faqs: dest.faqs || [],
        featured: dest.featured || false,
      },
    });
  }

  // 4. Seed Tours
  console.log(`🗺️ Seeding ${toursData.length} tours...`);
  for (const tour of toursData) {
    await prisma.tour.create({
      data: {
        id: tour.id,
        title: tour.title,
        slug: tour.slug,
        destinationId: tour.destinationId,
        destinationName: tour.destinationName,
        country: tour.country,
        location: tour.location,
        images: tour.images || [],
        description: tour.description,
        shortDescription: tour.shortDescription,
        duration: tour.duration,
        durationDays: tour.durationDays,
        price: tour.price,
        currency: tour.currency || "USD",
        rating: tour.rating,
        reviewCount: tour.reviewCount,
        maxGroupSize: tour.maxGroupSize,
        difficulty: tour.difficulty,
        category: tour.category,
        languages: tour.languages || [],
        transportation: tour.transportation,
        highlights: tour.highlights || [],
        included: tour.included || [],
        excluded: tour.excluded || [],
        itinerary: tour.itinerary || [],
        availableDates: tour.availableDates || [],
        addOns: tour.addOns || [],
        featured: tour.featured || false,
        specialOffer: tour.specialOffer ? (tour.specialOffer as any) : undefined,
      },
    });
  }

  // 5. Seed Activities
  console.log(`🏄 Seeding ${activitiesData.length} activities...`);
  for (const act of activitiesData) {
    await prisma.activity.create({
      data: {
        id: act.id,
        name: act.name,
        slug: act.slug,
        destinationId: act.destinationId,
        destinationName: act.destinationName,
        category: act.category,
        image: act.image,
        location: act.location,
        duration: act.duration,
        rating: act.rating,
        reviewCount: act.reviewCount,
        price: act.price,
        currency: act.currency || "USD",
        description: act.description,
        highlights: act.highlights || [],
      },
    });
  }

  // 6. Seed Hotels
  console.log(`🏨 Seeding ${hotelsData.length} hotels...`);
  for (const hotel of hotelsData) {
    await prisma.hotel.create({
      data: {
        id: hotel.id,
        name: hotel.name,
        slug: hotel.slug,
        destinationId: hotel.destinationId,
        destinationName: hotel.destinationName,
        image: hotel.image,
        gallery: hotel.gallery || [],
        location: hotel.location,
        rating: hotel.rating,
        reviewCount: hotel.reviewCount,
        type: hotel.type,
        facilities: hotel.facilities || [],
        pricePerNight: hotel.pricePerNight,
        currency: hotel.currency || "USD",
        description: hotel.description,
      },
    });
  }

  // 7. Seed Blogs
  console.log(`📰 Seeding ${blogsData.length} blog articles...`);
  for (const blog of blogsData) {
    await prisma.blog.create({
      data: {
        id: blog.id,
        title: blog.title,
        slug: blog.slug,
        excerpt: blog.excerpt,
        content: blog.content,
        category: blog.category,
        image: blog.image,
        authorName: blog.author.name,
        authorAvatar: blog.author.avatar,
        authorRole: blog.author.role,
        date: blog.date,
        readTime: blog.readTime,
        tags: blog.tags || [],
        tableOfContents: blog.tableOfContents ? (blog.tableOfContents as any) : undefined,
      },
    });
  }

  // 8. Seed Reviews
  console.log(`⭐ Seeding ${reviewsData.length} verified reviews...`);
  for (const rev of reviewsData) {
    await prisma.review.create({
      data: {
        id: rev.id,
        authorName: rev.author.name,
        authorCountry: rev.author.country,
        authorAvatar: rev.author.avatar,
        rating: rev.rating,
        date: rev.date,
        comment: rev.comment,
        tourTitle: rev.tourTitle,
        tourId: rev.tourId || undefined,
      },
    });
  }

  // 9. Seed Initial Demo Booking
  console.log("🎫 Seeding demo bookings...");
  await prisma.booking.create({
    data: {
      bookingNumber: "WL-849201",
      userId: demoUser.id,
      tourId: "tour-1",
      tourTitle: "7-Day Sri Lanka Grand Adventure",
      tourImage: "https://images.unsplash.com/photo-1588598198321-9735fd52455b?auto=format&fit=crop&w=1200&q=80",
      location: "Colombo → Sigiriya → Kandy → Ella → Yala → Galle",
      duration: "7 Days / 6 Nights",
      travelDate: "2026-11-15",
      bookingDate: "2026-09-20",
      adults: 2,
      children: 0,
      status: "Confirmed",
      basePrice: 1798,
      addOns: [
        {
          id: "addon-1",
          name: "Sunrise Hot Air Ballooning in Sigiriya",
          price: 220,
          description: "Float gracefully over the ancient Lion Rock citadel",
        },
      ],
      totalAmount: 2018,
      currency: "USD",
      travellerDetails: {
        firstName: "Alex",
        lastName: "Morgan",
        email: "alex@wanderluxe.travel",
        phone: "+1 (555) 234-5678",
        country: "United States",
        specialRequests: "Vegetarian meals during the Ella hill country rail segment.",
      },
    },
  });

  // 10. Seed Demo Wishlist
  await prisma.wishlistItem.create({
    data: {
      userId: demoUser.id,
      tourId: "tour-3",
    },
  });

  // 11. Seed Demo Trip Plan
  console.log("📋 Seeding demo trip plan...");
  await prisma.tripPlan.create({
    data: {
      userId: demoUser.id,
      title: "Ceylon Highlands & Safari Expedition",
      destination: "Sri Lanka",
      startDate: "2026-12-01",
      endDate: "2026-12-08",
      days: [
        {
          dayNumber: 1,
          title: "Arrival & Negombo Lagoon Unwind",
          items: [
            {
              id: "item-1",
              type: "destination",
              title: "Colombo International Airport Arrival",
              location: "Katunayake, Sri Lanka",
              time: "10:00 AM",
              notes: "Meet private chauffeur guide Roshan.",
            },
          ],
        },
        {
          dayNumber: 2,
          title: "Ascending the 5th Century Lion Rock",
          items: [
            {
              id: "item-2",
              type: "tour",
              title: "Sigiriya Lion Rock Fortress Climb",
              location: "Sigiriya Citadel",
              time: "07:00 AM",
              cost: 36,
              notes: "Start early before midday sun.",
            },
          ],
        },
      ],
    },
  });

  console.log("✅ PostgreSQL seeding finished successfully!");
  console.log(`Demo User: alex@wanderluxe.travel (password: travel2026)`);
  console.log(`Admin User: admin@wanderluxe.travel (password: admin2026)`);
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
