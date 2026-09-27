# MASTER PROMPT — PROFESSIONAL TRAVEL WEBSITE

You are a senior full-stack frontend engineer, UI/UX designer, and software architect.

Build a **production-quality modern travel and tourism website** using **React**.

The website should look like a real commercial travel company website, not a student/demo project.

---

# 1. PROJECT OBJECTIVE

Create a modern travel platform where users can:

* Discover destinations
* Browse tours and travel packages
* Search and filter tours
* View detailed tour information
* View destinations
* Check available activities
* View hotels/accommodation
* Build a travel itinerary
* Make a booking/enquiry
* Contact the travel company
* Read travel blogs/guides
* View reviews/testimonials
* Create an account
* Manage their bookings
* Save/favourite tours
* View their profile

The design must communicate:

* Travel
* Adventure
* Trust
* Nature
* Premium service
* Simplicity
* Professionalism

The website must be fully responsive and work well on:

* Desktop
* Laptop
* Tablet
* Mobile

---

# 2. TECHNOLOGY STACK

Use the following technology stack.

## Frontend

* React
* Vite
* JavaScript or TypeScript
* React Router
* Tailwind CSS
* Framer Motion
* Lucide React icons

Prefer TypeScript if possible.

## State Management

Use:

* React Context for lightweight global state

or

* Zustand if state becomes complex.

Use state management for:

* Authentication state
* Favourite tours
* Booking cart
* Travel itinerary
* User preferences

## Forms

Use:

* React Hook Form
* Zod validation

## Data

Initially use mock JSON/local data.

Structure the application so that the mock API can later be replaced with:

* REST API
* Supabase
* Firebase
* Node.js/Express
* FastAPI

Do NOT tightly couple UI components to mock data.

---

# 3. DESIGN DIRECTION

Create a premium modern travel design.

Visual style:

* Clean
* Elegant
* Spacious
* Image-focused
* Modern
* Professional
* Friendly
* Nature-inspired

Use:

* Large destination photography
* Rounded cards
* Soft shadows
* Subtle gradients
* Large typography
* Strong visual hierarchy
* Smooth animations
* Floating UI elements
* Beautiful whitespace

Avoid:

* Overly complicated layouts
* Excessive gradients
* Excessive animations
* Cheap-looking templates
* Too many colors
* Tiny text
* Cluttered sections

The UI should feel similar in quality to a professional travel startup.

---

# 4. COLOR SYSTEM

Create a consistent design system.

Primary color:

* Deep green / emerald

Secondary colors:

* Ocean blue
* Warm sand
* White
* Dark charcoal

Example palette:

Primary:
#0F766E

Secondary:
#0284C7

Accent:
#F59E0B

Background:
#F8FAFC

Dark:
#0F172A

Text:
#334155

Do not hardcode colors repeatedly.

Create reusable theme variables.

---

# 5. TYPOGRAPHY

Use a modern font such as:

* Inter
* Poppins
* Manrope

Use:

* Large bold headings
* Medium-weight section titles
* Comfortable body text
* Strong CTA typography

Create consistent typography styles.

---

# 6. WEBSITE STRUCTURE

Create the following pages.

## Public Pages

### Home

Route:

/

Sections:

1. Header / Navbar
2. Hero section
3. Search travel section
4. Popular destinations
5. Featured tours
6. Why choose us
7. Travel experiences
8. Popular activities
9. Special offers
10. Testimonials
11. Travel inspiration/blog
12. Newsletter
13. Footer

---

# 7. HEADER

Create a sticky responsive navigation bar.

Desktop navigation:

* Home
* Destinations
* Tours
* Activities
* Hotels
* Blog
* About
* Contact

Right side:

* Search
* Wishlist
* Login
* "Plan Your Trip" CTA

On mobile:

* Hamburger menu
* Slide-out navigation

Header should change appearance when scrolling.

For example:

Initial:

Transparent over hero

After scrolling:

White background
+
Shadow
+
Dark text

Add smooth transition.

---

# 8. HERO SECTION

Create a large full-screen hero.

Use a high-quality travel image.

Hero content:

Small label:

"EXPLORE THE WORLD"

Main heading:

"Discover Your Next Great Adventure"

Supporting text:

"Explore breathtaking destinations, unforgettable experiences and carefully designed journeys."

CTA buttons:

"Explore Tours"

"Plan My Trip"

Add a large search box.

Search fields:

Destination
Travel Date
Travellers
Tour Type

Button:

"Search"

Add subtle image overlay.

Add animated floating elements such as:

"500+ Destinations"

"10K+ Happy Travelers"

"4.9/5 Rating"

Keep animations subtle and professional.

---

# 9. DESTINATIONS PAGE

Route:

/destinations

Display destinations as beautiful cards.

Each destination card:

* Image
* Country
* Destination name
* Short description
* Number of tours
* Starting price
* View destination button

Example destinations:

Sri Lanka
Japan
Thailand
Indonesia
Italy
France
Australia
New Zealand
Maldives
Vietnam

Include:

Search destinations

Filter by:

* Country
* Region
* Travel type
* Price

Add pagination or "Load More".

---

# 10. DESTINATION DETAIL PAGE

Route:

/destinations/:slug

Structure:

Hero image

Destination title

Country

Short introduction

Overview

Best time to visit

Top attractions

Things to do

Popular tours

Recommended hotels

Travel tips

Map section

Gallery

FAQs

Related destinations

CTA:

"Plan a Trip"

---

# 11. TOURS PAGE

Route:

/tours

Create a powerful tour discovery interface.

Top:

Title:

"Find Your Perfect Journey"

Search bar.

Filters:

* Destination
* Price range
* Duration
* Tour type
* Difficulty
* Rating
* Activities

Sorting:

* Recommended
* Price: Low to High
* Price: High to Low
* Rating
* Newest

Tour cards should contain:

* Large image
* Favourite icon
* Tour category
* Tour title
* Location
* Duration
* Rating
* Number of reviews
* Short description
* Starting price
* CTA

Example:

"Explore the Wild Heart of Sri Lanka"

"7 Days / 6 Nights"

"From $899"

---

# 12. TOUR DETAIL PAGE

Route:

/tours/:slug

This is one of the most important pages.

Create a premium travel package detail page.

Top:

Large image gallery

Tour title

Location

Rating

Reviews

Price

"Book Now" button

"Add to Wishlist"

Information:

* Duration
* Group size
* Difficulty
* Languages
* Tour type
* Transportation

Sections:

## Overview

Detailed description.

## Highlights

Use icon-based list.

Example:

* Explore ancient cities
* Wildlife safari
* Tea plantation experience
* Beach relaxation
* Local cuisine

## Itinerary

Create expandable timeline.

Example:

Day 01
Arrival & Colombo

Day 02
Cultural exploration

Day 03
Kandy

Day 04
Ella

etc.

## What's Included

* Accommodation
* Breakfast
* Transportation
* Guide

## What's Not Included

* Flights
* Personal expenses
* Travel insurance

## Pricing

Display pricing clearly.

## Availability

Calendar/date selector.

## Reviews

Display user reviews.

## FAQ

Accordion.

## Location

Map placeholder/component.

## Related Tours

Show similar tours.

---

# 13. BOOKING FLOW

Create a professional multi-step booking process.

Route:

/booking/:tourId

Steps:

1. Select date
2. Select travellers
3. Traveller information
4. Add-ons
5. Review booking
6. Payment placeholder
7. Confirmation

Booking summary should remain visible on desktop.

Mobile should use a collapsible summary.

Traveller fields:

* First name
* Last name
* Email
* Phone
* Country
* Special requests

Validation is required.

Use React Hook Form + Zod.

---

# 14. BOOKING CONFIRMATION

Route:

/booking/success

Display:

Success icon

"Your trip is booked!"

Booking number

Tour name

Date

Travellers

Total price

Customer information

Buttons:

"View My Booking"

"Download Confirmation"

"Back to Home"

---

# 15. ACTIVITIES PAGE

Route:

/activities

Categories:

* Adventure
* Wildlife
* Hiking
* Beaches
* Culture
* Food
* Photography
* Water Sports
* Wellness
* Nightlife

Activity cards:

Image
Name
Location
Duration
Rating
Price
View Activity

---

# 16. HOTELS PAGE

Route:

/hotels

Create hotel discovery interface.

Filters:

* Destination
* Price
* Rating
* Hotel type
* Facilities

Hotel cards:

Image
Hotel name
Location
Rating
Facilities
Price per night
View Hotel

---

# 17. BLOG PAGE

Route:

/blog

Create a travel magazine layout.

Categories:

* Travel Guides
* Destinations
* Adventure
* Food
* Culture
* Travel Tips
* Photography

Blog card:

Image
Category
Title
Excerpt
Author
Date
Read time

Add search and category filters.

---

# 18. BLOG DETAIL PAGE

Route:

/blog/:slug

Include:

Hero image

Title

Author

Published date

Reading time

Article content

Table of contents

Related posts

Share buttons

Newsletter CTA

---

# 19. ABOUT PAGE

Route:

/about

Sections:

Hero

Our story

Our mission

Our values

Why travelers choose us

Team members

Statistics

Testimonials

CTA

Example statistics:

10+
Years Experience

50K+
Travelers

100+
Destinations

4.9/5
Average Rating

---

# 20. CONTACT PAGE

Route:

/contact

Include:

Contact information

Email

Phone

Address

Opening hours

Contact form

Fields:

Name
Email
Phone
Subject
Message

Map placeholder.

Show success state after submission.

---

# 21. AUTHENTICATION

Create:

/login

/register

/forgot-password

Use mock authentication initially.

The architecture must allow replacing this later with:

Supabase Auth
Firebase Auth
Custom JWT authentication

Authenticated user navigation:

Profile

My Bookings

Wishlist

My Trips

Settings

Logout

---

# 22. USER DASHBOARD

Route:

/dashboard

Create a beautiful user dashboard.

Show:

Welcome message

Upcoming trip

Recent bookings

Favourite destinations

Wishlist

Travel statistics

Quick actions

Dashboard navigation:

Overview
My Bookings
Wishlist
My Trips
Profile
Settings

---

# 23. MY BOOKINGS

Route:

/dashboard/bookings

Display:

Booking ID
Tour
Date
Travellers
Status
Amount

Statuses:

Confirmed
Pending
Completed
Cancelled

Add booking detail view.

---

# 24. WISHLIST

Route:

/dashboard/wishlist

Allow users to save:

* Tours
* Destinations
* Hotels
* Activities

Provide remove functionality.

Empty state:

"You haven't saved any trips yet."

CTA:

"Explore Tours"

---

# 25. TRIP PLANNER

Create a trip planning feature.

Route:

/trip-planner

Users can:

* Select destination
* Add places
* Add tours
* Add activities
* Arrange itinerary
* Set travel dates

Display:

Day 1
Day 2
Day 3
etc.

Allow drag-and-drop if practical.

---

# 26. SEARCH

Create global search.

Search:

Tours
Destinations
Activities
Hotels
Blogs

Create search overlay/modal.

Include:

Search input

Recent searches

Popular searches

Search results grouped by category.

---

# 27. FOOTER

Footer sections:

Company

* About
* Careers
* Contact
* Our Team

Explore

* Destinations
* Tours
* Activities
* Hotels

Support

* Help Center
* FAQs
* Terms
* Privacy Policy

Social media:

Facebook
Instagram
YouTube
TikTok
X

Newsletter subscription.

Copyright.

---

# 28. COMPONENT ARCHITECTURE

Use reusable components.

Suggested structure:

src/

components/

common/
Navbar
Footer
Button
Modal
Input
Select
Badge
Rating
Breadcrumb
Pagination
LoadingSpinner
EmptyState

layout/
MainLayout
DashboardLayout

travel/
DestinationCard
TourCard
ActivityCard
HotelCard
BlogCard
ReviewCard
PriceCard
ItineraryTimeline
BookingSummary
SearchBox
FilterPanel

sections/
Hero
PopularDestinations
FeaturedTours
Testimonials
Newsletter
WhyChooseUs

pages/

Home
Destinations
DestinationDetail
Tours
TourDetail
Activities
Hotels
Blog
BlogDetail
About
Contact
Booking
BookingSuccess
Login
Register
Dashboard
Bookings
Wishlist
TripPlanner
Profile
Settings
NotFound

data/

destinations
tours
activities
hotels
blogs
reviews

hooks/

useAuth
useWishlist
useBooking
useSearch
useTripPlanner

services/

api
auth
booking
tours

utils/

formatPrice
formatDate
slugify
validation

types/

destination
tour
booking
user
hotel
activity

---

# 29. DATA MODELS

Create realistic TypeScript interfaces.

Example:

Destination:

{
id,
name,
slug,
country,
region,
image,
description,
shortDescription,
rating,
reviewCount,
tourCount,
tags
}

Tour:

{
id,
title,
slug,
destinationId,
location,
images,
description,
duration,
price,
currency,
rating,
reviewCount,
maxGroupSize,
difficulty,
category,
highlights,
included,
excluded,
itinerary,
availableDates
}

Booking:

{
id,
userId,
tourId,
bookingDate,
travelDate,
travellers,
status,
totalAmount,
currency,
travellerDetails
}

---

# 30. MOCK DATA

Create enough realistic data to make the website feel complete.

At least:

15 destinations

20 tours

15 activities

15 hotels

15 blog posts

20 reviews

Do not repeat the same descriptions.

Use realistic travel information.

---

# 31. IMAGE HANDLING

Use high-quality travel imagery.

Images should represent:

* Mountains
* Beaches
* Wildlife
* Cities
* Culture
* Food
* Adventure
* Hotels

Do not use broken image links.

Create reusable image fallback handling.

Use lazy loading.

Use appropriate alt text for accessibility.

---

# 32. RESPONSIVE DESIGN

Mobile-first design.

Test layouts at:

320px
375px
390px
430px
768px
1024px
1280px
1440px
1920px

Requirements:

* No horizontal scrolling
* Buttons remain accessible
* Navigation collapses correctly
* Cards adapt
* Tables become mobile-friendly
* Forms stack on mobile
* Images maintain aspect ratios
* Touch targets are large enough

---

# 33. ANIMATIONS

Use Framer Motion.

Animations:

* Page transitions
* Hero entrance
* Card hover
* Scroll reveal
* Button interactions
* Modal transitions
* Mobile menu
* Accordion
* Image gallery

Keep animations subtle.

Do not make the website feel slow.

Respect:

prefers-reduced-motion

---

# 34. ACCESSIBILITY

Follow accessibility best practices.

Use:

* Semantic HTML
* Proper heading hierarchy
* ARIA labels when required
* Keyboard navigation
* Visible focus states
* Accessible forms
* Alt text
* Good color contrast

All interactive elements must be keyboard accessible.

---

# 35. PERFORMANCE

Optimize for performance.

Requirements:

* Lazy load images
* Code splitting where useful
* Avoid unnecessary re-renders
* Reusable components
* Optimize large images
* Avoid huge dependencies
* Use React best practices

The homepage should load quickly.

---

# 36. SEO

Implement basic SEO.

Each page should have:

* Unique title
* Meta description
* Open Graph metadata
* Canonical URL where appropriate

Example:

Travel Sri Lanka | Explore Amazing Destinations

Create SEO-friendly URLs:

/destinations/sri-lanka

/tours/sri-lanka-cultural-adventure

/blog/best-places-to-visit-in-sri-lanka

---

# 37. ERROR HANDLING

Create:

404 page

Error states

Loading states

Empty states

Network error states

Form validation errors

Booking errors

Search no-results state

Example:

"No tours found."

"Try changing your filters or search destination."

---

# 38. UI STATES

Every major component must consider:

Loading

Success

Error

Empty

Disabled

Hover

Focus

Active

Selected

---

# 39. SECURITY

Even though this is initially a frontend application:

* Never expose secrets
* Never hardcode API keys
* Use environment variables
* Validate form input
* Sanitize user-generated content
* Do not store sensitive information in localStorage unnecessarily

Create:

.env.example

---

# 40. CONFIGURATION

Create environment variables such as:

VITE_API_BASE_URL=

VITE_SUPABASE_URL=

VITE_SUPABASE_ANON_KEY=

Do not add real secrets.

---

# 41. ROUTING

Use React Router.

Create routes:

/

/destinations

/destinations/:slug

/tours

/tours/:slug

/activities

/hotels

/blog

/blog/:slug

/about

/contact

/booking/:tourId

/booking/success

/login

/register

/forgot-password

/dashboard

/dashboard/bookings

/dashboard/wishlist

/dashboard/trip-planner

/dashboard/profile

/dashboard/settings

/404

Create protected routes for dashboard pages.

---

# 42. SEARCH AND FILTERING

Implement real frontend filtering using mock data.

Filtering should actually work.

For tours:

Destination
Price
Duration
Category
Rating
Difficulty

For hotels:

Destination
Price
Rating
Facilities

For destinations:

Country
Region
Travel type

Do not create fake filter controls that do nothing.

---

# 43. FAVORITES

Favourite functionality must work.

Users can:

Add tour to wishlist

Remove tour

View wishlist

Persist wishlist locally initially.

Design the system so it can later sync with backend.

---

# 44. BOOKING

Booking flow must actually work on the frontend.

User selects:

Tour
Date
Number of travelers

Then:

Traveller details

Optional add-ons

Price calculation

Review

Confirmation

Calculate:

Base price
× number of travellers

* add-ons

= total

Show currency consistently.

---

# 45. NOTIFICATIONS

Create toast notifications.

Examples:

"Added to wishlist"

"Removed from wishlist"

"Booking completed"

"Message sent successfully"

"Please complete required fields"

Use a reusable toast system.

---

# 46. SPECIAL UI FEATURES

Add tasteful modern features such as:

* Floating WhatsApp/contact button
* Back-to-top button
* Sticky booking CTA on mobile
* Image lightbox
* Tour comparison
* Recently viewed tours
* Popular searches
* Newsletter popup only if appropriate

Do not overuse these.

---

# 47. HOMEPAGE CONTENT

Make the homepage visually impressive.

Recommended order:

NAVBAR

HERO

SEARCH

POPULAR DESTINATIONS

FEATURED TOURS

WHY CHOOSE US

EXPERIENCE CATEGORIES

SPECIAL OFFERS

TRAVEL INSPIRATION

TESTIMONIALS

NEWSLETTER

FOOTER

Use alternating layouts so the page doesn't look repetitive.

---

# 48. SRI LANKA CONTENT

Include realistic Sri Lankan travel examples.

Destinations:

Colombo
Kandy
Ella
Nuwara Eliya
Galle
Mirissa
Sigiriya
Yala
Arugam Bay
Jaffna
Trincomalee
Anuradhapura

Activities:

Safari
Whale watching
Hiking
Surfing
Tea plantation tours
Cultural tours
Scuba diving
Snorkeling
Train journeys
Wildlife photography

Example tour:

"7-Day Sri Lanka Adventure"

Route:

Colombo → Sigiriya → Kandy → Ella → Yala → Galle

Use Sri Lankan travel content naturally throughout the website.

---

# 49. UX REQUIREMENTS

The user should always know:

Where they are

What they can do

What happens next

For every important CTA.

Examples:

"Explore Tours"

"View Details"

"Book Now"

"Add to Trip"

"Save"

"Continue"

"Confirm Booking"

Avoid vague buttons such as:

"Click Here"

---

# 50. CODE QUALITY

Write clean production-quality code.

Rules:

* No duplicated components
* No giant components
* No unnecessary prop drilling
* Use reusable components
* Use TypeScript types
* Use clear naming
* Keep files organized
* Keep business logic separate from UI
* Add comments only where useful

Do not put everything into App.tsx.

---

# 51. IMPORTANT DEVELOPMENT RULE

Do not stop after creating the homepage.

Build the complete application structure.

First establish:

1. Project architecture
2. Design system
3. Routing
4. Layout
5. Components
6. Mock data
7. Pages
8. Functionality
9. Responsive behavior
10. Error handling
11. Final UI polish

Then test every route.

---

# 52. QUALITY CHECK

Before considering the project complete, verify:

[ ] Homepage works

[ ] Navbar works

[ ] Mobile navigation works

[ ] Destination listing works

[ ] Destination details work

[ ] Tour listing works

[ ] Tour filters work

[ ] Tour details work

[ ] Wishlist works

[ ] Booking flow works

[ ] Booking calculation works

[ ] Booking confirmation works

[ ] Activities work

[ ] Hotels work

[ ] Blog works

[ ] Blog details work

[ ] Contact form works

[ ] Login works

[ ] Registration works

[ ] Dashboard works

[ ] Protected routes work

[ ] 404 works

[ ] Responsive layout works

[ ] Loading states exist

[ ] Error states exist

[ ] Empty states exist

[ ] Animations work

[ ] Accessibility is considered

[ ] No console errors

[ ] No broken images

[ ] No broken routes

[ ] No unnecessary duplicate code

---

# 53. FINAL DESIGN REQUIREMENT

The final website should feel like a real travel company that could be presented to a client.

It should NOT look like:

* A basic React tutorial
* A generic dashboard
* A simple CRUD application
* A university project
* A template with placeholder text everywhere

It should feel:

Premium
Modern
Trustworthy
Visual
Fast
Professional
Easy to use

---

# 54. DEVELOPMENT APPROACH

Do not ask unnecessary questions.

Make sensible professional decisions when requirements are unspecified.

Start by inspecting the existing project.

If a React/Vite project already exists:

* Preserve useful existing code
* Refactor where necessary
* Do not unnecessarily recreate the project
* Keep existing working functionality

If no project exists:

Create a React + Vite project.

Install only necessary dependencies.

After implementation:

Run the application.

Check for:

* Compilation errors
* TypeScript errors
* ESLint errors
* Broken imports
* Routing problems
* Responsive issues

Fix all errors you encounter.

---

# 55. IMPORTANT

Do not create fake functionality that appears functional but does nothing.

If a feature cannot connect to a backend yet:

Implement the complete frontend behavior using mock data/local state and clearly isolate the backend integration point.

For example:

services/tourService.ts

services/bookingService.ts

services/authService.ts

This will make future backend integration easy.

---

# FINAL TASK

Build the complete React travel website according to this specification.

Prioritize:

1. Excellent UI/UX
2. Responsive design
3. Reusable architecture
4. Working interactions
5. Realistic travel content
6. Performance
7. Accessibility
8. Maintainability
9. Scalable backend integration

Do not finish with only a landing page.

Build the complete travel platform.
