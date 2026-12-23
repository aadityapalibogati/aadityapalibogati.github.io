// Attractions near HOTEL HIMALAYAN PALACE (Lakeside Road, Pokhara, Kaski, Nepal).
// Distances and travel times are APPROXIMATE estimates measured from Lakeside,
// Pokhara, and remain editable by the owner through the admin dashboard.
// All images are FREE Unsplash placeholder photographs, not actual photos of
// these locations taken by the hotel.

const mapUrlFor = (name) =>
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(name + ", Pokhara, Nepal");

export const ATTRACTIONS = [
  {
    id: "phewa-lake",
    name: "Phewa Lake",
    tagline: "Pokhara's iconic lakeside",
    description:
      "Phewa Lake is the second largest lake in Nepal and the heart of Pokhara's Lakeside area, famous for boating and reflections of the Annapurna range. The lakeside promenade is an easy stroll from the hotel and a favourite spot for sunsets.",
    distance: "Approx. 1 km",
    travel: "5–10 min walk",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=900&q=75",
    mapUrl: mapUrlFor("Phewa Lake")
  },
  {
    id: "tal-barahi-temple",
    name: "Tal Barahi Temple",
    tagline: "Island temple on the lake",
    description:
      "Tal Barahi Temple sits on a small island in the middle of Phewa Lake and is one of the most visited religious sites in Pokhara. Visitors reach it by boat from the Lakeside shore, with views of the lake and mountains along the way.",
    distance: "Approx. 3 km",
    travel: "10–15 min drive + boat ride",
    image: "https://images.unsplash.com/photo-1444201983204-c43cbd584d93?auto=format&fit=crop&w=900&q=75",
    mapUrl: mapUrlFor("Tal Barahi Temple")
  },
  {
    id: "lakeside-market",
    name: "Lakeside Market",
    tagline: "Shops, cafes and souvenirs",
    description:
      "The Lakeside Market stretch is Pokhara's main tourist hub, lined with shops, cafes, trekking gear stores and souvenir stalls. It is the liveliest part of town for an evening walk, dining and picking up local crafts.",
    distance: "Approx. 0.5 km",
    travel: "5–10 min walk",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=75",
    mapUrl: mapUrlFor("Lakeside Market")
  },
  {
    id: "world-peace-pagoda",
    name: "World Peace Pagoda",
    tagline: "Hilltop panoramic views",
    description:
      "The World Peace Pagoda is a Buddhist stupa perched on a ridge above Phewa Lake, offering sweeping views over the lake, the city and the Himalayan peaks. The hilltop site is a popular short hike or drive destination near Pokhara.",
    distance: "Approx. 6 km",
    travel: "30–40 min drive",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=75",
    mapUrl: mapUrlFor("World Peace Pagoda")
  },
  {
    id: "davis-falls",
    name: "Davis Falls",
    tagline: "Powerful waterfall gorge",
    description:
      "Davis Falls is a well-known Pokhara waterfall whose stream disappears into an underground tunnel and flows onward toward Gupteshwor Cave. The viewing area is a short trip from Lakeside and a regular stop on local sightseeing routes.",
    distance: "Approx. 8 km",
    travel: "25–30 min drive",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=75",
    mapUrl: mapUrlFor("Davis Falls")
  },
  {
    id: "gupteshwor-cave",
    name: "Gupteshwor Cave",
    tagline: "Sacred cave near the falls",
    description:
      "Gupteshwor Cave is a limestone cave complex close to Davis Falls, known for its rock formations and a shrine located deep inside. The cave sits just below the waterfall, making the two easy to visit together.",
    distance: "Approx. 8 km",
    travel: "25–30 min drive",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=75",
    mapUrl: mapUrlFor("Gupteshwor Cave")
  },
  {
    id: "pokhara-international-airport",
    name: "Pokhara International Airport",
    tagline: "Gateway to the Himalayas",
    description:
      "Pokhara International Airport connects the city with Kathmandu and other destinations, and serves as the main arrival point for many travellers heading to the Annapurna region. It is a straightforward drive from Lakeside Road.",
    distance: "Approx. 9 km",
    travel: "25–30 min drive",
    image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=900&q=75",
    mapUrl: mapUrlFor("Pokhara International Airport")
  }
];

export default ATTRACTIONS;
