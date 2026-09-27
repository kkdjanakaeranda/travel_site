export interface Destination {
  id: string;
  name: string;
  slug: string;
  country: string;
  region: string;
  image: string;
  gallery: string[];
  description: string;
  shortDescription: string;
  rating: number;
  reviewCount: number;
  tourCount: number;
  startingPrice: number;
  travelType: string[]; // e.g. "Culture", "Nature", "Adventure", "Beaches"
  bestTimeToVisit: string;
  topAttractions: string[];
  thingsToDo: string[];
  travelTips: string[];
  faqs: { question: string; answer: string }[];
  featured?: boolean;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  accommodation?: string;
  meals?: string;
  activities?: string[];
}

export interface TourAddOn {
  id: string;
  name: string;
  price: number;
  description: string;
}

export type TourDifficulty = 'Easy' | 'Moderate' | 'Challenging' | 'Strenuous';
export type TourCategory = 'Adventure' | 'Cultural' | 'Wildlife' | 'Beach' | 'Wellness' | 'Photography';

export interface Tour {
  id: string;
  title: string;
  slug: string;
  destinationId: string;
  destinationName: string;
  country: string;
  location: string;
  images: string[];
  description: string;
  shortDescription: string;
  duration: string; // e.g. "7 Days / 6 Nights"
  durationDays: number;
  price: number;
  currency: string;
  rating: number;
  reviewCount: number;
  maxGroupSize: number;
  difficulty: TourDifficulty;
  category: TourCategory;
  languages: string[];
  transportation: string;
  highlights: string[];
  included: string[];
  excluded: string[];
  itinerary: ItineraryDay[];
  availableDates: string[];
  addOns: TourAddOn[];
  featured?: boolean;
  specialOffer?: {
    discountPercent: number;
    originalPrice: number;
    badgeText: string;
  };
}

export type ActivityCategory = 
  | 'Adventure' 
  | 'Wildlife' 
  | 'Hiking' 
  | 'Beaches' 
  | 'Culture' 
  | 'Food' 
  | 'Photography' 
  | 'Water Sports' 
  | 'Wellness' 
  | 'Nightlife';

export interface Activity {
  id: string;
  name: string;
  slug: string;
  destinationId: string;
  destinationName: string;
  category: ActivityCategory;
  image: string;
  location: string;
  duration: string;
  rating: number;
  reviewCount: number;
  price: number;
  currency: string;
  description: string;
  highlights: string[];
}

export interface Hotel {
  id: string;
  name: string;
  slug: string;
  destinationId: string;
  destinationName: string;
  image: string;
  gallery: string[];
  location: string;
  rating: number;
  reviewCount: number;
  type: 'Luxury Resort' | 'Boutique Hotel' | 'Eco Lodge' | 'Villa' | 'Heritage Manor';
  facilities: string[];
  pricePerNight: number;
  currency: string;
  description: string;
}

export type BlogCategory = 
  | 'Travel Guides' 
  | 'Destinations' 
  | 'Adventure' 
  | 'Food' 
  | 'Culture' 
  | 'Travel Tips' 
  | 'Photography';

export interface BlogAuthor {
  name: string;
  avatar: string;
  role: string;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: BlogCategory;
  image: string;
  author: BlogAuthor;
  date: string;
  readTime: string;
  tags: string[];
  tableOfContents?: { id: string; title: string }[];
}

export interface Review {
  id: string;
  author: {
    name: string;
    country: string;
    avatar: string;
  };
  rating: number;
  date: string;
  comment: string;
  tourTitle?: string;
  tourId?: string;
}

export type BookingStatus = 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';

export interface TravellerDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  specialRequests?: string;
}

export interface Booking {
  id: string;
  bookingNumber: string;
  userId: string;
  tourId: string;
  tourTitle: string;
  tourImage: string;
  location: string;
  duration: string;
  travelDate: string;
  bookingDate: string;
  travellers: {
    adults: number;
    children: number;
  };
  status: BookingStatus;
  basePrice: number;
  addOns: TourAddOn[];
  totalAmount: number;
  currency: string;
  travellerDetails: TravellerDetails;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  country?: string;
  bio?: string;
  role: 'user' | 'admin';
  joinedDate: string;
}

export interface TripPlannerItem {
  id: string;
  type: 'destination' | 'tour' | 'activity' | 'hotel' | 'custom';
  title: string;
  location: string;
  time?: string;
  cost?: number;
  notes?: string;
}

export interface TripPlannerDay {
  dayNumber: number;
  title: string;
  items: TripPlannerItem[];
}

export interface TripPlan {
  id: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  days: TripPlannerDay[];
}
