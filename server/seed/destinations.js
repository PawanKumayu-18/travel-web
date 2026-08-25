import mongoose from "mongoose";
import dotenv from "dotenv";
import Destination from "../models/Destination.js";

dotenv.config();

const destinations = [
  {
    name: "Maldives",
    location: "Male",
    state: "Maldives",
    category: "honeymoon",

    coordinates: {
      lat: 4.1755,
      lng: 73.5093,
    },

    shortDescription:
      "Crystal-clear lagoons, private beaches and iconic overwater villas.",

    description:
      "Maldives is a tropical paradise made up of beautiful coral islands surrounded by turquoise lagoons. From private overwater villas and white-sand beaches to unforgettable sunsets and underwater adventures, it is one of the world's most popular romantic getaways.",

    whyVisit:
      "Perfect for couples, luxury travellers and anyone looking for a peaceful tropical escape.",

    beauty:
      "Turquoise water, white sandy beaches, colourful coral reefs, palm trees and spectacular sunsets create an unforgettable island experience.",

    importance:
      "Maldives is globally known for marine biodiversity, luxury island tourism and some of the world's most distinctive overwater resorts.",

    bestTime: "November to April",
    idealDuration: "4–7 days",

    idealFor: [
      "Honeymoon",
      "Couples",
      "Luxury travel",
      "Beach lovers",
      "Relaxation"
    ],

    activities: [
      "Scuba diving",
      "Snorkelling",
      "Island hopping",
      "Sunset cruise",
      "Water sports",
      "Underwater dining"
    ],

    highlights: [
      "Overwater villas",
      "Turquoise lagoons",
      "Private beaches",
      "Coral reefs",
      "Luxury resorts"
    ],

    placesToVisit: [
      "Male",
      "Maafushi",
      "Hulhumale",
      "Vaadhoo Island"
    ],

    travelTips: [
      "Carry reef-safe sunscreen",
      "Book resorts early during peak season",
      "Keep a light waterproof bag for island transfers",
      "Respect local customs when visiting inhabited islands"
    ],

    rating: 5,
    packages: 3,
    startPrice: 45999,
    averageBudget: 85000,

    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=85",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85",
      "https://images.unsplash.com/photo-1505881502353-a1986add3762?w=1200&q=85"
    ],

    isPopular: true
  },

  {
    name: "Andaman",
    location: "Port Blair",
    state: "Andaman & Nicobar",
    category: "beach",

    coordinates: {
      lat: 11.6234,
      lng: 92.7265
    },

    shortDescription:
      "Tropical islands with crystal-clear water, coral reefs and pristine beaches.",

    description:
      "The Andaman Islands offer a beautiful mix of beaches, forests, coral reefs and adventure. Visitors can enjoy clear blue water, island hopping, scuba diving and peaceful beaches while exploring one of India's most scenic island destinations.",

    whyVisit:
      "A great choice for beach lovers who want tropical beauty and adventure within India.",

    beauty:
      "Emerald water, white beaches, dense tropical forests and colourful coral reefs give Andaman a unique island character.",

    importance:
      "The islands are important for marine biodiversity, ecological tourism and India's rich coastal heritage.",

    bestTime: "October to May",
    idealDuration: "4–6 days",

    idealFor: [
      "Couples",
      "Families",
      "Beach lovers",
      "Adventure travellers"
    ],

    activities: [
      "Scuba diving",
      "Snorkelling",
      "Sea walking",
      "Island hopping",
      "Kayaking",
      "Parasailing"
    ],

    highlights: [
      "Radhanagar Beach",
      "Cellular Jail",
      "Coral reefs",
      "Havelock Island",
      "Neil Island"
    ],

    placesToVisit: [
      "Port Blair",
      "Havelock Island",
      "Neil Island",
      "Radhanagar Beach"
    ],

    travelTips: [
      "Carry light cotton clothes",
      "Keep your ferry tickets ready",
      "Check weather before island transfers",
      "Carry basic medicines"
    ],

    rating: 4.9,
    packages: 4,
    startPrice: 22999,
    averageBudget: 42000,

    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85",
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=85"
    ],

    isPopular: true
  },

  {
    name: "Manali",
    location: "Manali",
    state: "Himachal Pradesh",
    category: "adventure",

    coordinates: {
      lat: 32.2432,
      lng: 77.1892
    },

    shortDescription:
      "Snow mountains, rivers, valleys and adventure activities.",

    description:
      "Manali is one of India's most loved mountain destinations. Surrounded by the Himalayas, pine forests and rushing rivers, it offers a combination of scenic beauty, adventure and peaceful mountain experiences.",

    whyVisit:
      "Ideal for travellers who want mountains, adventure, snow and relaxing valley views.",

    beauty:
      "Snow-covered peaks, green valleys, pine forests, waterfalls and the Beas River create stunning landscapes.",

    importance:
      "Manali is an important Himalayan tourism destination and a gateway to several high-altitude regions.",

    bestTime: "March to June and October to February",
    idealDuration: "4–6 days",

    idealFor: [
      "Adventure",
      "Couples",
      "Families",
      "Mountain lovers"
    ],

    activities: [
      "Paragliding",
      "River rafting",
      "Trekking",
      "Skiing",
      "Camping",
      "Mountain biking"
    ],

    highlights: [
      "Solang Valley",
      "Rohtang region",
      "Old Manali",
      "Beas River",
      "Hadimba Temple"
    ],

    placesToVisit: [
      "Solang Valley",
      "Old Manali",
      "Hadimba Temple",
      "Vashisht",
      "Sissu"
    ],

    travelTips: [
      "Carry warm layers in winter",
      "Check road conditions before travelling",
      "Avoid overexertion at high altitude",
      "Book accommodation early during peak season"
    ],

    rating: 4.9,
    packages: 6,
    startPrice: 13999,
    averageBudget: 28000,

    image:
      "https://images.unsplash.com/photo-1518002054494-3a6f94352e9a?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1518002054494-3a6f94352e9a?w=1200&q=85",
      "https://images.unsplash.com/photo-1486911278844-a81c5267e227?w=1200&q=85",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=85"
    ],

    isPopular: true
  },

  {
    name: "Ladakh",
    location: "Leh",
    state: "Jammu & Kashmir",
    category: "adventure",

    coordinates: {
      lat: 34.1526,
      lng: 77.5771
    },

    shortDescription:
      "High-altitude deserts, dramatic mountains and ancient monasteries.",

    description:
      "Ladakh is famous for its dramatic Himalayan landscapes, high mountain passes, blue lakes and centuries-old monasteries. It is a dream destination for road-trip lovers and adventure travellers.",

    whyVisit:
      "For unforgettable road trips, high-altitude landscapes and unique Himalayan culture.",

    beauty:
      "Barren mountains, deep valleys, turquoise lakes and clear skies create an almost surreal landscape.",

    importance:
      "Ladakh is culturally significant for Tibetan Buddhist heritage and environmentally important Himalayan ecosystems.",

    bestTime: "May to September",
    idealDuration: "6–9 days",

    idealFor: [
      "Adventure",
      "Road trips",
      "Photography",
      "Mountain lovers"
    ],

    activities: [
      "Bike trip",
      "Road trip",
      "Trekking",
      "Camping",
      "Photography",
      "Monastery visits"
    ],

    highlights: [
      "Pangong Lake",
      "Nubra Valley",
      "Khardung La",
      "Magnetic Hill",
      "Thiksey Monastery"
    ],

    placesToVisit: [
      "Leh",
      "Pangong Lake",
      "Nubra Valley",
      "Tso Moriri",
      "Khardung La"
    ],

    travelTips: [
      "Allow time for acclimatisation",
      "Stay hydrated",
      "Carry warm clothing",
      "Avoid strenuous activity during the first day"
    ],

    rating: 4.9,
    packages: 5,
    startPrice: 19999,
    averageBudget: 40000,

    image:
      "https://images.unsplash.com/photo-1533130061792-64b345e4a833?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1533130061792-64b345e4a833?w=1200&q=85",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=85",
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85"
    ],

    isPopular: true
  },

  {
    name: "Goa",
    location: "Panaji",
    state: "Goa",
    category: "beach",

    coordinates: {
      lat: 15.4909,
      lng: 73.8278
    },

    shortDescription:
      "Beaches, nightlife, Portuguese heritage and unforgettable sunsets.",

    description:
      "Goa combines beautiful beaches, vibrant nightlife, Portuguese architecture, local cuisine and relaxed coastal culture. It is one of India's most versatile holiday destinations.",

    whyVisit:
      "Perfect for friends, couples and travellers looking for beaches, food and nightlife.",

    beauty:
      "Palm-lined beaches, golden sunsets, colourful streets and peaceful coastal villages make Goa visually stunning.",

    importance:
      "Goa has a distinctive Portuguese-influenced cultural heritage and is one of India's major international tourism destinations.",

    bestTime: "November to February",
    idealDuration: "3–5 days",

    idealFor: [
      "Friends",
      "Couples",
      "Beach lovers",
      "Nightlife"
    ],

    activities: [
      "Beach hopping",
      "Water sports",
      "Scuba diving",
      "Nightlife",
      "Food tours",
      "Cruises"
    ],

    highlights: [
      "Baga Beach",
      "Calangute Beach",
      "Old Goa",
      "Fort Aguada",
      "Sunset cruises"
    ],

    placesToVisit: [
      "Baga",
      "Calangute",
      "Anjuna",
      "Old Goa",
      "Palolem"
    ],

    travelTips: [
      "Rent transport from a trusted provider",
      "Carry sunscreen",
      "Respect beach safety flags",
      "Try local Goan cuisine"
    ],

    rating: 4.8,
    packages: 4,
    startPrice: 8999,
    averageBudget: 20000,

    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&q=85",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=85",
      "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=1200&q=85"
    ],

    isPopular: true
  },

  {
    name: "Kerala Backwaters",
    location: "Alleppey",
    state: "Kerala",
    category: "nature",

    coordinates: {
      lat: 9.4981,
      lng: 76.3388
    },

    shortDescription:
      "Peaceful backwaters, traditional houseboats and lush tropical landscapes.",

    description:
      "Kerala's backwaters offer a slow and peaceful travel experience through a network of lagoons, canals and lakes. Traditional houseboats, coconut palms and village life make this region one of India's most memorable nature destinations.",

    whyVisit:
      "Ideal for couples and families seeking a peaceful escape surrounded by nature.",

    beauty:
      "Lush greenery, calm waterways, coconut palms and traditional villages create a unique tropical landscape.",

    importance:
      "The Kerala backwaters are an important ecological and cultural landscape supporting local communities and traditional livelihoods.",

    bestTime: "October to March",
    idealDuration: "2–4 days",

    idealFor: [
      "Couples",
      "Families",
      "Nature lovers",
      "Relaxation"
    ],

    activities: [
      "Houseboat cruise",
      "Canoeing",
      "Village tours",
      "Photography",
      "Ayurvedic experiences"
    ],

    highlights: [
      "Houseboat stay",
      "Alleppey canals",
      "Coconut plantations",
      "Village life",
      "Kerala cuisine"
    ],

    placesToVisit: [
      "Alleppey",
      "Kumarakom",
      "Kuttanad",
      "Marari Beach"
    ],

    travelTips: [
      "Book houseboats from trusted operators",
      "Carry mosquito repellent",
      "Try traditional Kerala food",
      "Prefer early morning cruises for photography"
    ],

    rating: 4.7,
    packages: 3,
    startPrice: 11999,
    averageBudget: 24000,

    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200&q=85",
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=85"
    ],

    isPopular: true
  },

  {
    name: "Rajasthan",
    location: "Jaipur",
    state: "Rajasthan",
    category: "heritage",

    coordinates: {
      lat: 26.9124,
      lng: 75.7873
    },

    shortDescription:
      "Royal palaces, majestic forts, colourful markets and desert landscapes.",

    description:
      "Rajasthan offers an extraordinary combination of royal architecture, vibrant culture, desert landscapes and traditional cuisine. Jaipur, Jodhpur, Udaipur and Jaisalmer each offer a distinct travel experience.",

    whyVisit:
      "Perfect for history lovers, photographers, families and travellers who enjoy royal experiences.",

    beauty:
      "Golden forts, grand palaces, colourful bazaars and vast desert landscapes define Rajasthan's visual character.",

    importance:
      "Rajasthan preserves some of India's richest royal, architectural and cultural heritage.",

    bestTime: "October to March",
    idealDuration: "5–8 days",

    idealFor: [
      "Heritage lovers",
      "Families",
      "Photography",
      "Luxury travel"
    ],

    activities: [
      "Fort tours",
      "Desert safari",
      "Camel ride",
      "Cultural shows",
      "Food tours"
    ],

    highlights: [
      "Amber Fort",
      "City Palace",
      "Hawa Mahal",
      "Jaisalmer Fort",
      "Desert safari"
    ],

    placesToVisit: [
      "Jaipur",
      "Jodhpur",
      "Udaipur",
      "Jaisalmer",
      "Pushkar"
    ],

    travelTips: [
      "Carry sunscreen",
      "Wear comfortable footwear",
      "Start sightseeing early",
      "Try local Rajasthani cuisine"
    ],

    rating: 4.6,
    packages: 5,
    startPrice: 9999,
    averageBudget: 25000,

    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1200&q=85",
      "https://images.unsplash.com/photo-1602643163983-ed0babc39797?w=1200&q=85",
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85"
    ],

    isPopular: true
  },

  {
    name: "Lakshadweep",
    location: "Kavaratti",
    state: "Lakshadweep",
    category: "beach",

    coordinates: {
      lat: 10.5667,
      lng: 72.642
    },

    shortDescription:
      "Untouched coral islands with clear lagoons and peaceful beaches.",

    description:
      "Lakshadweep is a group of tropical coral islands known for calm lagoons, pristine beaches and rich marine life. It is a wonderful destination for travellers looking for a quieter alternative to crowded beach destinations.",

    whyVisit:
      "Choose Lakshadweep for peaceful beaches, marine adventures and an untouched island atmosphere.",

    beauty:
      "Crystal-clear lagoons, coral reefs, white sand and tropical greenery create a postcard-like environment.",

    importance:
      "The islands are ecologically important coral ecosystems and support unique marine biodiversity.",

    bestTime: "October to March",
    idealDuration: "4–6 days",

    idealFor: [
      "Beach lovers",
      "Couples",
      "Scuba divers",
      "Nature lovers"
    ],

    activities: [
      "Snorkelling",
      "Scuba diving",
      "Kayaking",
      "Island tours",
      "Fishing"
    ],

    highlights: [
      "Coral reefs",
      "Clear lagoons",
      "Kavaratti",
      "Bangaram",
      "Agatti"
    ],

    placesToVisit: [
      "Kavaratti",
      "Agatti",
      "Bangaram",
      "Kadmat"
    ],

    travelTips: [
      "Check permit requirements",
      "Book accommodation in advance",
      "Follow marine conservation rules",
      "Avoid plastic waste"
    ],

    rating: 4.8,
    packages: 2,
    startPrice: 28999,
    averageBudget: 55000,

    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85",
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=85",
      "https://images.unsplash.com/photo-1505881502353-a1986add3762?w=1200&q=85"
    ],

    isPopular: false
  },

  {
    name: "Spiti Valley",
    location: "Kaza",
    state: "Himachal Pradesh",
    category: "adventure",

    coordinates: {
      lat: 32.2461,
      lng: 78.0349
    },

    shortDescription:
      "Remote Himalayan valleys, monasteries and dramatic cold-desert scenery.",

    description:
      "Spiti Valley is a high-altitude cold desert surrounded by rugged Himalayan mountains. Ancient monasteries, remote villages and spectacular roads make it one of India's most rewarding adventure destinations.",

    whyVisit:
      "Ideal for adventurous travellers who want remote landscapes and authentic Himalayan experiences.",

    beauty:
      "Raw mountains, deep valleys, dramatic cliffs and clear blue skies give Spiti its distinctive character.",

    importance:
      "Spiti preserves unique Himalayan Buddhist culture and traditional mountain communities.",

    bestTime: "May to October",
    idealDuration: "6–9 days",

    idealFor: [
      "Adventure",
      "Road trips",
      "Photography",
      "Trekkers"
    ],

    activities: [
      "Road trips",
      "Trekking",
      "Camping",
      "Photography",
      "Monastery visits"
    ],

    highlights: [
      "Key Monastery",
      "Chandratal Lake",
      "Kaza",
      "Tabo",
      "Langza"
    ],

    placesToVisit: [
      "Kaza",
      "Key",
      "Tabo",
      "Langza",
      "Chandratal"
    ],

    travelTips: [
      "Acclimatise properly",
      "Carry warm layers",
      "Keep cash for remote areas",
      "Check road conditions"
    ],

    rating: 4.8,
    packages: 3,
    startPrice: 16999,
    averageBudget: 35000,

    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85",
      "https://images.unsplash.com/photo-1533130061792-64b345e4a833?w=1200&q=85",
      "https://images.unsplash.com/photo-1518002054494-3a6f94352e9a?w=1200&q=85"
    ],

    isPopular: false
  },

  {
    name: "Agra",
    location: "Agra",
    state: "Uttar Pradesh",
    category: "heritage",

    coordinates: {
      lat: 27.1767,
      lng: 78.0081
    },

    shortDescription:
      "Home of the Taj Mahal and one of India's most iconic heritage cities.",

    description:
      "Agra is one of India's most famous heritage destinations and home to the Taj Mahal. The city offers Mughal architecture, historic forts, gardens and a rich cultural experience.",

    whyVisit:
      "A must-visit destination for history, architecture and photography lovers.",

    beauty:
      "White marble architecture, Mughal gardens and historic monuments create a timeless atmosphere.",

    importance:
      "Agra is globally important for Mughal heritage and the Taj Mahal, a UNESCO World Heritage Site.",

    bestTime: "October to March",
    idealDuration: "1–2 days",

    idealFor: [
      "History lovers",
      "Couples",
      "Families",
      "Photography"
    ],

    activities: [
      "Monument tours",
      "Photography",
      "Food walks",
      "Heritage walks"
    ],

    highlights: [
      "Taj Mahal",
      "Agra Fort",
      "Mehtab Bagh",
      "Itmad-ud-Daulah"
    ],

    placesToVisit: [
      "Taj Mahal",
      "Agra Fort",
      "Mehtab Bagh",
      "Fatehpur Sikri"
    ],

    travelTips: [
      "Visit the Taj Mahal early morning",
      "Carry comfortable shoes",
      "Avoid unofficial guides",
      "Check monument opening days"
    ],

    rating: 4.8,
    packages: 2,
    startPrice: 6999,
    averageBudget: 14000,

    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1200&q=85",
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85",
      "https://images.unsplash.com/photo-1533130061792-64b345e4a833?w=1200&q=85"
    ],

    isPopular: false
  },

  {
    name: "Rishikesh",
    location: "Rishikesh",
    state: "Uttarakhand",
    category: "adventure",

    coordinates: {
      lat: 30.0869,
      lng: 78.2676
    },

    shortDescription:
      "River rafting, yoga, mountains and spiritual experiences.",

    description:
      "Rishikesh sits beside the Ganga and combines adventure, spirituality and Himalayan scenery. It is famous for river rafting, yoga, meditation and scenic riverside experiences.",

    whyVisit:
      "A unique destination where adventure and peaceful spiritual experiences come together.",

    beauty:
      "The Ganga, forested hills, suspension bridges and Himalayan foothills create a beautiful natural setting.",

    importance:
      "Rishikesh is internationally recognised as a centre for yoga, spirituality and river adventure tourism.",

    bestTime: "September to June",
    idealDuration: "2–4 days",

    idealFor: [
      "Adventure",
      "Yoga",
      "Nature lovers",
      "Backpackers"
    ],

    activities: [
      "River rafting",
      "Bungee jumping",
      "Yoga",
      "Camping",
      "Trekking"
    ],

    highlights: [
      "Ganga River",
      "Laxman Jhula area",
      "Rafting",
      "Ganga Aarti",
      "Yoga retreats"
    ],

    placesToVisit: [
      "Triveni Ghat",
      "Neer Garh Waterfall",
      "Ram Jhula",
      "Beatles Ashram"
    ],

    travelTips: [
      "Use certified rafting operators",
      "Respect local spiritual areas",
      "Carry comfortable footwear",
      "Keep the river environment clean"
    ],

    rating: 4.7,
    packages: 4,
    startPrice: 8999,
    averageBudget: 18000,

    image:
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=1200&q=85",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=85",
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85"
    ],

    isPopular: false
  },

  {
    name: "Munnar",
    location: "Munnar",
    state: "Kerala",
    category: "nature",

    coordinates: {
      lat: 10.0889,
      lng: 77.0595
    },

    shortDescription:
      "Misty tea gardens, green hills and peaceful waterfalls.",

    description:
      "Munnar is a beautiful hill station surrounded by tea plantations, misty mountains, forests and waterfalls. It is an ideal destination for travellers looking for fresh air and peaceful nature.",

    whyVisit:
      "Perfect for nature lovers, couples and travellers wanting a relaxing hill escape.",

    beauty:
      "Rolling tea plantations, misty hills, waterfalls and green valleys dominate the landscape.",

    importance:
      "Munnar is an important tea-growing region and a major ecotourism destination in Kerala.",

    bestTime: "September to May",
    idealDuration: "3–4 days",

    idealFor: [
      "Nature lovers",
      "Couples",
      "Families",
      "Photography"
    ],

    activities: [
      "Tea plantation tours",
      "Trekking",
      "Photography",
      "Waterfall visits",
      "Wildlife spotting"
    ],

    highlights: [
      "Tea gardens",
      "Eravikulam National Park",
      "Mattupetty Dam",
      "Top Station"
    ],

    placesToVisit: [
      "Top Station",
      "Mattupetty",
      "Eravikulam",
      "Echo Point"
    ],

    travelTips: [
      "Carry a light jacket",
      "Start sightseeing early",
      "Wear comfortable shoes",
      "Try local tea"
    ],

    rating: 4.7,
    packages: 3,
    startPrice: 9999,
    averageBudget: 20000,

    image:
      "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=1200&q=85",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=85",
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85"
    ],

    isPopular: false
  },

  {
    name: "Jim Corbett",
    location: "Ramnagar",
    state: "Uttarakhand",
    category: "nature",

    coordinates: {
      lat: 29.5309,
      lng: 78.7747
    },

    shortDescription:
      "Wildlife safaris, forests and the famous Bengal tiger habitat.",

    description:
      "Jim Corbett National Park is one of India's most famous wildlife destinations. Dense forests, rivers, grasslands and diverse wildlife make it a thrilling destination for nature and wildlife enthusiasts.",

    whyVisit:
      "Best for wildlife lovers, photographers and families looking for a jungle adventure.",

    beauty:
      "Dense forests, river landscapes, grasslands and Himalayan foothills create a rich wildlife habitat.",

    importance:
      "Corbett is India's oldest national park and plays an important role in tiger conservation.",

    bestTime: "November to June",
    idealDuration: "2–3 days",

    idealFor: [
      "Wildlife lovers",
      "Families",
      "Photography",
      "Adventure"
    ],

    activities: [
      "Jeep safari",
      "Bird watching",
      "Nature walks",
      "Photography",
      "Camping"
    ],

    highlights: [
      "Tiger safari",
      "Dhikala",
      "Corbett landscape",
      "Bird watching"
    ],

    placesToVisit: [
      "Dhikala",
      "Bijrani",
      "Jhirna",
      "Garjiya Temple"
    ],

    travelTips: [
      "Book safaris early",
      "Follow forest rules",
      "Avoid loud noise",
      "Carry binoculars"
    ],

    rating: 4.7,
    packages: 3,
    startPrice: 10999,
    averageBudget: 22000,

    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1200&q=85",
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=85"
    ],

    isPopular: false
  },

  {
    name: "Hampi",
    location: "Hampi",
    state: "Karnataka",
    category: "heritage",

    coordinates: {
      lat: 15.335,
      lng: 76.46
    },

    shortDescription:
      "Ancient ruins, giant boulders and spectacular Vijayanagara architecture.",

    description:
      "Hampi is an extraordinary archaeological destination filled with ancient temples, royal structures, stone monuments and dramatic landscapes. The ruins tell the story of the powerful Vijayanagara Empire.",

    whyVisit:
      "A dream destination for history lovers, photographers and architecture enthusiasts.",

    beauty:
      "Ancient stone architecture surrounded by giant boulders, rivers and open landscapes creates a unique setting.",

    importance:
      "Hampi is a UNESCO World Heritage Site and one of India's most important archaeological landscapes.",

    bestTime: "October to February",
    idealDuration: "2–3 days",

    idealFor: [
      "History lovers",
      "Photography",
      "Architecture",
      "Backpackers"
    ],

    activities: [
      "Heritage walks",
      "Cycling",
      "Photography",
      "Temple visits",
      "Sunset viewing"
    ],

    highlights: [
      "Virupaksha Temple",
      "Vittala Temple",
      "Stone Chariot",
      "Matanga Hill"
    ],

    placesToVisit: [
      "Virupaksha Temple",
      "Vittala Temple",
      "Lotus Mahal",
      "Matanga Hill"
    ],

    travelTips: [
      "Wear comfortable shoes",
      "Carry water",
      "Start early to avoid heat",
      "Respect heritage structures"
    ],

    rating: 4.7,
    packages: 2,
    startPrice: 8999,
    averageBudget: 18000,

    image:
      "https://images.unsplash.com/photo-1600100397608-f010f0a5f3e0?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1600100397608-f010f0a5f3e0?w=1200&q=85",
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85",
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1200&q=85"
    ],

    isPopular: false
  },

  {
    name: "Pondicherry",
    location: "Pondicherry",
    state: "Tamil Nadu",
    category: "beach",

    coordinates: {
      lat: 11.9416,
      lng: 79.8083
    },

    shortDescription:
      "French-inspired streets, beaches, cafes and relaxed coastal culture.",

    description:
      "Pondicherry combines French colonial architecture, peaceful beaches, colourful streets and a relaxed cafe culture. It is one of India's most charming short-break destinations.",

    whyVisit:
      "Great for couples, weekend trips, photography and cafe lovers.",

    beauty:
      "Colonial buildings, colourful streets, sea views and tree-lined roads create a distinctive atmosphere.",

    importance:
      "Pondicherry preserves a unique blend of French and South Indian cultural heritage.",

    bestTime: "October to March",
    idealDuration: "2–3 days",

    idealFor: [
      "Couples",
      "Weekend trips",
      "Photography",
      "Cafe lovers"
    ],

    activities: [
      "Cafe hopping",
      "Cycling",
      "Beach walks",
      "Photography",
      "Heritage walks"
    ],

    highlights: [
      "White Town",
      "Promenade Beach",
      "Auroville",
      "French architecture"
    ],

    placesToVisit: [
      "White Town",
      "Auroville",
      "Promenade Beach",
      "Paradise Beach"
    ],

    travelTips: [
      "Explore White Town on foot",
      "Carry sunscreen",
      "Try local cafes",
      "Visit Auroville respectfully"
    ],

    rating: 4.6,
    packages: 3,
    startPrice: 7999,
    averageBudget: 16000,

    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200&q=85",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85",
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&q=85"
    ],

    isPopular: false
  },

  {
    name: "Coorg",
    location: "Madikeri",
    state: "Karnataka",
    category: "adventure",

    coordinates: {
      lat: 12.4244,
      lng: 75.7382
    },

    shortDescription:
      "Coffee plantations, misty hills, trekking and peaceful countryside.",

    description:
      "Coorg is a scenic hill region known for coffee plantations, forests, waterfalls and mountain landscapes. It is a great destination for a peaceful nature break mixed with outdoor activities.",

    whyVisit:
      "Ideal for couples, families and travellers looking for greenery and outdoor experiences.",

    beauty:
      "Coffee estates, misty hills, dense forests and waterfalls create a refreshing landscape.",

    importance:
      "Coorg is culturally significant for Kodava traditions and economically important for coffee production.",

    bestTime: "October to March",
    idealDuration: "2–4 days",

    idealFor: [
      "Couples",
      "Nature lovers",
      "Adventure",
      "Families"
    ],

    activities: [
      "Trekking",
      "Camping",
      "Coffee plantation tours",
      "River rafting",
      "Photography"
    ],

    highlights: [
      "Abbey Falls",
      "Raja's Seat",
      "Coffee estates",
      "Mandalpatti"
    ],

    placesToVisit: [
      "Madikeri",
      "Abbey Falls",
      "Mandalpatti",
      "Dubare"
    ],

    travelTips: [
      "Carry rain protection",
      "Wear trekking shoes",
      "Try local coffee",
      "Start hikes early"
    ],

    rating: 4.6,
    packages: 3,
    startPrice: 7999,
    averageBudget: 17000,

    image:
      "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=1200&q=85",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=85",
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85"
    ],

    isPopular: false
  },

  {
    name: "Kaziranga",
    location: "Golaghat",
    state: "Assam",
    category: "nature",

    coordinates: {
      lat: 26.5775,
      lng: 93.1711
    },

    shortDescription:
      "Wild grasslands, wetlands and the famous one-horned rhinoceros.",

    description:
      "Kaziranga National Park is one of India's most important wildlife destinations. Its grasslands and wetlands support the world's largest population of one-horned rhinoceroses along with elephants, tigers and many bird species.",

    whyVisit:
      "A must-visit for wildlife lovers, bird watchers and photographers.",

    beauty:
      "Wide grasslands, wetlands, forests and distant Himalayan foothills create a spectacular wildlife landscape.",

    importance:
      "Kaziranga is a UNESCO World Heritage Site and an important conservation success story.",

    bestTime: "November to April",
    idealDuration: "2–3 days",

    idealFor: [
      "Wildlife lovers",
      "Photography",
      "Families",
      "Bird watchers"
    ],

    activities: [
      "Jeep safari",
      "Elephant safari",
      "Bird watching",
      "Photography"
    ],

    highlights: [
      "One-horned rhinoceros",
      "Tiger habitat",
      "Wetlands",
      "Bird diversity"
    ],

    placesToVisit: [
      "Central Range",
      "Western Range",
      "Eastern Range"
    ],

    travelTips: [
      "Book safaris early",
      "Follow wildlife guidelines",
      "Carry binoculars",
      "Avoid loud sounds"
    ],

    rating: 4.6,
    packages: 2,
    startPrice: 12999,
    averageBudget: 26000,

    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1200&q=85",
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=85"
    ],

    isPopular: false
  },

  {
    name: "Varanasi",
    location: "Varanasi",
    state: "Uttar Pradesh",
    category: "heritage",

    coordinates: {
      lat: 25.3176,
      lng: 82.9739
    },

    shortDescription:
      "Ancient ghats, Ganga Aarti and one of India's most spiritual cities.",

    description:
      "Varanasi is one of the world's oldest continuously inhabited cities and an extraordinary cultural destination. The ghats of the Ganga, ancient temples, music, food and evening aarti create an unforgettable atmosphere.",

    whyVisit:
      "For travellers interested in spirituality, culture, history and photography.",

    beauty:
      "The Ganga, historic ghats, sunrise boats and evening lamps create an iconic visual experience.",

    importance:
      "Varanasi is one of India's most important spiritual and cultural centres.",

    bestTime: "October to March",
    idealDuration: "2–3 days",

    idealFor: [
      "Culture lovers",
      "Spiritual travel",
      "Photography",
      "History lovers"
    ],

    activities: [
      "Boat ride",
      "Ganga Aarti",
      "Heritage walk",
      "Temple visits",
      "Food tour"
    ],

    highlights: [
      "Dashashwamedh Ghat",
      "Ganga Aarti",
      "Sunrise boat ride",
      "Kashi Vishwanath"
    ],

    placesToVisit: [
      "Dashashwamedh Ghat",
      "Assi Ghat",
      "Sarnath",
      "Kashi Vishwanath Temple"
    ],

    travelTips: [
      "Dress respectfully at religious sites",
      "Start boat rides early",
      "Keep belongings secure",
      "Use registered guides"
    ],

    rating: 4.6,
    packages: 3,
    startPrice: 7999,
    averageBudget: 16000,

    image:
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1200&q=85",
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85",
      "https://images.unsplash.com/photo-1533130061792-64b345e4a833?w=1200&q=85"
    ],

    isPopular: false
  },

  {
    name: "Shimla",
    location: "Shimla",
    state: "Himachal Pradesh",
    category: "honeymoon",

    coordinates: {
      lat: 31.1048,
      lng: 77.1734
    },

    shortDescription:
      "Colonial charm, mountain views and romantic Himalayan escapes.",

    description:
      "Shimla is a classic Himalayan hill station known for colonial architecture, mountain scenery, pleasant weather and romantic walks. It is especially popular with couples and families.",

    whyVisit:
      "A comfortable Himalayan destination for couples and families.",

    beauty:
      "Pine-covered hills, snow in winter, colonial buildings and scenic viewpoints define Shimla.",

    importance:
      "Shimla has significant colonial history and remains one of India's best-known hill stations.",

    bestTime: "March to June and December to February",
    idealDuration: "3–4 days",

    idealFor: [
      "Couples",
      "Families",
      "Honeymoon",
      "Mountain lovers"
    ],

    activities: [
      "Mountain walks",
      "Shopping",
      "Photography",
      "Snow activities",
      "Sightseeing"
    ],

    highlights: [
      "Mall Road",
      "The Ridge",
      "Jakhoo Temple",
      "Kufri"
    ],

    placesToVisit: [
      "Mall Road",
      "Kufri",
      "Jakhoo Temple",
      "Christ Church"
    ],

    travelTips: [
      "Carry warm clothes in winter",
      "Wear comfortable shoes",
      "Book hotels early during snow season",
      "Check weather before travelling"
    ],

    rating: 4.6,
    packages: 4,
    startPrice: 10999,
    averageBudget: 22000,

    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200&q=85",
      "https://images.unsplash.com/photo-1518002054494-3a6f94352e9a?w=1200&q=85",
      "https://images.unsplash.com/photo-1486911278844-a81c5267e227?w=1200&q=85"
    ],

    isPopular: false
  },

  {
    name: "Darjeeling",
    location: "Darjeeling",
    state: "West Bengal",
    category: "honeymoon",

    coordinates: {
      lat: 27.041,
      lng: 88.2663
    },

    shortDescription:
      "Tea gardens, Himalayan views and the iconic toy train.",

    description:
      "Darjeeling is a charming Himalayan hill station famous for tea gardens, colonial heritage, mountain views and the Darjeeling Himalayan Railway. On clear mornings, Kanchenjunga dominates the skyline.",

    whyVisit:
      "Ideal for couples, families, tea lovers and mountain photographers.",

    beauty:
      "Rolling tea gardens, misty mountains, colourful monasteries and Himalayan sunrise views create a magical atmosphere.",

    importance:
      "Darjeeling is internationally recognised for its tea and the UNESCO-listed Himalayan Railway.",

    bestTime: "March to May and October to December",
    idealDuration: "3–4 days",

    idealFor: [
      "Couples",
      "Tea lovers",
      "Families",
      "Photography"
    ],

    activities: [
      "Toy train ride",
      "Tea garden tour",
      "Sunrise viewing",
      "Monastery visits",
      "Photography"
    ],

    highlights: [
      "Tiger Hill",
      "Tea gardens",
      "Toy Train",
      "Kanchenjunga views"
    ],

    placesToVisit: [
      "Tiger Hill",
      "Batasia Loop",
      "Darjeeling Mall",
      "Peace Pagoda"
    ],

    travelTips: [
      "Carry warm layers",
      "Start for Tiger Hill early",
      "Try Darjeeling tea",
      "Book toy train tickets ahead"
    ],

    rating: 4.6,
    packages: 3,
    startPrice: 9999,
    averageBudget: 20000,

    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&q=85",
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200&q=85",
      "https://images.unsplash.com/photo-1518002054494-3a6f94352e9a?w=1200&q=85"
    ],

    isPopular: false
  },

  {
    name: "Varkala",
    location: "Varkala",
    state: "Kerala",
    category: "beach",

    coordinates: {
      lat: 8.7379,
      lng: 76.7163
    },

    shortDescription:
      "Cliff-top beaches, sunsets and a relaxed coastal atmosphere.",

    description:
      "Varkala is famous for its dramatic red cliffs overlooking the Arabian Sea. The destination combines beautiful beaches, wellness experiences, cafes and peaceful coastal scenery.",

    whyVisit:
      "A great choice for couples, backpackers and travellers seeking a relaxed beach escape.",

    beauty:
      "Golden sunsets, red cliffs, blue sea and palm-lined beaches make Varkala visually distinctive.",

    importance:
      "Varkala is both a coastal tourism destination and an important pilgrimage location.",

    bestTime: "October to March",
    idealDuration: "2–3 days",

    idealFor: [
      "Couples",
      "Backpackers",
      "Beach lovers",
      "Wellness travellers"
    ],

    activities: [
      "Beach walks",
      "Surfing",
      "Yoga",
      "Ayurveda",
      "Cafe hopping"
    ],

    highlights: [
      "Varkala Cliff",
      "Papanasam Beach",
      "Sunset views",
      "Beach cafes"
    ],

    placesToVisit: [
      "Varkala Cliff",
      "Papanasam Beach",
      "Janardhana Swamy Temple"
    ],

    travelTips: [
      "Be careful near cliff edges",
      "Use reef-safe sunscreen",
      "Try local seafood",
      "Check sea conditions before swimming"
    ],

    rating: 4.5,
    packages: 2,
    startPrice: 9999,
    averageBudget: 20000,

    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85",
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200&q=85",
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=85"
    ],

    isPopular: false
  },

  {
    name: "Sundarbans",
    location: "South 24 Parganas",
    state: "West Bengal",
    category: "nature",

    coordinates: {
      lat: 21.9497,
      lng: 89.1833
    },

    shortDescription:
      "Mangrove forests, tidal waterways and rare wildlife.",

    description:
      "The Sundarbans is a vast mangrove ecosystem shaped by rivers and tides. It is famous for its rich wildlife, unique landscape and the Royal Bengal tiger.",

    whyVisit:
      "For travellers who enjoy wildlife, nature photography and unusual ecosystems.",

    beauty:
      "Mangrove forests, winding waterways, tidal landscapes and rich biodiversity create a dramatic environment.",

    importance:
      "The Sundarbans is a UNESCO World Heritage ecosystem and a crucial coastal biodiversity region.",

    bestTime: "November to February",
    idealDuration: "2–4 days",

    idealFor: [
      "Wildlife lovers",
      "Nature lovers",
      "Photography",
      "Adventure"
    ],

    activities: [
      "Boat safari",
      "Bird watching",
      "Nature walks",
      "Photography"
    ],

    highlights: [
      "Mangrove forests",
      "Boat safari",
      "Royal Bengal Tiger",
      "Birdlife"
    ],

    placesToVisit: [
      "Gosaba",
      "Sajnekhali",
      "Sudhanyakhali",
      "Dobanki"
    ],

    travelTips: [
      "Use authorised guides",
      "Follow wildlife rules",
      "Carry mosquito repellent",
      "Avoid plastic waste"
    ],

    rating: 4.5,
    packages: 2,
    startPrice: 11999,
    averageBudget: 24000,

    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1200&q=85",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=85",
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85"
    ],

    isPopular: false
  },

  {
    name: "Khajuraho",
    location: "Khajuraho",
    state: "Madhya Pradesh",
    category: "heritage",

    coordinates: {
      lat: 24.8318,
      lng: 79.9199
    },

    shortDescription:
      "UNESCO-listed temples famous for extraordinary stone carvings.",

    description:
      "Khajuraho is home to a remarkable group of medieval Hindu and Jain temples decorated with intricate sculptures and architectural details. The temples are one of India's most important heritage attractions.",

    whyVisit:
      "Perfect for architecture, history and photography enthusiasts.",

    beauty:
      "Detailed sandstone carvings, temple towers and landscaped surroundings create an impressive heritage experience.",

    importance:
      "The Khajuraho Group of Monuments is a UNESCO World Heritage Site and an important example of Indian temple architecture.",

    bestTime: "October to March",
    idealDuration: "1–2 days",

    idealFor: [
      "History lovers",
      "Architecture",
      "Photography",
      "Culture"
    ],

    activities: [
      "Temple tours",
      "Photography",
      "Light and sound show",
      "Heritage walks"
    ],

    highlights: [
      "Western Group of Temples",
      "Kandariya Mahadeva Temple",
      "Temple carvings",
      "Light and sound show"
    ],

    placesToVisit: [
      "Western Group",
      "Eastern Group",
      "Southern Group",
      "Raneh Falls"
    ],

    travelTips: [
      "Hire an authorised guide",
      "Visit early morning",
      "Wear comfortable footwear",
      "Respect the heritage site"
    ],

    rating: 4.5,
    packages: 2,
    startPrice: 8499,
    averageBudget: 17000,

    image:
      "https://images.unsplash.com/photo-1600100397608-f010f0a5f3e0?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1600100397608-f010f0a5f3e0?w=1200&q=85",
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1200&q=85",
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85"
    ],

    isPopular: false
  },

  {
    name: "Ooty",
    location: "Ooty",
    state: "Tamil Nadu",
    category: "honeymoon",

    coordinates: {
      lat: 11.4064,
      lng: 76.6932
    },

    shortDescription:
      "Misty Nilgiri hills, gardens and the famous toy train.",

    description:
      "Ooty is a beautiful hill station in the Nilgiris known for its cool climate, tea estates, gardens and scenic mountain railway. It is a popular destination for couples and families.",

    whyVisit:
      "A relaxing hill destination with pleasant weather and plenty of scenic spots.",

    beauty:
      "Rolling green hills, tea gardens, misty roads and colourful gardens create a peaceful atmosphere.",

    importance:
      "Ooty is one of South India's most established hill stations and an important Nilgiri tourism destination.",

    bestTime: "October to June",
    idealDuration: "2–4 days",

    idealFor: [
      "Couples",
      "Families",
      "Honeymoon",
      "Nature lovers"
    ],

    activities: [
      "Toy train ride",
      "Boating",
      "Tea estate tours",
      "Trekking",
      "Photography"
    ],

    highlights: [
      "Nilgiri Toy Train",
      "Ooty Lake",
      "Botanical Garden",
      "Tea estates"
    ],

    placesToVisit: [
      "Ooty Lake",
      "Botanical Garden",
      "Doddabetta Peak",
      "Coonoor"
    ],

    travelTips: [
      "Carry a light jacket",
      "Book toy train tickets early",
      "Try Nilgiri tea",
      "Carry comfortable walking shoes"
    ],

    rating: 4.5,
    packages: 3,
    startPrice: 8999,
    averageBudget: 18000,

    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=85",

    gallery: [
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=85",
      "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=1200&q=85",
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&q=85"
    ],

    isPopular: false
  }
];

// =====================================================
// SEED / UPDATE
// =====================================================

const seedDestinations = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ MongoDB Connected");

    for (const destination of destinations) {
      await Destination.findOneAndUpdate(
        {
          name: destination.name
        },
        {
          $set: destination
        },
        {
          upsert: true,
          new: true,
          runValidators: true
        }
      );

      console.log(`✅ Updated: ${destination.name}`);
    }

    console.log(
      `\n🎉 ${destinations.length} destinations updated successfully!`
    );

    process.exit(0);
  } catch (error) {
    console.error("❌ Seed error:", error);
    process.exit(1);
  }
};

seedDestinations();