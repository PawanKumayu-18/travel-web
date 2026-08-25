import mongoose from "mongoose";
import dotenv from "dotenv";

import connectDB from "../config/db.js";

import Package from "../models/Package.js";
import Destination from "../models/Destination.js";

dotenv.config();

const packages = [
  // =====================================================
  // BEACH
  // =====================================================

  {
    name: "Goa Beach Getaway",
    destination: "Goa",
    category: "beach",
    duration: "4 Days / 3 Nights",
    groupSize: "2-10 Travellers",

    price: 12500,
    originalPrice: 14999,

    rating: 4.8,
    reviewsCount: 126,
    bookings: 320,

    shortDescription:
      "A relaxing beach escape filled with sunshine, beaches and unforgettable coastal experiences.",

    description:
      "Experience the vibrant beaches of Goa with comfortable stays, local sightseeing, delicious food and plenty of time to relax. This package combines Goa's famous coastline with its colourful culture and nightlife, making it perfect for couples, friends and families.",

    highlights: [
      "Relax at Goa's famous beaches",
      "Explore Old Goa churches",
      "Enjoy local Goan cuisine",
      "Sunset beach experience",
      "Free time for shopping and nightlife",
    ],

    activities: [
      "Beach hopping",
      "Water sports",
      "Sunset viewing",
      "Shopping",
      "Local sightseeing",
    ],

    includes: [
      "Hotel accommodation",
      "Daily breakfast",
      "Airport/railway transfers",
      "Local sightseeing",
      "Travel assistance",
    ],

    excludes: [
      "Flights or train tickets",
      "Personal expenses",
      "Water sports charges",
      "Travel insurance",
    ],

    itinerary: [
      {
        day: 1,
        title: "Arrival in Goa",
        description:
          "Arrive in Goa, transfer to the hotel and spend the evening relaxing at the nearby beach.",
      },
      {
        day: 2,
        title: "North Goa Exploration",
        description:
          "Explore popular beaches, forts, local markets and famous viewpoints in North Goa.",
      },
      {
        day: 3,
        title: "South Goa & Sunset",
        description:
          "Discover the peaceful beaches of South Goa and enjoy a beautiful sunset experience.",
      },
      {
        day: 4,
        title: "Departure",
        description:
          "Enjoy breakfast and some free time before your transfer for departure.",
      },
    ],

    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&q=85",
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85",
    ],

    gradient:
      "linear-gradient(135deg,#1a3a5c,#0e6ba8)",

    isPopular: true,
    isFeatured: true,
  },

  {
    name: "Andaman Island Escape",
    destination: "Andaman",
    category: "beach",
    duration: "5 Days / 4 Nights",
    groupSize: "2-8 Travellers",

    price: 24999,
    originalPrice: 28999,

    rating: 4.9,
    reviewsCount: 98,
    bookings: 210,

    shortDescription:
      "Crystal-clear waters, coral reefs and peaceful tropical islands.",

    description:
      "Discover the natural beauty of the Andaman Islands with turquoise waters, white sandy beaches and incredible marine life. This package is ideal for travellers looking for a peaceful island holiday mixed with adventure.",

    highlights: [
      "Beautiful tropical beaches",
      "Snorkeling experience",
      "Island sightseeing",
      "Crystal-clear turquoise water",
      "Relaxing resort stay",
    ],

    activities: [
      "Snorkeling",
      "Island hopping",
      "Beach walks",
      "Scuba diving",
      "Sunset photography",
    ],

    includes: [
      "Resort accommodation",
      "Breakfast",
      "Island transfers",
      "Sightseeing",
      "Snorkeling activity",
    ],

    excludes: [
      "Flights",
      "Scuba diving",
      "Personal expenses",
      "Travel insurance",
    ],

    itinerary: [
      {
        day: 1,
        title: "Arrival in Port Blair",
        description:
          "Arrive at Port Blair and transfer to your hotel. Spend the evening exploring the local area.",
      },
      {
        day: 2,
        title: "Island Exploration",
        description:
          "Enjoy a scenic island excursion and relax beside the turquoise sea.",
      },
      {
        day: 3,
        title: "Beach & Snorkeling",
        description:
          "Spend the day at one of Andaman's beautiful beaches with snorkeling opportunities.",
      },
      {
        day: 4,
        title: "Island Adventure",
        description:
          "Explore another island and enjoy water activities and beautiful coastal views.",
      },
      {
        day: 5,
        title: "Departure",
        description:
          "Breakfast at the resort followed by transfer for departure.",
      },
    ],

    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85",
    ],

    gradient:
      "linear-gradient(135deg,#0c4a6e,#0ea5e9)",

    isPopular: true,
    isFeatured: true,
  },

  {
    name: "Pondicherry Weekend",
    destination: "Pondicherry",
    category: "beach",
    duration: "3 Days / 2 Nights",
    groupSize: "2-6 Travellers",

    price: 7999,
    originalPrice: 9499,

    rating: 4.5,
    reviewsCount: 64,
    bookings: 140,

    shortDescription:
      "French-colonial charm, peaceful beaches and colourful streets.",

    description:
      "Explore Pondicherry's unique blend of French architecture, peaceful beaches, cafés and vibrant streets. A short and refreshing getaway for couples and friends.",

    highlights: [
      "French Quarter",
      "Promenade Beach",
      "Auroville",
      "Local cafés",
      "Heritage streets",
    ],

    activities: [
      "Heritage walk",
      "Beach visit",
      "Cafe hopping",
      "Photography",
    ],

    includes: [
      "Hotel",
      "Breakfast",
      "City sightseeing",
      "Local transfers",
    ],

    excludes: [
      "Travel to Pondicherry",
      "Personal expenses",
      "Adventure activities",
    ],

    image:
      "https://images.unsplash.com/photo-1600100397608-f010b5f1f4e8?w=1200&q=85",

    gradient:
      "linear-gradient(135deg,#2c1a5c,#6e0e8a)",
  },

  // =====================================================
  // ADVENTURE
  // =====================================================

  {
    name: "Manali Snow Adventure",
    destination: "Manali",
    category: "adventure",
    duration: "6 Days / 5 Nights",
    groupSize: "2-12 Travellers",

    price: 18000,
    originalPrice: 21500,

    rating: 4.9,
    reviewsCount: 152,
    bookings: 380,

    shortDescription:
      "Snow-covered mountains, river rafting and thrilling Himalayan adventures.",

    description:
      "Explore the dramatic landscapes of Manali with snow-covered mountains, rivers, valleys and adventure activities. This package combines scenic sightseeing with exciting outdoor experiences.",

    highlights: [
      "Snow mountain views",
      "Solang Valley",
      "River rafting",
      "Mountain cafés",
      "Himalayan sightseeing",
    ],

    activities: [
      "River rafting",
      "Paragliding",
      "Snow activities",
      "Trekking",
      "Mountain sightseeing",
    ],

    includes: [
      "Hotel",
      "Breakfast",
      "Transport",
      "Sightseeing",
      "Local guide",
    ],

    excludes: [
      "Personal expenses",
      "Adventure activity charges",
      "Travel insurance",
    ],

    itinerary: [
      {
        day: 1,
        title: "Arrival in Manali",
        description:
          "Arrive in Manali, check into the hotel and relax while enjoying the mountain surroundings.",
      },
      {
        day: 2,
        title: "Solang Valley",
        description:
          "Visit Solang Valley and enjoy snow and adventure activities depending on the season.",
      },
      {
        day: 3,
        title: "Local Manali",
        description:
          "Explore Hadimba Temple, Old Manali, Mall Road and nearby attractions.",
      },
      {
        day: 4,
        title: "Adventure Day",
        description:
          "Enjoy outdoor adventure activities and scenic mountain landscapes.",
      },
      {
        day: 5,
        title: "Mountain Exploration",
        description:
          "Explore nearby valleys and enjoy a peaceful Himalayan experience.",
      },
      {
        day: 6,
        title: "Departure",
        description:
          "Breakfast followed by departure from Manali.",
      },
    ],

    image:
      "https://images.unsplash.com/photo-1518002054494-3a6f94352e9d?w=1200&q=85",

    gradient:
      "linear-gradient(135deg,#2d1b69,#5a3a9e)",

    isPopular: true,
    isFeatured: true,
  },

  {
    name: "Ladakh Bike Expedition",
    destination: "Ladakh",
    category: "adventure",
    duration: "8 Days / 7 Nights",
    groupSize: "2-10 Riders",

    price: 19999,
    originalPrice: 23999,

    rating: 4.9,
    reviewsCount: 110,
    bookings: 270,

    shortDescription:
      "An unforgettable Himalayan road adventure through Ladakh.",

    description:
      "Ride through the dramatic landscapes of Ladakh, crossing high mountain passes, remote valleys and breathtaking Himalayan roads. Designed for travellers who want an unforgettable road-trip experience.",

    highlights: [
      "High mountain passes",
      "Himalayan landscapes",
      "Monasteries",
      "Mountain lakes",
      "Adventure road trip",
    ],

    activities: [
      "Bike riding",
      "Photography",
      "Trekking",
      "Monastery visits",
      "Camping",
    ],

    includes: [
      "Bike",
      "Accommodation",
      "Meals",
      "Guide",
      "Support vehicle",
    ],

    excludes: [
      "Fuel",
      "Personal expenses",
      "Travel insurance",
    ],

    image:
      "https://images.unsplash.com/photo-1533130061792-64b345e4a833?w=1200&q=85",

    gradient:
      "linear-gradient(135deg,#1e3a5f,#4a6fa5)",

    isPopular: true,
    isFeatured: true,
  },

  {
    name: "Rishikesh Adventure Camp",
    destination: "Rishikesh",
    category: "adventure",
    duration: "3 Days / 2 Nights",
    groupSize: "2-12 Travellers",

    price: 8999,
    originalPrice: 10999,

    rating: 4.7,
    reviewsCount: 87,
    bookings: 190,

    shortDescription:
      "River rafting, camping and adventure beside the Ganges.",

    description:
      "Experience the adventurous side of Rishikesh with river rafting, riverside camping, scenic landscapes and outdoor activities.",

    highlights: [
      "River rafting",
      "Riverside camping",
      "Ganga views",
      "Adventure activities",
    ],

    activities: [
      "Rafting",
      "Camping",
      "Trekking",
      "Cliff jumping",
    ],

    includes: [
      "Camp",
      "Meals",
      "Rafting",
      "Activities",
    ],

    excludes: [
      "Travel",
      "Personal expenses",
      "Insurance",
    ],

    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85",

    gradient:
      "linear-gradient(135deg,#1a4020,#2d7a3f)",
  },

  // =====================================================
  // NATURE
  // =====================================================

  {
    name: "Kerala Backwater Bliss",
    destination: "Kerala Backwaters",
    category: "nature",
    duration: "5 Days / 4 Nights",
    groupSize: "2-8 Travellers",

    price: 22000,
    originalPrice: 25999,

    rating: 4.7,
    reviewsCount: 93,
    bookings: 220,

    shortDescription:
      "Peaceful backwaters, houseboats and lush tropical landscapes.",

    description:
      "Experience Kerala's famous backwaters from a comfortable houseboat surrounded by palm trees, peaceful canals and beautiful tropical scenery.",

    highlights: [
      "Houseboat stay",
      "Backwater cruise",
      "Lush greenery",
      "Kerala cuisine",
      "Village experience",
    ],

    activities: [
      "Houseboat cruise",
      "Village walk",
      "Photography",
      "Nature exploration",
    ],

    includes: [
      "Houseboat",
      "Meals",
      "Transport",
      "Sightseeing",
    ],

    excludes: [
      "Flights",
      "Personal expenses",
      "Insurance",
    ],

    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200&q=85",

    gradient:
      "linear-gradient(135deg,#1a4731,#2d7a4f)",

    isPopular: true,
    isFeatured: true,
  },

  {
    name: "Munnar Tea Trail",
    destination: "Munnar",
    category: "nature",
    duration: "4 Days / 3 Nights",
    groupSize: "2-8 Travellers",

    price: 9999,
    originalPrice: 11999,

    rating: 4.7,
    reviewsCount: 75,
    bookings: 170,

    shortDescription:
      "Misty mountains, endless tea plantations and peaceful valleys.",

    description:
      "Explore Munnar's rolling tea plantations, misty hills and beautiful viewpoints while experiencing the peaceful side of Kerala.",

    highlights: [
      "Tea plantations",
      "Mountain viewpoints",
      "Waterfalls",
      "Misty valleys",
    ],

    activities: [
      "Tea plantation tour",
      "Trekking",
      "Photography",
      "Nature walks",
    ],

    includes: [
      "Hotel",
      "Breakfast",
      "Tea plantation tour",
      "Transport",
    ],

    excludes: [
      "Personal expenses",
      "Lunch and dinner",
      "Travel insurance",
    ],

    image:
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=1200&q=85",

    gradient:
      "linear-gradient(135deg,#1a3d1a,#2d6e2d)",
  },

  {
    name: "Jim Corbett Safari",
    destination: "Jim Corbett",
    category: "nature",
    duration: "3 Days / 2 Nights",
    groupSize: "2-8 Travellers",

    price: 10999,
    originalPrice: 12999,

    rating: 4.7,
    reviewsCount: 81,
    bookings: 165,

    shortDescription:
      "Wildlife, forests and an exciting jungle safari experience.",

    description:
      "Explore the wilderness of Jim Corbett through guided safari experiences, forest landscapes and wildlife exploration.",

    highlights: [
      "Jungle safari",
      "Wildlife spotting",
      "Forest landscapes",
      "Nature photography",
    ],

    activities: [
      "Safari",
      "Bird watching",
      "Photography",
      "Nature walk",
    ],

    includes: [
      "Resort",
      "Meals",
      "Safari",
      "Guide",
    ],

    excludes: [
      "Travel",
      "Personal expenses",
      "Insurance",
    ],

    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&q=85",

    gradient:
      "linear-gradient(135deg,#2a1a0a,#6a3a0a)",
  },

  // =====================================================
  // HERITAGE
  // =====================================================

  {
    name: "Rajasthan Royal Tour",
    destination: "Rajasthan",
    category: "heritage",
    duration: "7 Days / 6 Nights",
    groupSize: "2-12 Travellers",

    price: 15000,
    originalPrice: 17999,

    rating: 4.6,
    reviewsCount: 120,
    bookings: 250,

    shortDescription:
      "Royal palaces, magnificent forts and colourful desert culture.",

    description:
      "Discover Rajasthan's royal heritage through magnificent forts, grand palaces, colourful markets and desert landscapes.",

    highlights: [
      "Royal palaces",
      "Historic forts",
      "Desert safari",
      "Local culture",
      "Traditional cuisine",
    ],

    activities: [
      "Fort visits",
      "Camel safari",
      "Heritage walks",
      "Shopping",
      "Photography",
    ],

    includes: [
      "Hotel",
      "Breakfast",
      "Sightseeing",
      "Camel safari",
      "Guide",
    ],

    excludes: [
      "Flights",
      "Personal expenses",
      "Insurance",
    ],

    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1200&q=85",

    gradient:
      "linear-gradient(135deg,#5c3a1a,#a0621a)",

    isPopular: true,
    isFeatured: true,
  },

  {
    name: "Taj Mahal Day Trip",
    destination: "Agra",
    category: "heritage",
    duration: "2 Days / 1 Night",
    groupSize: "2-8 Travellers",

    price: 6999,
    originalPrice: 8499,

    rating: 4.8,
    reviewsCount: 105,
    bookings: 280,

    shortDescription:
      "Experience the iconic Taj Mahal and historic Agra.",

    description:
      "Visit the world-famous Taj Mahal, explore Agra Fort and experience the rich Mughal heritage of one of India's most historic cities.",

    highlights: [
      "Taj Mahal",
      "Agra Fort",
      "Mughal architecture",
      "Local markets",
    ],

    activities: [
      "Heritage sightseeing",
      "Photography",
      "Local shopping",
    ],

    includes: [
      "Hotel",
      "Breakfast",
      "Transport",
      "Guide",
    ],

    excludes: [
      "Entry tickets",
      "Personal expenses",
      "Travel insurance",
    ],

    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1200&q=85",

    gradient:
      "linear-gradient(135deg,#3a2a1a,#7a5a2a)",
  },

  {
    name: "Varanasi Spiritual Tour",
    destination: "Varanasi",
    category: "heritage",
    duration: "3 Days / 2 Nights",
    groupSize: "2-8 Travellers",

    price: 7999,
    originalPrice: 9499,

    rating: 4.6,
    reviewsCount: 88,
    bookings: 175,

    shortDescription:
      "Ancient ghats, Ganga Aarti and the spiritual atmosphere of Varanasi.",

    description:
      "Experience the ancient spiritual atmosphere of Varanasi through its ghats, Ganga Aarti, temples and peaceful river experiences.",

    highlights: [
      "Ganga Aarti",
      "Ancient ghats",
      "Boat ride",
      "Historic temples",
    ],

    activities: [
      "Boat ride",
      "Ghat walk",
      "Temple visit",
      "Photography",
    ],

    includes: [
      "Hotel",
      "Breakfast",
      "Boat ride",
      "Guide",
    ],

    excludes: [
      "Travel",
      "Personal expenses",
      "Insurance",
    ],

    image:
      "https://images.unsplash.com/photo-1561361058-c24cecae35ca?w=1200&q=85",

    gradient:
      "linear-gradient(135deg,#3a1a0a,#8a3a0a)",
  },

  // =====================================================
  // HONEYMOON
  // =====================================================

  {
    name: "Maldives Luxury Escape",
    destination: "Maldives",
    category: "honeymoon",
    duration: "5 Days / 4 Nights",
    groupSize: "2 Travellers",

    price: 45999,
    originalPrice: 52999,

    rating: 5.0,
    reviewsCount: 145,
    bookings: 410,

    shortDescription:
      "A romantic tropical escape with turquoise water, private beaches and luxury stays.",

    description:
      "Experience the beauty of the Maldives with crystal-clear turquoise water, white sandy beaches, luxury resorts and unforgettable sunsets. This romantic package is designed for couples looking for a peaceful island escape.",

    highlights: [
      "Luxury island resort",
      "Private beach experience",
      "Turquoise lagoon",
      "Romantic sunset",
      "Snorkeling experience",
    ],

    activities: [
      "Snorkeling",
      "Island hopping",
      "Beach walk",
      "Sunset cruise",
      "Photography",
    ],

    includes: [
      "Luxury resort",
      "Breakfast",
      "Airport transfers",
      "Island transfers",
      "Snorkeling",
    ],

    excludes: [
      "International flights",
      "Personal expenses",
      "Travel insurance",
      "Optional water activities",
    ],

    itinerary: [
      {
        day: 1,
        title: "Arrival in Maldives",
        description:
          "Arrive in Maldives and transfer to your beautiful island resort. Spend the evening relaxing beside the lagoon.",
      },
      {
        day: 2,
        title: "Island & Beach Day",
        description:
          "Enjoy the private beach, turquoise lagoon and optional water activities.",
      },
      {
        day: 3,
        title: "Snorkeling Adventure",
        description:
          "Explore the colourful underwater world with a guided snorkeling experience.",
      },
      {
        day: 4,
        title: "Romantic Sunset",
        description:
          "Enjoy a peaceful island day followed by a beautiful sunset experience.",
      },
      {
        day: 5,
        title: "Departure",
        description:
          "Enjoy breakfast before your transfer to the airport for departure.",
      },
    ],

    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=85",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85",
    ],

    gradient:
      "linear-gradient(135deg,#0e4f6e,#17a2b8)",

    isPopular: true,
    isFeatured: true,
  },

  {
    name: "Shimla Honeymoon Special",
    destination: "Shimla",
    category: "honeymoon",
    duration: "4 Days / 3 Nights",
    groupSize: "2 Travellers",

    price: 10999,
    originalPrice: 12999,

    rating: 4.6,
    reviewsCount: 91,
    bookings: 205,

    shortDescription:
      "A cosy Himalayan escape designed for couples.",

    description:
      "Enjoy peaceful mountain views, pleasant weather, scenic walks and romantic moments in the beautiful hill station of Shimla.",

    highlights: [
      "Mountain views",
      "Mall Road",
      "Romantic dinner",
      "Scenic viewpoints",
    ],

    activities: [
      "Mountain walks",
      "Shopping",
      "Photography",
      "Sightseeing",
    ],

    includes: [
      "Hotel",
      "Breakfast",
      "Sightseeing",
      "Candlelight dinner",
    ],

    excludes: [
      "Travel tickets",
      "Personal expenses",
      "Insurance",
    ],

    image:
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=1200&q=85",

    gradient:
      "linear-gradient(135deg,#1a1a3a,#3a3a7a)",
  },

  {
    name: "Darjeeling Romance",
    destination: "Darjeeling",
    category: "honeymoon",
    duration: "4 Days / 3 Nights",
    groupSize: "2 Travellers",

    price: 9999,
    originalPrice: 11999,

    rating: 4.6,
    reviewsCount: 73,
    bookings: 160,

    shortDescription:
      "Tea gardens, mountain views and a romantic Himalayan atmosphere.",

    description:
      "Explore the peaceful beauty of Darjeeling with tea gardens, colonial charm, mountain views and a memorable ride on the famous toy train.",

    highlights: [
      "Tea gardens",
      "Kanchenjunga views",
      "Toy train",
      "Mountain sunrise",
    ],

    activities: [
      "Tea garden walk",
      "Toy train ride",
      "Sunrise viewing",
      "Photography",
    ],

    includes: [
      "Hotel",
      "Breakfast",
      "Toy train",
      "Sightseeing",
    ],

    excludes: [
      "Travel tickets",
      "Personal expenses",
      "Insurance",
    ],

    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&q=85",

    gradient:
      "linear-gradient(135deg,#1a2a1a,#3a5a3a)",
  },
];

// =====================================================
// SEED PACKAGES
// =====================================================

const seedPackages = async () => {
  try {
    await connectDB();

    console.log("🔎 Finding destinations...");

    const destinations = await Destination.find({});

    if (!destinations.length) {
      console.error(
        "❌ No destinations found. Seed destinations first."
      );

      process.exit(1);
    }

    const destinationMap = new Map();

    destinations.forEach((destination) => {
      destinationMap.set(
        destination.name.toLowerCase(),
        destination._id
      );
    });

    const finalPackages = [];

    for (const item of packages) {
      const destinationId = destinationMap.get(
        item.destination.toLowerCase()
      );

      if (!destinationId) {
        console.warn(
          `⚠️ Destination not found: ${item.destination}`
        );

        continue;
      }

      finalPackages.push({
        ...item,
        destination: destinationId,
      });
    }

    await Package.deleteMany({});

    await Package.insertMany(finalPackages);

    console.log(
      `✅ ${finalPackages.length} Packages seeded successfully!`
    );

    console.log(
      `📦 Skipped: ${packages.length - finalPackages.length}`
    );

    process.exit(0);
  } catch (err) {
    console.error("❌ Package seed error:", err);
    process.exit(1);
  }
};

seedPackages();