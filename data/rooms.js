/**
 * ---------------------------------------------------------------------------
 *  ROOMS & SUITES — editable sample catalogue
 * ---------------------------------------------------------------------------
 *  • Prices are EDITABLE SAMPLES in Nepalese Rupees (NPR). They are NOT
 *    confirmed hotel rates — the owner sets the real prices in
 *    Admin → Rooms. The public site labels them "sample rate".
 *  • Photos are free-to-use Unsplash PLACEHOLDER images (not actual hotel
 *    photographs) with a graceful fallback tile; replace any of them with
 *    real photographs from the dashboard.
 *  • `count` = how many physical rooms exist in this category — it drives the
 *    live availability check that prevents overbooking.
 * ---------------------------------------------------------------------------
 */

export const img = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

export const ROOMS = [
  {
    id: 'standard',
    name: 'Standard Room',
    tagline: 'Smart, calm and comfortable — everything you need for a restful stay.',
    description:
      'A cosy, well-kept room designed for solo travellers and couples who want a comfortable base near Lakeside. Enjoy a restful bed, a clean en-suite bathroom and a quiet atmosphere after a day of exploring Pokhara.',
    price: 3500,
    occupancy: 2,
    bed: '1 Double bed',
    size: '18 sq. m.',
    view: 'City / street view',
    count: 6,
    available: true,
    featured: false,
    amenities: ['En-suite bathroom', 'Hot water', 'Daily housekeeping', 'Wardrobe', 'Writing desk', 'Room service'],
    images: [img('1631049307266-da0ec9d70304'), img('1611892440504-42a792e24d32'), img('1584622650111-993a426fbf0a')],
  },
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    tagline: 'Extra space, softer light and a balcony mood made for slow mornings.',
    description:
      'Our Deluxe Rooms add space and a touch of elegance to your stay, with a seating area, a larger bed and thoughtful details. A perfect match for couples who want a little more room to unwind.',
    price: 5000,
    occupancy: 2,
    bed: '1 King bed',
    size: '24 sq. m.',
    view: 'Garden / partial lake view',
    count: 5,
    available: true,
    featured: true,
    amenities: ['En-suite bathroom', 'Hot water', 'Air conditioning', 'Seating area', 'TV', 'Daily housekeeping', 'Room service', 'Complimentary Wi-Fi'],
    images: [img('1590490360182-c33d57733427'), img('1618773928124-c322a2e0c59e'), img('1595576508898-0ad5c879a061')],
  },
  {
    id: 'premium',
    name: 'Premium Room',
    tagline: 'Elevated comfort with wide windows and Pokhara’s light all day long.',
    description:
      'Premium Rooms are finished with warmer textiles, a spacious bathroom and a lounge corner by the window — a quiet retreat with the comfort of a five-star stay, minutes from the lake.',
    price: 6500,
    occupancy: 2,
    bed: '1 King bed or 2 Twin beds',
    size: '28 sq. m.',
    view: 'Lake / mountain view',
    count: 4,
    available: true,
    featured: true,
    amenities: ['En-suite bathroom', 'Hot water', 'Air conditioning', 'Lounge seating', 'TV', 'Mini fridge', 'Work desk', 'Daily housekeeping', 'Room service', 'Complimentary Wi-Fi'],
    images: [img('1582719478250-c89cae4dc85b'), img('1571896349842-33c89424de2d'), img('1584132967334-10e028bd69f7')],
  },
  {
    id: 'family',
    name: 'Family Room',
    tagline: 'Room for everyone — perfect for families exploring the valley together.',
    description:
      'Designed for families, the Family Room comfortably accommodates parents and children with flexible sleeping arrangements and plenty of storage. Thoughtful, safe and easy to settle into after a day out.',
    price: 7500,
    occupancy: 4,
    bed: '1 King bed + 2 Single beds',
    size: '34 sq. m.',
    view: 'Garden view',
    count: 3,
    available: true,
    featured: false,
    amenities: ['En-suite bathroom', 'Hot water', 'Air conditioning', 'Extra wardrobe space', 'TV', 'Daily housekeeping', 'Room service', 'Complimentary Wi-Fi'],
    images: [img('1566073771259-6a8506099945'), img('1615460549969-36fa19521a4f'), img('1595576508898-0ad5c879a061')],
  },
  {
    id: 'executive-suite',
    name: 'Executive Suite',
    tagline: 'Our signature stay — separate living, sleeping and dining in one suite.',
    description:
      'The Executive Suite offers a separate living area, a generous bedroom and a premium bathroom, finished for guests who expect the very best. Ideal for special occasions, longer stays and important visits.',
    price: 11000,
    occupancy: 3,
    bed: '1 King bed + sofa bed',
    size: '45 sq. m.',
    view: 'Panoramic lake & mountain view',
    count: 2,
    available: true,
    featured: true,
    amenities: ['Separate living area', 'Premium en-suite bathroom', 'Hot water', 'Air conditioning', 'TV', 'Mini fridge', 'Dining corner', 'Work desk', 'Daily housekeeping', 'Room service', 'Complimentary Wi-Fi'],
    images: [img('1591088398332-8a7791972843'), img('1549294413-26f195200c16'), img('1564501049412-61c2a3083791')],
  },
];

export default ROOMS;
