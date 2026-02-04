const sampleListings = [
  {
    title: "Cozy Apartment in New York",
    description: "A modern 2-bedroom apartment in the heart of Manhattan, close to Central Park.",
    image: "https://images.pexels.com/photos/259962/pexels-photo-259962.jpeg",
    price: 1200,
    location: "New York",
    country: "USA"
  },
  {
    title: "Beachfront Villa in Bali",
    description: "Luxurious 3-bedroom villa with private pool and ocean view.",
    image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg",
    price: 2500,
    location: "Bali",
    country: "Indonesia"
  },
  {
    title: "Charming Cottage in Cotswolds",
    description: "Quaint countryside cottage with fireplace and garden views.",
    image: "https://images.pexels.com/photos/259620/pexels-photo-259620.jpeg",
    price: 15000,
    location: "Cotswolds",
    country: "UK"
  },
  {
    title: "Penthouse in Dubai Marina",
    description: "Skyline views, modern interiors, and luxury amenities.",
    image: "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg",
    price: 4000,
    location: "Dubai Marina",
    country: "UAE"
  },
  {
    title: "Traditional Ryokan in Kyoto",
    description: "Authentic Japanese inn with tatami rooms and onsen hot spring.",
    image: "https://images.pexels.com/photos/358574/pexels-photo-358574.jpeg",
    price: 1800,
    location: "Kyoto",
    country: "Japan"
  },
  {
    title: "Lakeview Cabin in Canada",
    description: "Rustic wooden cabin with a fireplace near the lake.",
    image: "https://images.pexels.com/photos/1283219/pexels-photo-1283219.jpeg",
    price: 13000,
    location: "Banff",
    country: "Canada"
  },
  {
    title: "Luxury Flat in Paris",
    description: "Romantic apartment near Eiffel Tower with balcony views.",
    image: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg",
    price: 2000,
    location: "Paris",
    country: "France"
  },
  {
    title: "Houseboat in Amsterdam",
    description: "Unique stay on a canal with cozy interiors and rooftop deck.",
    image: "https://images.pexels.com/photos/210415/pexels-photo-210415.jpeg",
    price: 1700,
    location: "Amsterdam",
    country: "Netherlands"
  },
  {
    title: "Safari Lodge in Kenya",
    description: "Wildlife views with private safari tours included.",
    image: "https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg",
    price: 2200,
    location: "Maasai Mara",
    country: "Kenya"
  },
  {
    title: "Modern Studio in Singapore",
    description: "Compact studio with city view and rooftop pool access.",
    image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg",
    price: 1400,
    location: "Singapore",
    country: "Singapore"
  },
  {
    title: "Historic Apartment in Rome",
    description: "Charming flat near the Colosseum with vintage interiors.",
    image: "https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg",
    price: 16000,
    location: "Rome",
    country: "Italy"
  },
  {
    title: "Ski Chalet in Switzerland",
    description: "Luxury chalet with mountain views and ski-in access.",
    image: "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg",
    price: 35000,
    location: "Zermatt",
    country: "Switzerland"
  },
  {
    title: "Farmhouse in Tuscany",
    description: "Rustic farmhouse surrounded by vineyards and olive trees.",
    image: "https://images.pexels.com/photos/259957/pexels-photo-259957.jpeg",
    price: 19000,
    location: "Tuscany",
    country: "Italy"
  },
  {
    title: "Private Island Retreat",
    description: "Secluded luxury villa on a private island in the Maldives.",
    image: "https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg",
    price: 5000,
    location: "Malé",
    country: "Maldives"
  },
  {
    title: "Desert Camp in Morocco",
    description: "Luxury tents with desert safari and starry skies.",
    image: "https://images.pexels.com/photos/1666021/pexels-photo-1666021.jpeg",
    price: 1500,
    location: "Sahara Desert",
    country: "Morocco"
  },
  {
    title: "Treehouse in Costa Rica",
    description: "Eco-friendly jungle treehouse with ocean views.",
    image: "https://images.pexels.com/photos/1288488/pexels-photo-1288488.jpeg",
    price: 1800,
    location: "Costa Rica",
    country: "Costa Rica"
  },
  {
    title: "Luxury Condo in Mumbai",
    description: "Modern condo with Arabian Sea views in South Mumbai.",
    image: "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg",
    price: 2200,
    location: "Mumbai",
    country: "India"
  },
  {
    title: "Countryside Villa in Spain",
    description: "Spacious villa with swimming pool and olive groves.",
    image: "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg",
    price: 21000,
    location: "Andalusia",
    country: "Spain"
  },
  {
    title: "Studio Apartment in Berlin",
    description: "Minimalist studio near Alexanderplatz with fast Wi-Fi.",
    image: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg",
    price: 1200,
    location: "Berlin",
    country: "Germany"
  },
  {
    title: "Seaside Bungalow in Thailand",
    description: "Relaxing bungalow steps away from the beach.",
    image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg",
    price: 1600,
    location: "Phuket",
    country: "Thailand"
  },

  {
    title: "Rustic Cabin in Norway",
    description: "A cozy wooden cabin with fjord views and a private sauna.",
    image: "https://images.pexels.com/photos/775219/pexels-photo-775219.jpeg",
    price: 2000,
    location: "Bergen",
    country: "Norway"
  },
  {
    title: "Luxury Apartment in Sydney",
    description: "High-rise apartment with harbor bridge and Opera House views.",
    image: "https://images.pexels.com/photos/280221/pexels-photo-280221.jpeg",
    price: 3000,
    location: "Sydney",
    country: "Australia"
  },
  {
    title: "Desert Villa in Arizona",
    description: "Modern desert home surrounded by cactus and mountain trails.",
    image: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg",
    price: 1800,
    location: "Phoenix",
    country: "USA"
  },
  {
    title: "Historic Home in Istanbul",
    description: "Ottoman-style house with Bosphorus views and antique furniture.",
    image: "https://images.pexels.com/photos/2102588/pexels-photo-2102588.jpeg",
    price: 17000,
    location: "Istanbul",
    country: "Turkey"
  },
  {
    title: "Eco Dome in Mexico",
    description: "Sustainable dome house surrounded by jungle and cenotes.",
    image: "https://images.pexels.com/photos/2102586/pexels-photo-2102586.jpeg",
    price: 14000,
    location: "Tulum",
    country: "Mexico"
  },
  {
    title: "Loft in San Francisco",
    description: "Stylish loft with exposed brick and views of the Golden Gate.",
    image: "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg",
    price: 25000,
    location: "San Francisco",
    country: "USA"
  },
  {
    title: "Palace Stay in Jaipur",
    description: "Royal suite in a heritage palace with marble interiors.",
    image: "https://images.pexels.com/photos/167964/pexels-photo-167964.jpeg",
    price: 22000,
    location: "Jaipur",
    country: "India"
  },
  {
    title: "Cave House in Cappadocia",
    description: "Unique cave-style accommodation with hot air balloon views.",
    image: "https://images.pexels.com/photos/775219/pexels-photo-775219.jpeg",
    price: 16000,
    location: "Göreme",
    country: "Turkey"
  },
  {
    title: "Countryside Barn in Ireland",
    description: "Converted barn with green pastures and stone walls.",
    image: "https://images.pexels.com/photos/221540/pexels-photo-221540.jpeg",
    price: 13000,
    location: "Galway",
    country: "Ireland"
  },
  {
    title: "Luxury Riad in Marrakech",
    description: "Traditional Moroccan riad with courtyard and pool.",
    image: "https://images.pexels.com/photos/2102589/pexels-photo-2102589.jpeg",
    price: 20000,
    location: "Marrakech",
    country: "Morocco"
  },
  {
    title: "Ski Apartment in Colorado",
    description: "Mountain lodge near Aspen with ski slope access.",
    image: "https://images.pexels.com/photos/2102585/pexels-photo-2102585.jpeg",
    price: 2800,
    location: "Aspen",
    country: "USA"
  },
  {
    title: "Countryside Retreat in Poland",
    description: "Quiet farmhouse surrounded by forests and lakes.",
    image: "https://images.pexels.com/photos/259962/pexels-photo-259962.jpeg",
    price: 1000,
    location: "Masuria",
    country: "Poland"
  },
  {
    title: "Island Villa in Greece",
    description: "Whitewashed villa with infinity pool overlooking the Aegean.",
    image: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg",
    price: 3500,
    location: "Santorini",
    country: "Greece"
  },
  {
    title: "Luxury Tent in South Africa",
    description: "Glamping tent with safari tours and mountain views.",
    image: "https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg",
    price: 1800,
    location: "Kruger National Park",
    country: "South Africa"
  },
  {
    title: "Chic Apartment in Seoul",
    description: "Trendy studio in Gangnam with skyline views.",
    image: "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg",
    price: 1600,
    location: "Seoul",
    country: "South Korea"
  },
  {
    title: "Wine Estate in Portugal",
    description: "Stay at a vineyard with wine tasting and countryside views.",
    image: "https://images.pexels.com/photos/259957/pexels-photo-259957.jpeg",
    price: 1900,
    location: "Douro Valley",
    country: "Portugal"
  },
  {
    title: "Mountain Hut in Nepal",
    description: "Simple hut for trekkers with panoramic Himalayan views.",
    image: "https://images.pexels.com/photos/1283219/pexels-photo-1283219.jpeg",
    price: 9000,
    location: "Pokhara",
    country: "Nepal"
  },
  {
    title: "Riverside Lodge in Vietnam",
    description: "Peaceful bamboo lodge beside the river in lush greenery.",
    image: "https://images.pexels.com/photos/1288488/pexels-photo-1288488.jpeg",
    price: 1200,
    location: "Hội An",
    country: "Vietnam"
  },
  {
    title: "Modern Flat in London",
    description: "Elegant flat with Thames River views and modern amenities.",
    image: "https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg",
    price: 2600,
    location: "London",
    country: "UK"
  },
  {
    title: "Coastal Retreat in New Zealand",
    description: "Cliffside retreat with views of the Pacific Ocean.",
    image: "https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg",
    price: 2800,
    location: "Auckland",
    country: "New Zealand"
  }
];

module.exports = { data: sampleListings };