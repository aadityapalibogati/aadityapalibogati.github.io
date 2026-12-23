/**
 * ---------------------------------------------------------------------------
 *  HOTEL HIMALAYAN PALACE — OWNER-EDITABLE SITE CONFIGURATION
 * ---------------------------------------------------------------------------
 *  Everything in this file can be changed WITHOUT touching code:
 *    • In the Admin Dashboard ( /admin )  →  Settings  (saved in the browser)
 *    • Or by editing the defaults below, then restarting the dev server.
 *
 *  RULES FOLLOWED BY THIS PROJECT:
 *    • No phone number, e-mail, payment account, QR code or verified room rate
 *      is invented here. Empty strings ("" ) mean "NOT CONFIGURED YET" — the
 *      website shows a friendly "not configured" state instead of a fake
 *      working button.
 *    • Prices that ship with the site are clearly labelled SAMPLE and are
 *      fully editable from the dashboard.
 * ---------------------------------------------------------------------------
 */

const fromEnv = (key, fallback = '') => {
  const value = import.meta.env?.[key];
  return typeof value === 'string' && value.trim() ? value.trim() : fallback;
};

export const defaultSettings = {
  /* ---------------- Brand ---------------- */
  brandName: 'Hotel Himalayan Palace',
  tagline: 'Luxury, Comfort & Warm Nepali Hospitality in Lakeside, Pokhara',
  heroHeadline: 'WELCOME TO HOTEL HIMALAYAN PALACE',
  heroSub:
    'Experience Exceptional Hospitality, Luxury & Comfort in the Heart of Lakeside, Pokhara.',
  heroText:
    'Discover a memorable stay where comfort meets elegance, hospitality feels personal, and every moment becomes a beautiful experience.',
  establishedYear: '', // e.g. "2015" — set once the hotel confirms it

  /* ---------------- Contact (leave "" until real data is supplied) -------- */
  phone: fromEnv('VITE_CONTACT_PHONE', ''), // e.g. "061-XXXXXXX" (Pokhara landline)
  whatsapp: fromEnv('VITE_WHATSAPP_NUMBER', ''), // international, no "+" e.g. "97798XXXXXXXX"
  email: fromEnv('VITE_CONTACT_EMAIL', ''), // e.g. "reservations@himalayanpalace.com"
  address: 'Lakeside Road, Pokhara, Kaski, Nepal',
  mapQuery: 'Hotel Himalayan Palace, Lakeside Road, Pokhara, Nepal',
  directionsUrl: '', // optional Google Maps "directions" link

  /* ---------------- Social (owner supplies the real profile links) -------- */
  social: {
    facebook: '',
    instagram: '',
    tiktok: '',
    youtube: '',
    messenger: '',
    whatsapp: '', // usually the same number as `whatsapp`
  },

  /* ---------------- Hours (editable sample — confirm with management) ----- */
  hours: [
    { days: 'Front desk', open: 'Open 24 hours', close: '' },
    { days: 'Restaurant', open: '7:00 AM', close: '10:00 PM' },
  ],
  hoursNote: 'Meal timings may vary on festivals — please call to confirm.',

  /* ---------------- Food ordering — delivery (editable sample) ------------ */
  delivery: {
    enabled: true,
    zones: [
      { label: 'Lakeside area (up to 3 km)', fee: 100 },
      { label: 'Pokhara city (3 – 8 km)', fee: 200 },
    ],
    pickupFee: 0,
    freeAbove: 2000, // free delivery when the discounted subtotal reaches this
  },

  /* ---------------- Billing (editable — Nepal VAT is 13%) ---------------- */
  billing: {
    vat: 13, // %
    service: 10, // %
  },

  /* ---------------- Discount coupons (sample, editable) ------------------- */
  coupons: [
    { code: 'WELCOME10', type: 'percent', value: 10, active: true, note: 'Sample coupon' },
    { code: 'STAY100', type: 'flat', value: 100, active: true, note: 'Sample coupon' },
  ],

  /* ---------------- Payment / Scan & Pay --------------------------------- */
  payment: {
    provider: 'eSewa', // eSewa | Khalti | Fonepay | Bank | Other
    accountName: '', // account holder name — owner supplies
    accountNumber: '', // wallet ID / bank account / QR reference
    bankName: '',
    swiftOrBranch: '',
    instructions:
      'Scan the QR code with your eSewa, Khalti or banking app, complete the payment, then share the transaction reference below.',
    // The owner uploads the OFFICIAL QR issued by their bank / wallet.
    qrImage: '',
    qrUrl: '',
    // Payment methods the hotel actually accepts — empty until confirmed.
    methods: [], // e.g. ['eSewa', 'Khalti', 'Fonepay', 'Bank Transfer', 'Cash Payment']
  },

  /* ---------------- Table reservations (editable sample capacity) --------- */
  tableCapacity: 12, // dining tables available per meal slot

  /* ---------------- Founder --------------------------------------------- */
  owner: {
    name: 'Ashwin Bist',
    role: 'Founder',
    // Placeholder portrait until the real photograph is supplied (marked as sample).
    photo:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=70',
    photoIsSample: true,
    email: '', // founder e-mail — supplied by the hotel
    phone: '', // founder contact number — supplied by the hotel
    bio:
      'Ashwin Bist founded Hotel Himalayan Palace with a clear vision: to give every guest who visits Lakeside a stay that feels personal, comfortable and truly Nepali in its warmth. He remains closely involved in the day-to-day experience of the hotel — from the way a room is prepared to the food that leaves the kitchen.',
    message:
      'Welcome to Hotel Himalayan Palace. Whether you are here to explore Pokhara or simply to rest by the lake, my promise is simple — you will be looked after as if you were family. We look forward to welcoming you.',
    social: {
      facebook: '',
      instagram: '',
      linkedin: '',
    },
  },

  /* ---------------- Newsletter (owner supplies the real endpoint) --------- */
  newsletterEndpoint: '', // e.g. Mailchimp / Formspree / Brevo URL

  /* ---------------- Branding extras -------------------------------------- */
  favicon: '/favicon.svg',
};

export const defaultLegal = {
  privacy: [
    'We only collect the information you voluntarily provide when making a reservation, placing an order or sending a message: your name, phone number, e-mail address, address and any special requests.',
    'This information is used exclusively to prepare your stay or order, to contact you about it, and to improve our service. We do not sell, rent or share your personal data with third parties.',
    'The website stores cart, preference and account data locally in your browser. You can clear it at any time through your browser settings.',
    'To request deletion of any data you have shared with us, contact us through the contact form or the WhatsApp button.',
  ],
  terms: [
    'All room rates and menu prices shown on this website are editable sample prices in Nepalese Rupees (NPR) and may change. The final amount is confirmed when your reservation or order is accepted.',
    'Reservations and orders are confirmed only after the hotel replies by phone, e-mail or WhatsApp. A request is not a confirmed booking until we accept it.',
    'Payment is completed through the official Scan & Pay QR code, at the hotel, or through any payment method listed on the payments page. Never send money to unverified numbers.',
    'Guests are expected to follow hotel rules and respect other guests, staff and the property.',
    'Availability of rooms and menu items may change; we will always offer the closest available alternative when possible.',
  ],
  cancellation: [
    'Cancellation requests must be sent by phone, e-mail or WhatsApp and are only valid once the hotel confirms them.',
    'The applicable cancellation charge depends on how close to the arrival date the cancellation is made. The current policy is confirmed at the time of booking.',
    'No-shows may be charged according to the policy communicated when the reservation was confirmed.',
    'Group and peak-season bookings may carry different cancellation terms, which are stated at the time of confirmation.',
    'This cancellation policy is an editable template — the management can update it at any time from Admin → Settings.',
  ],
  refund: [
    'Refunds are processed through the original payment method wherever possible.',
    'Eligible refunds are returned within the processing time of the payment provider (eSewa, Khalti, bank transfer, etc.).',
    'Service charges and payment processing fees may be non-refundable where stated at the time of booking.',
    'To request a refund, contact the hotel with your reservation or order reference and payment proof.',
    'This refund policy is an editable template — the management can update it at any time from Admin → Settings.',
  ],
  rules: [
    'Check-in requires a valid government-issued ID or citizenship document for the guest in whose name the room is booked.',
    'Smoking is not permitted inside rooms and indoor public areas. Designated areas may be used.',
    'Visitors who are not registered guests may be asked to leave rooms after quiet hours.',
    'Damage to hotel property, or behaviour that disturbs other guests, may result in additional charges or cancellation of the stay.',
    'Pets, unless agreed in advance with the management, are not permitted on the premises.',
    'Quiet hours are observed late at night — please keep noise to a minimum out of respect for other guests.',
  ],
};

export default defaultSettings;
