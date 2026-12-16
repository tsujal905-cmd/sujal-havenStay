export const MOCK_PROPERTIES = [
  {
    id: "haven-01",
    title: "Villa Miramare • Cliffside Infinity Pool & Capri Views",
    tagline: "Panoramic Mediterranean sanctuary perched high above the Tyrrhenian Sea",
    category: "beachfront",
    type: "Villa",
    badge: "Guest Favorite",
    isSuperhost: true,
    price: 680,
    originalPrice: 750,
    cleaningFee: 150,
    guests: 8,
    bedrooms: 4,
    beds: 5,
    baths: 4.5,
    location: {
      city: "Positano",
      region: "Amalfi Coast",
      country: "Italy",
      displayAddress: "Via Cristoforo Colombo, Positano, Italy",
      lat: 40.6281,
      lng: 14.4850
    },
    rating: 4.98,
    reviewCount: 164,
    ratingsBreakdown: {
      cleanliness: 5.0,
      accuracy: 4.9,
      communication: 5.0,
      location: 5.0,
      checkIn: 4.9,
      value: 4.9
    },
    images: [
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507038772120-7fff76f79d74?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80"
    ],
    host: {
      name: "Matteo & Sofia",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      superhost: true,
      yearsHosting: 6,
      responseTime: "within an hour",
      responseRate: "100%",
      isIdentityVerified: true,
      reviewsCount: 412,
      bio: "Born and raised along the Amalfi coast. We take immense pride in sharing our family heritage, local culinary secrets, and private boat charters with guests from around the globe."
    },
    highlights: [
      { title: "Rare Panoramic Vista", subtitle: "Ranked in the top 1% of Amalfi coast homes for sunset views.", icon: "Sun" },
      { title: "Private Infinity Heated Pool", subtitle: "Overlooking the turquoise bay with hydromassage jets.", icon: "Waves" },
      { title: "Self check-in with Smart Keypad", subtitle: "Easy keyless entry accompanied by personal concierge onboarding.", icon: "Key" }
    ],
    description: "Villa Miramare represents the pinnacle of Amalfi luxury. Masterfully sculpted into the sheer limestone cliffs above Positano, this breathtaking estate seamlessly blends classical Mediterranean charm with ultra-contemporary Italian design.\n\nWake up to boundless horizons of cerulean blue, unwind on multi-tiered sun terraces wrapped in bougainvillea, and sip Limoncello as yachts sail into the sunset. The expansive chef's kitchen, limestone bathrooms with rain showers, and direct funicular access provide unrivaled comfort.",
    sleepingArrangements: [
      { room: "Primary Suite", type: "1 King bed • En-suite bath & private terrace", icon: "BedDouble" },
      { room: "Capri Bedroom", type: "1 King bed • Sea view balcony", icon: "BedDouble" },
      { room: "Citrus Guest Room", type: "1 Queen bed • Garden view", icon: "BedDouble" },
      { room: "Twin Suite", type: "2 Single beds • Mountain view", icon: "Bed" }
    ],
    amenities: [
      "ocean-view", "pool", "hot-tub", "wifi", "ac", "kitchen", "coffee-maker",
      "wine-fridge", "patio", "sun-loungers", "bbq", "washer", "dryer", "ev-charger",
      "free-parking", "workspace", "self-checkin", "security-cameras"
    ],
    reviews: [
      {
        id: "r1",
        name: "Elena Rostova",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
        date: "October 2025",
        rating: 5,
        comment: "An absolute dream come true. The infinity pool at sunset is unmatched. Matteo arranged a private chef for my husband's 40th birthday that we will never forget."
      },
      {
        id: "r2",
        name: "David Chen",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80",
        date: "September 2025",
        rating: 5,
        comment: "Flawless communication, pristine cleanliness, and the views are 10x better in person than the photos can ever convey. 10/10 stay."
      },
      {
        id: "r3",
        name: "Charlotte Dubois",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80",
        date: "August 2025",
        rating: 5,
        comment: "The villa exceeded every expectation. Spotless interior, high-speed WiFi for my remote work days, and very peaceful neighborhood."
      }
    ],
    houseRules: {
      checkIn: "3:00 PM - 9:00 PM",
      checkOut: "10:30 AM",
      petsAllowed: false,
      smokingAllowed: false,
      partiesAllowed: false,
      quietHours: "10:00 PM - 8:00 AM"
    }
  },
  {
    id: "haven-02",
    title: "The Glass Chalet • Matterhorn Peak Views & Private Spa",
    tagline: "Ultra-modern Alpine sanctuary with ski-in/ski-out access and cedar sauna",
    category: "ski-in-out",
    type: "Chalet",
    badge: "Superhost",
    isSuperhost: true,
    price: 890,
    originalPrice: 950,
    cleaningFee: 200,
    guests: 10,
    bedrooms: 5,
    beds: 6,
    baths: 5,
    location: {
      city: "Zermatt",
      region: "Valais",
      country: "Switzerland",
      displayAddress: "Winkelmatten, Zermatt, Switzerland",
      lat: 45.9765,
      lng: 7.7491
    },
    rating: 4.99,
    reviewCount: 98,
    ratingsBreakdown: {
      cleanliness: 5.0,
      accuracy: 5.0,
      communication: 5.0,
      location: 4.9,
      checkIn: 5.0,
      value: 4.9
    },
    images: [
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80"
    ],
    host: {
      name: "Hanspeter & Christine",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      superhost: true,
      yearsHosting: 8,
      responseTime: "within an hour",
      responseRate: "100%",
      isIdentityVerified: true,
      reviewsCount: 320,
      bio: "Alpine ski instructors and architects passionate about sustainable timber design and unforgettable winter adventures."
    },
    highlights: [
      { title: "Ski-in / Ski-out", subtitle: "Direct access onto the Sunnegga downhill piste.", icon: "Snowflake" },
      { title: "Private Wellness Spa", subtitle: "Finnish sauna, outdoor Jacuzzi, and cedar cold plunge.", icon: "Flame" },
      { title: "Matterhorn Unobstructed Views", subtitle: "Floor-to-ceiling triple-glazed glass framing the iconic peak.", icon: "Mountain" }
    ],
    description: "Nestled in the quiet hamlet of Winkelmatten, The Glass Chalet is an architectural masterpiece crafted from local larch wood and split stone. After an exhilarating day carving fresh powder on the glacier, ski straight to your heated ski locker and immerse yourself in the steaming outdoor cedar hot tub facing the illuminated Matterhorn.",
    sleepingArrangements: [
      { room: "Matterhorn Suite", type: "1 King bed • Fireplace & spa bath", icon: "BedDouble" },
      { room: "Alpine Room 1", type: "1 King bed • Balcony", icon: "BedDouble" },
      { room: "Alpine Room 2", type: "1 Queen bed • Mountain view", icon: "BedDouble" },
      { room: "Chalet Loft", type: "1 Queen bed + 2 Singles", icon: "Bed" }
    ],
    amenities: [
      "mountain-view", "hot-tub", "sauna", "fireplace", "wifi", "ac", "heating",
      "kitchen", "coffee-maker", "wine-fridge", "patio", "fire-pit", "sound-system",
      "washer", "dryer", "free-parking", "workspace", "self-checkin", "tv"
    ],
    reviews: [
      {
        id: "r4",
        name: "Marcus Vance",
        avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80",
        date: "January 2026",
        rating: 5,
        comment: "Unbelievable experience! Skiing right up to the back patio, heading into the sauna, and sipping mulled wine while watching the snow fall on the Matterhorn."
      }
    ],
    houseRules: {
      checkIn: "4:00 PM - 10:00 PM",
      checkOut: "10:00 AM",
      petsAllowed: true,
      smokingAllowed: false,
      partiesAllowed: false,
      quietHours: "10:00 PM - 7:00 AM"
    }
  },
  {
    id: "haven-03",
    title: "Bamboo Haven Villa • Jungle Riverfront & Infinity Pool",
    tagline: "Eco-luxe organic bamboo estate nestled in the mystical valley of Ubud",
    category: "treehouses",
    type: "Treehouse",
    badge: "Rare Find",
    isSuperhost: true,
    price: 340,
    originalPrice: 380,
    cleaningFee: 60,
    guests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 2,
    location: {
      city: "Ubud",
      region: "Bali",
      country: "Indonesia",
      displayAddress: "Sayan Ridge, Ubud, Bali, Indonesia",
      lat: -8.5069,
      lng: 115.2625
    },
    rating: 4.96,
    reviewCount: 215,
    ratingsBreakdown: {
      cleanliness: 4.9,
      accuracy: 5.0,
      communication: 5.0,
      location: 4.9,
      checkIn: 5.0,
      value: 5.0
    },
    images: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80"
    ],
    host: {
      name: "Wayan & Ketut",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      superhost: true,
      yearsHosting: 5,
      responseTime: "within a few minutes",
      responseRate: "100%",
      isIdentityVerified: true,
      reviewsCount: 540,
      bio: "Local Balinese artisans and eco-designers dedicated to preserving the natural sacred beauty of Bali's rainforests."
    },
    highlights: [
      { title: "Architectural Marvel", subtitle: "Curved 100% sustainable bamboo design featured in design digests.", icon: "TreePine" },
      { title: "Daily Floating Breakfast", subtitle: "Complimentary chef-prepared tropical breakfast in your private pool.", icon: "Utensils" },
      { title: "River Soundscape", subtitle: "Relax to the soothing sounds of the sacred Ayung River flowing below.", icon: "Waves" }
    ],
    description: "Immerse yourself in Bali's lush tropical canopy. Bamboo Haven is an open-concept sanctuary handcrafted entirely from sustainably harvested giant bamboo. Watch butterflies drift through your living pavilion, dip into the curved slate infinity pool, and experience true mindfulness surrounded by wild palms.",
    sleepingArrangements: [
      { room: "Canopy Master Suite", type: "1 King bed • Open-air river view & copper tub", icon: "BedDouble" },
      { room: "Jungle Guest Room", type: "1 Queen bed • Outdoor rainfall shower", icon: "BedDouble" }
    ],
    amenities: [
      "forest-view", "pool", "outdoor-shower", "bathtub", "wifi", "ac", "coffee-maker",
      "dining-table", "patio", "sun-loungers", "sound-system", "free-parking",
      "workspace", "self-checkin", "security-cameras"
    ],
    reviews: [
      {
        id: "r5",
        name: "Jessica Miller",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
        date: "December 2025",
        rating: 5,
        comment: "Pure magic. The floating breakfast in the morning with mist rising off the jungle is something I will cherish forever. Ketut is the most gracious host!"
      }
    ],
    houseRules: {
      checkIn: "2:00 PM - 8:00 PM",
      checkOut: "11:00 AM",
      petsAllowed: false,
      smokingAllowed: false,
      partiesAllowed: false,
      quietHours: "9:00 PM - 7:00 AM"
    }
  },
  {
    id: "haven-04",
    title: "The Malibu Wave House • Private Beach & Oceanfront Deck",
    tagline: "Iconic mid-century beach house suspended directly over the Pacific surf",
    category: "beachfront",
    type: "House",
    badge: "Top 5%",
    isSuperhost: true,
    price: 920,
    originalPrice: 1050,
    cleaningFee: 220,
    guests: 6,
    bedrooms: 3,
    beds: 4,
    baths: 3,
    location: {
      city: "Malibu",
      region: "California",
      country: "United States",
      displayAddress: "Pacific Coast Highway, Malibu, CA, USA",
      lat: 34.0259,
      lng: -118.7798
    },
    rating: 4.97,
    reviewCount: 188,
    ratingsBreakdown: {
      cleanliness: 4.9,
      accuracy: 5.0,
      communication: 5.0,
      location: 5.0,
      checkIn: 5.0,
      value: 4.8
    },
    images: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80"
    ],
    host: {
      name: "Brooke & Austin",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80",
      superhost: true,
      yearsHosting: 7,
      responseTime: "within an hour",
      responseRate: "99%",
      isIdentityVerified: true,
      reviewsCount: 290,
      bio: "Lifelong California surfers and interior designers who love curating coastal sanctuaries where dolphins swim past your breakfast table."
    },
    highlights: [
      { title: "Direct Beach Stairs", subtitle: "Step directly onto the sand from your private cantilevered sundeck.", icon: "Waves" },
      { title: "Dolphin & Whale Watching", subtitle: "Frequent sightings right from the floor-to-ceiling living room windows.", icon: "Eye" },
      { title: "Surfboards & Kayaks Included", subtitle: "Complimentary quiver of boards and wetsuits for guest use.", icon: "Ship" }
    ],
    description: "Feel the rhythmic pulse of the Pacific at this legendary Malibu retreat. Floating directly above the high-tide line, every single room boasts sweeping 180-degree ocean views from Point Dume to the Santa Monica Pier. Enjoy sunsets over the waves, custom marble kitchen counters, and al fresco dinners by the fire pit under starlit skies.",
    sleepingArrangements: [
      { room: "Ocean Master Suite", type: "1 King bed • Ocean panorama & soaking tub", icon: "BedDouble" },
      { room: "Sunset Bedroom", type: "1 King bed • Private balcony", icon: "BedDouble" },
      { room: "Coastal Loft", type: "2 Queen beds • Skylights", icon: "Bed" }
    ],
    amenities: [
      "ocean-view", "hot-tub", "wifi", "ac", "fireplace", "kitchen", "coffee-maker",
      "wine-fridge", "bbq", "patio", "kayaks", "bikes", "washer", "dryer",
      "free-parking", "ev-charger", "workspace", "self-checkin", "pet-friendly"
    ],
    reviews: [
      {
        id: "r6",
        name: "Samuel Sterling",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
        date: "February 2026",
        rating: 5,
        comment: "Watching pods of dolphins jump in the morning while drinking espresso on the deck was an unforgettable highlight of our year."
      }
    ],
    houseRules: {
      checkIn: "4:00 PM - 10:00 PM",
      checkOut: "11:00 AM",
      petsAllowed: true,
      smokingAllowed: false,
      partiesAllowed: false,
      quietHours: "10:00 PM - 8:00 AM"
    }
  },
  {
    id: "haven-05",
    title: "Machiya Tsuki • Historic Kyoto Townhouse with Zen Garden",
    tagline: "Restored 120-year-old traditional wooden townhouse in historic Gion district",
    category: "iconic-cities",
    type: "House",
    badge: "Guest Favorite",
    isSuperhost: true,
    price: 420,
    originalPrice: 460,
    cleaningFee: 90,
    guests: 5,
    bedrooms: 2,
    beds: 4,
    baths: 1.5,
    location: {
      city: "Kyoto",
      region: "Kansai",
      country: "Japan",
      displayAddress: "Gion Minamigawa, Higashiyama, Kyoto, Japan",
      lat: 35.0037,
      lng: 135.7772
    },
    rating: 4.99,
    reviewCount: 310,
    ratingsBreakdown: {
      cleanliness: 5.0,
      accuracy: 5.0,
      communication: 5.0,
      location: 5.0,
      checkIn: 5.0,
      value: 4.9
    },
    images: [
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80"
    ],
    host: {
      name: "Kenji & Yoko",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      superhost: true,
      yearsHosting: 9,
      responseTime: "within an hour",
      responseRate: "100%",
      isIdentityVerified: true,
      reviewsCount: 780,
      bio: "Kyoto tea ceremony masters and preservationists of historic machiya heritage architecture."
    },
    highlights: [
      { title: "Private Hinoki Cypress Tub", subtitle: "Handcrafted aromatic cypress onsen bath overlooking private moss rock garden.", icon: "Bath" },
      { title: "Tatami & Modern Luxury", subtitle: "Authentic tatami mats paired with radiant underfloor heating and Simmons bedding.", icon: "Sparkles" },
      { title: "Prime Gion Location", subtitle: "Nestled on a cobblestone alley steps away from historic shrines and Michelin dining.", icon: "Compass" }
    ],
    description: "Step through the noren curtains into a peaceful oasis of timeless Japanese serenity. Machiya Tsuki has been painstakingly restored using cedar beams, shoji sliding screens, and fine clay walls, while discreetly equipped with cutting-edge smart climate controls and fiber broadband.",
    sleepingArrangements: [
      { room: "Traditional Tatami Suite", type: "2 Authentic Japanese Futons • Garden view", icon: "Bed" },
      { room: "Western Bedroom", type: "1 Queen Simmons bed", icon: "BedDouble" }
    ],
    amenities: [
      "bathtub", "wifi", "ac", "heating", "kitchen", "coffee-maker", "patio",
      "sound-system", "washer", "dryer", "workspace", "self-checkin", "security-cameras"
    ],
    reviews: [
      {
        id: "r7",
        name: "Liam O'Connor",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80",
        date: "November 2025",
        rating: 5,
        comment: "Staying here was the highlight of our entire trip to Japan. The scent of the cedar bath after walking around Kyoto temples is pure bliss."
      }
    ],
    houseRules: {
      checkIn: "3:00 PM - 9:00 PM",
      checkOut: "11:00 AM",
      petsAllowed: false,
      smokingAllowed: false,
      partiesAllowed: false,
      quietHours: "9:00 PM - 8:00 AM"
    }
  },
  {
    id: "haven-06",
    title: "Oia Cliffside Cave Villa • Private Caldera Plunge Pool",
    tagline: "Whitewashed Aegean cave house suspended above the azure volcanic crater",
    category: "mansions",
    type: "Villa",
    badge: "Superhost",
    isSuperhost: true,
    price: 760,
    originalPrice: 820,
    cleaningFee: 140,
    guests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 2,
    location: {
      city: "Oia",
      region: "Santorini",
      country: "Greece",
      displayAddress: "Oia Caldera Walkway, Santorini, Greece",
      lat: 36.4618,
      lng: 25.3753
    },
    rating: 4.97,
    reviewCount: 240,
    ratingsBreakdown: {
      cleanliness: 5.0,
      accuracy: 5.0,
      communication: 5.0,
      location: 5.0,
      checkIn: 4.9,
      value: 4.8
    },
    images: [
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?auto=format&fit=crop&w=800&q=80"
    ],
    host: {
      name: "Nikolaos & Eleni",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      superhost: true,
      yearsHosting: 8,
      responseTime: "within an hour",
      responseRate: "100%",
      isIdentityVerified: true,
      reviewsCount: 610,
      bio: "Local Santorini natives passionate about Greek hospitality, wine tastings, and secret sunset vantage points away from the crowds."
    },
    highlights: [
      { title: "Heated Caldera Plunge Pool", subtitle: "Carved into the volcanic stone terrace facing the Aegean Sea.", icon: "Waves" },
      { title: "World's Best Sunset View", subtitle: "Direct unobstructed vantage of the famous Oia sunset from your private sunbed.", icon: "Sun" },
      { title: "Luggage Porter Service", subtitle: "Complimentary bellboy luggage service from taxi drop-off to the villa door.", icon: "Sparkles" }
    ],
    description: "Carved directly into the volcanic cliffs of Oia, this cave villa combines traditional Cycladic vaulted architecture with refined minimalist luxury. Relax in the heated cave plunge pool, enjoy fresh Greek yogurt and honey delivered to your terrace every morning, and gaze across the breathtaking Aegean caldera.",
    sleepingArrangements: [
      { room: "Caldera Cave Suite", type: "1 King bed • En-suite stone bath", icon: "BedDouble" },
      { room: "Archway Room", type: "1 Queen bed • Ocean view alcove", icon: "BedDouble" }
    ],
    amenities: [
      "ocean-view", "pool", "hot-tub", "wifi", "ac", "kitchen", "coffee-maker",
      "patio", "sun-loungers", "sound-system", "washer", "workspace", "self-checkin"
    ],
    reviews: [
      {
        id: "r8",
        name: "Sophia Martinez",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
        date: "September 2025",
        rating: 5,
        comment: "The photos look too good to be true, but in reality it's even MORE breathtaking. Having breakfast on that private balcony looking at the caldera was pure heaven."
      }
    ],
    houseRules: {
      checkIn: "3:00 PM - 8:00 PM",
      checkOut: "11:00 AM",
      petsAllowed: false,
      smokingAllowed: false,
      partiesAllowed: false,
      quietHours: "10:00 PM - 8:00 AM"
    }
  },
  {
    id: "haven-07",
    title: "Nordic Glass Igloo Cabin • Aurora Borealis & Geothermal Sauna",
    tagline: "360-degree glass dome cabin deep in the snowy pine forests of Lapland",
    category: "cabins",
    type: "Cabin",
    badge: "Rare Find",
    isSuperhost: true,
    price: 520,
    originalPrice: 580,
    cleaningFee: 110,
    guests: 3,
    bedrooms: 1,
    beds: 2,
    baths: 1,
    location: {
      city: "Rovaniemi",
      region: "Lapland",
      country: "Finland",
      displayAddress: "Arctic Circle Pine Forest, Rovaniemi, Finland",
      lat: 66.5039,
      lng: 25.7294
    },
    rating: 4.98,
    reviewCount: 175,
    ratingsBreakdown: {
      cleanliness: 5.0,
      accuracy: 5.0,
      communication: 5.0,
      location: 4.9,
      checkIn: 5.0,
      value: 4.9
    },
    images: [
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80"
    ],
    host: {
      name: "Mikko & Annika",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      superhost: true,
      yearsHosting: 4,
      responseTime: "within an hour",
      responseRate: "100%",
      isIdentityVerified: true,
      reviewsCount: 220,
      bio: "Wilderness guides and northern lights photographers. We love sharing the peace and silence of the Arctic wilderness with our guests."
    },
    highlights: [
      { title: "Heated Glass Ceiling", subtitle: "Electrically heated glass prevents snow accumulation for crystal clear Aurora views.", icon: "Sparkles" },
      { title: "Aurora Alarm Notification", subtitle: "Custom smart monitor sounds gentle chimes when northern lights dance above.", icon: "Bell" },
      { title: "Private Wood-Fired Barrel Sauna", subtitle: "Authentic Finnish sauna steps from your heated cabin.", icon: "Flame" }
    ],
    description: "Sleep beneath the emerald glow of the Northern Lights in this luxury heated glass cabin. Surrounded by snow-draped pine trees, you'll experience total Arctic serenity with motorized luxury recliners, plush reindeer pelts, a wood-fired sauna, and delicious complimentary Lappish breakfast baskets.",
    sleepingArrangements: [
      { room: "Glass Dome Suite", type: "1 King Motorized Bed + 1 Single daybed", icon: "BedDouble" }
    ],
    amenities: [
      "mountain-view", "forest-view", "sauna", "fireplace", "wifi", "heating",
      "coffee-maker", "patio", "fire-pit", "free-parking", "self-checkin", "security-cameras"
    ],
    reviews: [
      {
        id: "r9",
        name: "Arthur Pendelton",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80",
        date: "January 2026",
        rating: 5,
        comment: "We saw the northern lights three nights in a row straight from bed! The heated glass worked perfectly and the sauna was heavenly after snowshoeing."
      }
    ],
    houseRules: {
      checkIn: "3:00 PM - 8:00 PM",
      checkOut: "11:00 AM",
      petsAllowed: false,
      smokingAllowed: false,
      partiesAllowed: false,
      quietHours: "10:00 PM - 8:00 AM"
    }
  },
  {
    id: "haven-08",
    title: "Casa Cenote • Jungle Oasis with Private Waterfall Lagoon",
    tagline: "Eco-chic Tulum estate featuring limestone swimming canal and rooftop yoga palapa",
    category: "tropical",
    type: "Villa",
    badge: "Guest Favorite",
    isSuperhost: true,
    price: 580,
    originalPrice: 650,
    cleaningFee: 130,
    guests: 8,
    bedrooms: 4,
    beds: 5,
    baths: 4,
    location: {
      city: "Tulum",
      region: "Quintana Roo",
      country: "Mexico",
      displayAddress: "La Veleta Jungle Estates, Tulum, Mexico",
      lat: 20.2114,
      lng: -87.4654
    },
    rating: 4.95,
    reviewCount: 158,
    ratingsBreakdown: {
      cleanliness: 4.9,
      accuracy: 5.0,
      communication: 5.0,
      location: 4.9,
      checkIn: 5.0,
      value: 4.9
    },
    images: [
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80"
    ],
    host: {
      name: "Rodrigo & Camila",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      superhost: true,
      yearsHosting: 6,
      responseTime: "within an hour",
      responseRate: "100%",
      isIdentityVerified: true,
      reviewsCount: 390,
      bio: "Architects passionate about biophilic tropical design and authentic Mayan wellness rituals."
    },
    highlights: [
      { title: "Private Cenote-Style Pool", subtitle: "Crystal clear swimming lagoon surrounded by native palms and limestone.", icon: "Waves" },
      { title: "Rooftop Stargazing Lounge", subtitle: "Plush daybeds and cocktail bar with 360-degree jungle canopy views.", icon: "Sun" },
      { title: "Complimentary Beach Cruiser Bikes", subtitle: "Quick 10-minute cycle to Tulum town and beach clubs.", icon: "Bike" }
    ],
    description: "Casa Cenote blends earthy Chukum stucco, polished concrete, and parota hardwoods into a serene jungle paradise. Enjoy outdoor rainfall showers enclosed by tropical flora, cool down in your private cenote pool, and unwind to ambient lounge tracks through the multi-zone Sonos sound system.",
    sleepingArrangements: [
      { room: "Jungle Master Suite", type: "1 King bed • Terrace & outdoor stone tub", icon: "BedDouble" },
      { room: "Canopy Bedroom", type: "1 King bed • Pool view balcony", icon: "BedDouble" },
      { room: "Palma Suite", type: "1 Queen bed • Garden patio", icon: "BedDouble" },
      { room: "Mezzanine Loft", type: "2 Queen beds", icon: "BedDouble" }
    ],
    amenities: [
      "pool", "hot-tub", "outdoor-shower", "bathtub", "wifi", "ac", "kitchen",
      "coffee-maker", "wine-fridge", "bbq", "patio", "sun-loungers", "bikes",
      "sound-system", "washer", "dryer", "free-parking", "workspace", "self-checkin",
      "pet-friendly"
    ],
    reviews: [
      {
        id: "r10",
        name: "Chloe Henderson",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
        date: "December 2025",
        rating: 5,
        comment: "This villa is pure paradise! The cenote pool feels like your own private spa resort. Camila gave us incredible dinner recommendations that made our trip."
      }
    ],
    houseRules: {
      checkIn: "3:00 PM - 9:00 PM",
      checkOut: "11:00 AM",
      petsAllowed: true,
      smokingAllowed: false,
      partiesAllowed: false,
      quietHours: "11:00 PM - 8:00 AM"
    }
  },
  {
    id: "haven-09",
    title: "Villa Bellagio • Lake Como Waterfront Estate with Private Dock",
    tagline: "Aristocratic Italian lakeside palazzo with cypress gardens and private speedboat berth",
    category: "lakefront",
    type: "Mansion",
    badge: "Top 5%",
    isSuperhost: true,
    price: 1150,
    originalPrice: 1300,
    cleaningFee: 280,
    guests: 12,
    bedrooms: 6,
    beds: 8,
    baths: 6.5,
    location: {
      city: "Bellagio",
      region: "Lake Como",
      country: "Italy",
      displayAddress: "Riva Grande, Bellagio, Lake Como, Italy",
      lat: 45.9872,
      lng: 9.2625
    },
    rating: 4.99,
    reviewCount: 112,
    ratingsBreakdown: {
      cleanliness: 5.0,
      accuracy: 5.0,
      communication: 5.0,
      location: 5.0,
      checkIn: 5.0,
      value: 4.9
    },
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80"
    ],
    host: {
      name: "Count Alessandro",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      superhost: true,
      yearsHosting: 10,
      responseTime: "within an hour",
      responseRate: "100%",
      isIdentityVerified: true,
      reviewsCount: 480,
      bio: "Custodian of historical Lombardy lakeside estates with a dedication to preserving classical grandeur and bespoke guest concierge services."
    },
    highlights: [
      { title: "Private Motorboat Dock", subtitle: "Arrive in style by water taxi and moor your rented Riva yacht.", icon: "Ship" },
      { title: "Heated Lakefront Pool", subtitle: "Infinity pool resting directly against the tranquil waters of Lake Como.", icon: "Waves" },
      { title: "Historic Frescoes & Terraces", subtitle: "Restored 19th-century ceiling frescoes, marble fireplaces, and grand chandeliers.", icon: "Crown" }
    ],
    description: "An authentic Italian fairytale on the shores of Lake Como. Villa Bellagio offers palatial grandeur combined with state-of-the-art modern comforts. Walk through manicured topiary gardens, dine under grand wisteria pergolas, and watch the ferries glide across the glistening waters.",
    sleepingArrangements: [
      { room: "Grand Royal Suite", type: "1 King bed • Frescoed ceiling & lake balcony", icon: "BedDouble" },
      { room: "Villa Belvedere Suite", type: "1 King bed • Marble bathroom with tub", icon: "BedDouble" },
      { room: "Garden View Bedroom", type: "1 King bed • Cypress garden access", icon: "BedDouble" },
      { room: "Lakeside Room", type: "2 Queen beds", icon: "BedDouble" },
      { room: "Attic Suite", type: "2 Single beds", icon: "Bed" }
    ],
    amenities: [
      "lake-view", "mountain-view", "pool", "hot-tub", "sauna", "fireplace",
      "wifi", "ac", "kitchen", "coffee-maker", "wine-fridge", "dining-table",
      "bbq", "patio", "kayaks", "gym", "sound-system", "washer", "dryer",
      "free-parking", "ev-charger", "workspace", "self-checkin"
    ],
    reviews: [
      {
        id: "r11",
        name: "Lord Jonathan Sterling",
        avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80",
        date: "August 2025",
        rating: 5,
        comment: "Spectacular in every single dimension. The private dock made touring Villa del Balbianello and Bellagio effortless. Exceptional staff."
      }
    ],
    houseRules: {
      checkIn: "4:00 PM - 8:00 PM",
      checkOut: "10:00 AM",
      petsAllowed: false,
      smokingAllowed: false,
      partiesAllowed: false,
      quietHours: "11:00 PM - 8:00 AM"
    }
  },
  {
    id: "haven-10",
    title: "Cotswold Honey Stone Manor • Heated Pool & English Gardens",
    tagline: "Romantic 17th-century stone manor with wood-burning stoves and rose gardens",
    category: "countryside",
    type: "House",
    badge: "Superhost",
    isSuperhost: true,
    price: 490,
    originalPrice: 540,
    cleaningFee: 120,
    guests: 8,
    bedrooms: 4,
    beds: 5,
    baths: 3.5,
    location: {
      city: "Chipping Campden",
      region: "Cotswolds",
      country: "United Kingdom",
      displayAddress: "Church Street, Chipping Campden, Cotswolds, UK",
      lat: 52.0515,
      lng: -1.7766
    },
    rating: 4.96,
    reviewCount: 142,
    ratingsBreakdown: {
      cleanliness: 4.9,
      accuracy: 5.0,
      communication: 5.0,
      location: 5.0,
      checkIn: 5.0,
      value: 4.8
    },
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80"
    ],
    host: {
      name: "Henry & Beatrice",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      superhost: true,
      yearsHosting: 7,
      responseTime: "within an hour",
      responseRate: "100%",
      isIdentityVerified: true,
      reviewsCount: 310,
      bio: "English country enthusiasts with a love for heritage restoration, afternoon tea, and scenic rambles across the Cotswolds hills."
    },
    highlights: [
      { title: "Historic Character", subtitle: "Exposed oak beams, flagstone floors, and inglenook fireplaces.", icon: "Flame" },
      { title: "English Country Garden", subtitle: "Two acres of manicured lawns, lavender borders, and heated pool.", icon: "Flower2" },
      { title: "Walk to Award-Winning Pubs", subtitle: "5-minute stroll to historic thatched inns and farm-to-table dining.", icon: "Coffee" }
    ],
    description: "Escape to the idyllic English countryside in this gorgeous golden limestone manor. Featuring an Aga cooker, clawfoot cast iron soaking tubs, roaring fireplaces, and a heated outdoor pool, this home provides the quintessential cozy British luxury experience.",
    sleepingArrangements: [
      { room: "Master Bedroom", type: "1 Super King Four-Poster Bed", icon: "BedDouble" },
      { room: "Lavender Room", type: "1 King bed • Garden view", icon: "BedDouble" },
      { room: "Oak Beam Suite", type: "1 Queen bed", icon: "BedDouble" },
      { room: "Coach House Twin", type: "2 Single beds", icon: "Bed" }
    ],
    amenities: [
      "forest-view", "pool", "bathtub", "fireplace", "wifi", "heating",
      "kitchen", "coffee-maker", "dining-table", "bbq", "patio", "sound-system",
      "washer", "dryer", "free-parking", "workspace", "self-checkin", "pet-friendly"
    ],
    reviews: [
      {
        id: "r12",
        name: "Victoria Higgins",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
        date: "October 2025",
        rating: 5,
        comment: "Straight out of The Holiday movie! The fireplace in the evening with a glass of wine was heavenly. Spotlessly clean and wonderfully comfortable beds."
      }
    ],
    houseRules: {
      checkIn: "3:00 PM - 9:00 PM",
      checkOut: "11:00 AM",
      petsAllowed: true,
      smokingAllowed: false,
      partiesAllowed: false,
      quietHours: "10:30 PM - 7:30 AM"
    }
  },
  {
    id: "haven-11",
    title: "The Glass House Maui • Ocean Panorama & Lava Rock Pool",
    tagline: "Modern tropical villa on Maui's secluded coast with private whale watching deck",
    category: "beachfront",
    type: "Villa",
    badge: "Guest Favorite",
    isSuperhost: true,
    price: 850,
    originalPrice: 940,
    cleaningFee: 200,
    guests: 6,
    bedrooms: 3,
    beds: 3,
    baths: 3.5,
    location: {
      city: "Wailea",
      region: "Maui, Hawaii",
      country: "United States",
      displayAddress: "Wailea Alanui Dr, Maui, HI, USA",
      lat: 20.6899,
      lng: -156.4421
    },
    rating: 4.98,
    reviewCount: 168,
    ratingsBreakdown: {
      cleanliness: 5.0,
      accuracy: 5.0,
      communication: 5.0,
      location: 5.0,
      checkIn: 4.9,
      value: 4.9
    },
    images: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"
    ],
    host: {
      name: "Keanu & Leilani",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      superhost: true,
      yearsHosting: 6,
      responseTime: "within an hour",
      responseRate: "100%",
      isIdentityVerified: true,
      reviewsCount: 390,
      bio: "Hawaiian natives and marine biologists sharing the Aloha spirit with travelers from all over the world."
    },
    highlights: [
      { title: "Direct Ocean Frontage", subtitle: "Listen to waves crash on lava rock reefs and spot sea turtles.", icon: "Waves" },
      { title: "Pocket Glass Doors", subtitle: "Seamless indoor-outdoor living with motorized disappearing glass walls.", icon: "Sparkles" },
      { title: "Private Lava Rock Plunge Pool", subtitle: "Heated infinity pool looking across to the islands of Lanai and Molokini.", icon: "Sun" }
    ],
    description: "Perched above the turquoise waters of South Maui, The Glass House is a masterwork of Hawaiian contemporary architecture. Pocket glass doors disappear into the walls, blurring the boundary between indoor luxury and ocean breezes. Watch humpback whales breach from your bed and enjoy private sunset barbecues.",
    sleepingArrangements: [
      { room: "Grand Lanai Master", type: "1 California King Bed • Oceanfront bath", icon: "BedDouble" },
      { room: "Molokini Bedroom", type: "1 King bed • Private lanai", icon: "BedDouble" },
      { room: "Garden Bedroom", type: "1 Queen bed • Tropical garden view", icon: "BedDouble" }
    ],
    amenities: [
      "ocean-view", "pool", "hot-tub", "outdoor-shower", "bathtub", "wifi",
      "ac", "kitchen", "coffee-maker", "wine-fridge", "bbq", "patio",
      "sun-loungers", "kayaks", "sound-system", "washer", "dryer", "free-parking",
      "ev-charger", "workspace", "self-checkin"
    ],
    reviews: [
      {
        id: "r13",
        name: "Gregory Hayes",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80",
        date: "January 2026",
        rating: 5,
        comment: "Unmatched Hawaiian luxury! Opening the pocket doors in the morning and seeing turtles in the bay below while drinking Kona coffee was pure magic."
      }
    ],
    houseRules: {
      checkIn: "3:00 PM - 9:00 PM",
      checkOut: "11:00 AM",
      petsAllowed: false,
      smokingAllowed: false,
      partiesAllowed: false,
      quietHours: "10:00 PM - 8:00 AM"
    }
  },
  {
    id: "haven-12",
    title: "Sanctuary Treehouse • Redwoods Canopy & Cedar Hot Tub",
    tagline: "Biophilic architectural treehouse suspended 40ft high in ancient redwoods",
    category: "treehouses",
    type: "Treehouse",
    badge: "Rare Find",
    isSuperhost: true,
    price: 380,
    originalPrice: 420,
    cleaningFee: 75,
    guests: 2,
    bedrooms: 1,
    beds: 1,
    baths: 1,
    location: {
      city: "Big Sur",
      region: "California",
      country: "United States",
      displayAddress: "Highway 1 Coastal Ridge, Big Sur, CA, USA",
      lat: 36.2704,
      lng: -121.8081
    },
    rating: 4.99,
    reviewCount: 284,
    ratingsBreakdown: {
      cleanliness: 5.0,
      accuracy: 5.0,
      communication: 5.0,
      location: 5.0,
      checkIn: 5.0,
      value: 4.9
    },
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80"
    ],
    host: {
      name: "Sierra & Tyler",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      superhost: true,
      yearsHosting: 5,
      responseTime: "within an hour",
      responseRate: "100%",
      isIdentityVerified: true,
      reviewsCount: 420,
      bio: "Environmental architects and nature photographers living off the grid along the magnificent Big Sur coastline."
    },
    highlights: [
      { title: "Elevated Suspension Bridge", subtitle: "Cross a private timber suspension bridge through redwood boughs.", icon: "TreePine" },
      { title: "Cedar Soaking Tub", subtitle: "Wood-fired cedar Japanese hot tub cantilevered into the canopy.", icon: "Bath" },
      { title: "Starlink High-Speed Internet", subtitle: "Fast 250Mbps satellite connection in the heart of the wilderness.", icon: "Wifi" }
    ],
    description: "Suspended 40 feet above the forest floor among 800-year-old giant redwoods, this treehouse is the ultimate romantic escape. Unwind in the steaming cedar hot tub under starlit canopies, listen to the whisper of coastal fog through the needles, and sleep in an organic latex King bed wrapped in organic linen.",
    sleepingArrangements: [
      { room: "Canopy Loft", type: "1 King bed • 360° Forest skylights", icon: "BedDouble" }
    ],
    amenities: [
      "forest-view", "hot-tub", "outdoor-shower", "fireplace", "wifi", "heating",
      "coffee-maker", "patio", "sound-system", "free-parking", "self-checkin",
      "workspace"
    ],
    reviews: [
      {
        id: "r14",
        name: "Danielle Cox",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80",
        date: "February 2026",
        rating: 5,
        comment: "Hands down the most romantic weekend of our lives. The hot tub under the giant redwoods while listening to the distant ocean was truly unforgettable."
      }
    ],
    houseRules: {
      checkIn: "3:00 PM - 7:00 PM",
      checkOut: "11:00 AM",
      petsAllowed: false,
      smokingAllowed: false,
      partiesAllowed: false,
      quietHours: "9:00 PM - 8:00 AM"
    }
  },
  {
    id: "haven-13",
    title: "The Solstice Desert Mirror House • Joshua Tree Stargazing",
    tagline: "Mirrored minimalist sanctuary reflecting the boulder-strewn Mojave Desert",
    category: "tiny-homes",
    type: "Tiny Home",
    badge: "Rare Find",
    isSuperhost: true,
    price: 360,
    originalPrice: 400,
    cleaningFee: 70,
    guests: 2,
    bedrooms: 1,
    beds: 1,
    baths: 1,
    location: {
      city: "Joshua Tree",
      region: "California",
      country: "United States",
      displayAddress: "Pioneertown Rd, Joshua Tree, CA, USA",
      lat: 34.1347,
      lng: -116.3131
    },
    rating: 4.97,
    reviewCount: 195,
    ratingsBreakdown: {
      cleanliness: 5.0,
      accuracy: 5.0,
      communication: 5.0,
      location: 4.9,
      checkIn: 5.0,
      value: 4.9
    },
    images: [
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
    ],
    host: {
      name: "Soren & Maya",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80",
      superhost: true,
      yearsHosting: 4,
      responseTime: "within an hour",
      responseRate: "100%",
      isIdentityVerified: true,
      reviewsCount: 260,
      bio: "Sculptors and astrophotographers sharing our love for desert silence and the Milky Way."
    },
    highlights: [
      { title: "Mirrored Exterior", subtitle: "Disappears into the desert landscape while offering private 360 views inside.", icon: "Sparkles" },
      { title: "Cedar Hot Tub & Cowboy Pool", subtitle: "Soak under billions of stars in designated dark sky reserve.", icon: "Bath" },
      { title: "Outdoor Cinema Screen", subtitle: "Projector setup for desert movie nights by the propane fire pit.", icon: "Tv" }
    ],
    description: "The Solstice House is a feat of architectural reflection set on 10 private acres in the high desert. Featuring floor-to-ceiling mirrored walls, cowboy soaking pool, outdoor shower, and a high-end telescoping stargazing deck.",
    sleepingArrangements: [
      { room: "Desert Master", type: "1 King Tuft & Needle Bed", icon: "BedDouble" }
    ],
    amenities: [
      "mountain-view", "hot-tub", "pool", "outdoor-shower", "fireplace", "wifi",
      "ac", "heating", "coffee-maker", "patio", "fire-pit", "sound-system",
      "free-parking", "workspace", "self-checkin", "pet-friendly"
    ],
    reviews: [
      {
        id: "r15",
        name: "Travis Barker",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
        date: "November 2025",
        rating: 5,
        comment: "Watching shooting stars from the hot tub was one of the most serene experiences of my life. Modern, clean, and completely secluded."
      }
    ],
    houseRules: {
      checkIn: "3:00 PM - 8:00 PM",
      checkOut: "11:00 AM",
      petsAllowed: true,
      smokingAllowed: false,
      partiesAllowed: false,
      quietHours: "10:00 PM - 8:00 AM"
    }
  },
  {
    id: "haven-14",
    title: "Château de la Côte • French Riviera Infinity Pool & Vineyard",
    tagline: "Stately 18th-century Provencal bastide overlooking the Bay of Cannes",
    category: "luxe",
    type: "Mansion",
    badge: "Top 5%",
    isSuperhost: true,
    price: 1450,
    originalPrice: 1600,
    cleaningFee: 350,
    guests: 14,
    bedrooms: 7,
    beds: 9,
    baths: 7.5,
    location: {
      city: "Mougins",
      region: "Côte d'Azur",
      country: "France",
      displayAddress: "Chemin des Collines, Mougins, France",
      lat: 43.6008,
      lng: 6.9961
    },
    rating: 4.99,
    reviewCount: 86,
    ratingsBreakdown: {
      cleanliness: 5.0,
      accuracy: 5.0,
      communication: 5.0,
      location: 5.0,
      checkIn: 5.0,
      value: 4.9
    },
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80"
    ],
    host: {
      name: "Dominique & Laurent",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      superhost: true,
      yearsHosting: 11,
      responseTime: "within an hour",
      responseRate: "100%",
      isIdentityVerified: true,
      reviewsCount: 520,
      bio: "French sommelier and culinary director dedicated to providing world-class bespoke vacations."
    },
    highlights: [
      { title: "20-Meter Olympic Heated Pool", subtitle: "Surrounded by ancient olive trees and sea views toward Cannes.", icon: "Waves" },
      { title: "Private Tennis Court & Gym", subtitle: "Championship clay tennis court and Technogym fitness center.", icon: "Dumbbell" },
      { title: "Private Wine Cellar Tasting Room", subtitle: "Curated vintage Grands Crus from Bordeaux and Burgundy.", icon: "Wine" }
    ],
    description: "Nestled in the rolling hills of Mougins, Château de la Côte is the quintessential French Riviera estate. Featuring 7 lavish ensuite bedrooms, a La Cornue professional chef's kitchen, floodlit tennis court, heli-pad, and private olive groves producing estate-pressed oil.",
    sleepingArrangements: [
      { room: "Royal Riviera Suite", type: "1 King bed • Dressing room & private terrace", icon: "BedDouble" },
      { room: "Bastide Suite 1", type: "1 King bed • En-suite marble bath", icon: "BedDouble" },
      { room: "Bastide Suite 2", type: "1 King bed • Olive grove view", icon: "BedDouble" },
      { room: "Cannes Suite", type: "2 Queen beds", icon: "BedDouble" },
      { room: "Guest Cottage", type: "2 Queen beds", icon: "BedDouble" }
    ],
    amenities: [
      "ocean-view", "pool", "hot-tub", "sauna", "gym", "fireplace", "wifi",
      "ac", "kitchen", "coffee-maker", "wine-fridge", "dining-table", "bbq",
      "patio", "sound-system", "washer", "dryer", "free-parking", "ev-charger",
      "workspace", "self-checkin"
    ],
    reviews: [
      {
        id: "r16",
        name: "Sebastian Van Der Berg",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80",
        date: "September 2025",
        rating: 5,
        comment: "The height of French luxury. The tennis court and heated pool are sublime. We hosted an intimate family reunion and everything was perfection."
      }
    ],
    houseRules: {
      checkIn: "4:00 PM - 9:00 PM",
      checkOut: "11:00 AM",
      petsAllowed: false,
      smokingAllowed: false,
      partiesAllowed: false,
      quietHours: "11:00 PM - 8:00 AM"
    }
  },
  {
    id: "haven-15",
    title: "The Glass House Reykjavik • Geothermal Lagoon & Aurora",
    tagline: "Sleek Icelandic volcanic glass retreat with private geothermal soaking pool",
    category: "trending",
    type: "House",
    badge: "Guest Favorite",
    isSuperhost: true,
    price: 470,
    originalPrice: 510,
    cleaningFee: 95,
    guests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 2,
    location: {
      city: "Mosfellsbær",
      region: "Capital Region",
      country: "Iceland",
      displayAddress: "Golden Circle Route, Mosfellsbær, Iceland",
      lat: 64.1681,
      lng: -21.6964
    },
    rating: 4.98,
    reviewCount: 210,
    ratingsBreakdown: {
      cleanliness: 5.0,
      accuracy: 5.0,
      communication: 5.0,
      location: 4.9,
      checkIn: 5.0,
      value: 4.9
    },
    images: [
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80"
    ],
    host: {
      name: "Gunnar & Astrid",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      superhost: true,
      yearsHosting: 5,
      responseTime: "within an hour",
      responseRate: "100%",
      isIdentityVerified: true,
      reviewsCount: 370,
      bio: "Geologists and Nordic design enthusiasts living at the gateway of the Golden Circle."
    },
    highlights: [
      { title: "Geothermal Mineral Hot Tub", subtitle: "100% natural volcanic hot spring water replenished continuously.", icon: "Bath" },
      { title: "Aurora Glass Roof Bedroom", subtitle: "Watch the celestial green dance while tucked under warm down duvets.", icon: "Sparkles" },
      { title: "Golden Circle Gateway", subtitle: "Prime location 25 mins from Thingvellir National Park and Gullfoss.", icon: "Compass" }
    ],
    description: "Experience Iceland's otherworldly landscapes in absolute modern luxury. Built with black volcanic concrete, cedar paneling, and massive triple-glazed floor-to-ceiling windows, this home puts you front row to northern lights, midnight suns, and wild mountain vistas.",
    sleepingArrangements: [
      { room: "Aurora Master", type: "1 King bed • Glass ceiling & mountain view", icon: "BedDouble" },
      { room: "Lava View Room", type: "1 Queen bed", icon: "BedDouble" }
    ],
    amenities: [
      "mountain-view", "hot-tub", "sauna", "fireplace", "wifi", "heating",
      "kitchen", "coffee-maker", "patio", "sound-system", "washer", "dryer",
      "free-parking", "workspace", "self-checkin"
    ],
    reviews: [
      {
        id: "r17",
        name: "Oliver Finch",
        avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80",
        date: "December 2025",
        rating: 5,
        comment: "Soaking in the natural geothermal pool surrounded by snow with the Aurora dancing directly overhead was an experience of a lifetime!"
      }
    ],
    houseRules: {
      checkIn: "3:00 PM - 9:00 PM",
      checkOut: "11:00 AM",
      petsAllowed: false,
      smokingAllowed: false,
      partiesAllowed: false,
      quietHours: "10:00 PM - 8:00 AM"
    }
  },
  {
    id: "haven-16",
    title: "Cape Town Ocean Villa • 12 Apostles & Camps Bay Sunset",
    tagline: "Spectacular multi-level architectural villa hovering above Clifton Beach",
    category: "amazing-pools",
    type: "Villa",
    badge: "Top 5%",
    isSuperhost: true,
    price: 790,
    originalPrice: 880,
    cleaningFee: 180,
    guests: 8,
    bedrooms: 4,
    beds: 5,
    baths: 4.5,
    location: {
      city: "Cape Town",
      region: "Western Cape",
      country: "South Africa",
      displayAddress: "Victoria Road, Clifton, Cape Town, South Africa",
      lat: -33.9405,
      lng: 18.3773
    },
    rating: 4.99,
    reviewCount: 145,
    ratingsBreakdown: {
      cleanliness: 5.0,
      accuracy: 5.0,
      communication: 5.0,
      location: 5.0,
      checkIn: 5.0,
      value: 4.9
    },
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80"
    ],
    host: {
      name: "Callum & Thandi",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      superhost: true,
      yearsHosting: 7,
      responseTime: "within an hour",
      responseRate: "100%",
      isIdentityVerified: true,
      reviewsCount: 340,
      bio: "Cape Town architect and art collector passionate about coastal living, wine tours, and Table Mountain hikes."
    },
    highlights: [
      { title: "Cantilevered Rim-Flow Pool", subtitle: "Dramatic glass-walled infinity pool extending over the Atlantic Ocean.", icon: "Waves" },
      { title: "Direct Clifton Beach Access", subtitle: "Private elevator down to Clifton 4th Beach sands.", icon: "Sun" },
      { title: "Private Chef & Butler Options", subtitle: "Full staff available for gourmet seafood dinners and sunset cocktails.", icon: "Utensils" }
    ],
    description: "Perched between the dramatic Twelve Apostles mountain peaks and the sparkling Atlantic Ocean, this world-class architectural villa offers seamless indoor-outdoor coastal luxury. Features include a glass rim-flow pool, wine tasting cellar, private gym, and elevator.",
    sleepingArrangements: [
      { room: "Atlantic Penthouse Suite", type: "1 King bed • Ocean panorama & walk-in closet", icon: "BedDouble" },
      { room: "Twelve Apostles Suite", type: "1 King bed • Mountain & ocean view", icon: "BedDouble" },
      { room: "Camps Bay Room", type: "1 Queen bed • Balcony", icon: "BedDouble" },
      { room: "Garden Bedroom", type: "2 Single beds", icon: "Bed" }
    ],
    amenities: [
      "ocean-view", "mountain-view", "pool", "hot-tub", "gym", "fireplace",
      "wifi", "ac", "kitchen", "coffee-maker", "wine-fridge", "bbq", "patio",
      "sun-loungers", "sound-system", "washer", "dryer", "free-parking",
      "ev-charger", "workspace", "self-checkin"
    ],
    reviews: [
      {
        id: "r18",
        name: "Zoe Kravitz",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
        date: "January 2026",
        rating: 5,
        comment: "Hands down the most breathtaking villa in Africa. The sunsets over Clifton Beach from that pool are etched into my memory forever."
      }
    ],
    houseRules: {
      checkIn: "3:00 PM - 9:00 PM",
      checkOut: "11:00 AM",
      petsAllowed: false,
      smokingAllowed: false,
      partiesAllowed: false,
      quietHours: "11:00 PM - 8:00 AM"
    }
  }
];

