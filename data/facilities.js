/**
 * FACILITIES & SERVICES — only entries with `enabled: true` are shown on the
 * public website. The management enables (or disables) each service from the
 * Admin Dashboard, so nothing is advertised that the hotel does not provide.
 */
export const FACILITIES = [
  {
    id: 'restaurant',
    name: 'On-Site Restaurant',
    icon: 'utensils',
    enabled: true,
    description: 'Nepali, Indian, Chinese and continental cuisine served in-house — dine in or order online for delivery and pickup.',
  },
  {
    id: 'accommodation',
    name: 'Comfortable Accommodation',
    icon: 'bed',
    enabled: true,
    description: 'Five categories of rooms and suites, from smart standard rooms to a panoramic executive suite.',
  },
  {
    id: 'room-service',
    name: 'Room Service',
    icon: 'concierge-bell',
    enabled: false,
    description: 'Meals and refreshments delivered to your room.',
  },
  {
    id: 'wifi',
    name: 'Free Wi-Fi',
    icon: 'wifi',
    enabled: false,
    description: 'Complimentary internet access for guests.',
  },
  {
    id: 'parking',
    name: 'Parking',
    icon: 'car',
    enabled: false,
    description: 'On-site parking for guests arriving by car or motorbike.',
  },
  {
    id: 'laundry',
    name: 'Laundry',
    icon: 'shirt',
    enabled: false,
    description: 'Wash, dry and press service during your stay.',
  },
  {
    id: 'airport-pickup',
    name: 'Airport Pickup',
    icon: 'plane',
    enabled: false,
    description: 'Transfers to and from Pokhara International Airport.',
  },
  {
    id: 'conference',
    name: 'Conference Facilities',
    icon: 'presentation',
    enabled: false,
    description: 'Meeting and event space for groups, workshops and corporate stays.',
  },
  {
    id: 'rooftop',
    name: 'Rooftop Dining',
    icon: 'sunset',
    enabled: false,
    description: 'Open-air dining with views of the lake and the Annapurna range.',
  },
  {
    id: 'travel',
    name: 'Travel Assistance',
    icon: 'map',
    enabled: false,
    description: 'Help with tours, trekking permits, guides and local transport.',
  },
];

export default FACILITIES;
