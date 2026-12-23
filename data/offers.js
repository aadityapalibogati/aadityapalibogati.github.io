/**
 * SAMPLE promotional offers — clearly editable from Admin → Offers.
 * These are placeholder promotions the hotel can rewrite or delete; they are
 * NOT confirmed deals and every price/discount shown is an editable sample.
 */
export const OFFERS = [
  {
    id: 'offer-stay',
    type: 'Stay Package',
    title: 'Lake View Stay — Complimentary Breakfast for Two',
    description: 'Wake up to a fresh breakfast for two when you book a Premium Room or Executive Suite directly with us.',
    badge: 'STAY',
    discount: 'BREAKFAST INCLUDED',
    accent: 'from-espresso-800 to-caramel-dark',
    image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=900&q=70',
    active: true,
  },
  {
    id: 'offer-longstay',
    type: 'Long Stay',
    title: 'Stay 3 Nights, Pay for 2 on Standard Rooms',
    description: 'A sample long-stay promotion for travellers exploring Pokhara over a longer holiday.',
    badge: '3 FOR 2',
    discount: 'SAVE 1 NIGHT',
    accent: 'from-[#2a3a58] to-[#4a628c]',
    image: 'https://images.unsplash.com/photo-1631049307266-da0ec9d70304?auto=format&fit=crop&w=900&q=70',
    active: true,
  },
  {
    id: 'offer-dining',
    type: 'Dining Special',
    title: 'Family Dinner Combo — 15% Off Your Table Bill',
    description: 'Bring the whole family to our restaurant and enjoy a sample discount on food on selected evenings.',
    badge: '15% OFF',
    discount: '15%',
    accent: 'from-caramel to-gold',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=70',
    active: true,
  },
  {
    id: 'offer-honeymoon',
    type: 'Special Occasion',
    title: 'Honeymoon & Anniversary Package',
    description: 'Flowers, cake and a decorated room for couples — arrange the details with the front desk when you book.',
    badge: 'ROMANCE',
    discount: 'ON REQUEST',
    accent: 'from-[#b4566f] to-[#d98aa1]',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=70',
    active: true,
  },
  {
    id: 'offer-festival',
    type: 'Festival Discounts',
    title: 'Festive Season Food Offer',
    description: 'Celebrate Nepal’s festivals with a seasonal discount on restaurant orders — ask our team for this month’s offer.',
    badge: 'FESTIVE',
    discount: '10%',
    accent: 'from-[#7a8f4f] to-[#a8bf72]',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=900&q=70',
    active: true,
  },
  {
    id: 'offer-airport',
    type: 'Combo Package',
    title: 'Airport Pickup + Room Combo',
    description: 'Book a room together with an airport transfer and travel to Lakeside without any hassle.',
    badge: 'COMBO',
    discount: 'ON REQUEST',
    accent: 'from-espresso-900 to-espresso-600',
    image: 'https://images.unsplash.com/photo-1444201983204-c43cbd584d93?auto=format&fit=crop&w=900&q=70',
    active: true,
  },
];

export default OFFERS;
