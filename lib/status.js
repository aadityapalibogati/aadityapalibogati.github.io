/** Shared status vocabularies used by the public site and the admin dashboard. */

export const ORDER_STATUSES = [
  { id: 'received', label: 'Order Received', cls: 'bg-blue-100 text-blue-700' },
  { id: 'confirmed', label: 'Order Confirmed', cls: 'bg-indigo-100 text-indigo-700' },
  { id: 'preparing', label: 'Preparing', cls: 'bg-purple-100 text-purple-700' },
  { id: 'ready', label: 'Ready for Pickup', cls: 'bg-amber-100 text-amber-700' },
  { id: 'out-for-delivery', label: 'Out for Delivery', cls: 'bg-orange-100 text-orange-700' },
  { id: 'delivered', label: 'Delivered', cls: 'bg-green-100 text-green-700' },
  { id: 'cancelled', label: 'Cancelled', cls: 'bg-red-100 text-red-600' },
];

export const RESERVATION_STATUSES = [
  { id: 'pending', label: 'Pending', cls: 'bg-amber-100 text-amber-700' },
  { id: 'confirmed', label: 'Confirmed', cls: 'bg-green-100 text-green-700' },
  { id: 'cancelled', label: 'Cancelled', cls: 'bg-red-100 text-red-600' },
];

export const PAYMENT_STATUSES = [
  { id: 'pending', label: 'Awaiting verification', cls: 'bg-amber-100 text-amber-700' },
  { id: 'verified', label: 'Verified', cls: 'bg-green-100 text-green-700' },
  { id: 'rejected', label: 'Rejected', cls: 'bg-red-100 text-red-600' },
];

const find = (list, id) => list.find((x) => x.id === id);

export const orderStatusLabel = (s) => find(ORDER_STATUSES, s)?.label || s;
export const orderStatusClass = (s) => find(ORDER_STATUSES, s)?.cls || 'bg-gray-100 text-gray-600';
export const reservationStatusLabel = (s) => find(RESERVATION_STATUSES, s)?.label || s;
export const reservationStatusClass = (s) =>
  find(RESERVATION_STATUSES, s)?.cls || 'bg-gray-100 text-gray-600';
export const paymentStatusLabel = (s) => find(PAYMENT_STATUSES, s)?.label || s;
export const paymentStatusClass = (s) =>
  find(PAYMENT_STATUSES, s)?.cls || 'bg-gray-100 text-gray-600';

/** Steps of the order journey shown on the tracking page. */
export const ORDER_FLOW = ['received', 'confirmed', 'preparing', 'ready', 'out-for-delivery', 'delivered'];

/** Human labels for the five hotel policies. */
export const POLICY_KEYS = ['privacy', 'terms', 'cancellation', 'refund', 'rules'];
export const POLICY_LABELS = {
  privacy: 'Privacy Policy',
  terms: 'Terms & Conditions',
  cancellation: 'Cancellation Policy',
  refund: 'Refund Policy',
  rules: 'Hotel Rules',
};
