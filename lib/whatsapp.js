import { formatNPR, normalizePhone, isConfigured } from './utils';

/**
 * WhatsApp hand-off — an optional channel that actually DELIVERS an order,
 * reservation or enquiry to the hotel. The website never claims anything was
 * "successfully submitted" unless the message has been handed to WhatsApp
 * with a configured number.
 */

export const whatsappConfigured = (settings) =>
  isConfigured(settings?.whatsapp) && normalizePhone(settings.whatsapp).length >= 10;

export const buildWhatsAppUrl = (number, text) =>
  `https://wa.me/${normalizePhone(number)}?text=${encodeURIComponent(text)}`;

export const buildOrderMessage = ({ cartItems, customer, settings, bill }) => {
  const lines = [];
  lines.push(`*NEW ORDER — ${settings.brandName}*`);
  lines.push('');
  lines.push('----------------------------');
  lines.push('*ORDER ITEMS*');
  cartItems.forEach((item, i) => {
    lines.push(`${i + 1}. ${item.name}  x${item.qty}  =  ${formatNPR(item.price * item.qty)}`);
  });
  lines.push('----------------------------');
  lines.push(`Subtotal: ${formatNPR(bill.subtotal)}`);
  if (bill.discount > 0) lines.push(`Discount (${bill.couponCode}): -${formatNPR(bill.discount)}`);
  if (bill.vat > 0) lines.push(`VAT (${bill.vatRate}%): ${formatNPR(bill.vat)}`);
  if (bill.service > 0) lines.push(`Service charge (${bill.serviceRate}%): ${formatNPR(bill.service)}`);
  lines.push(`Delivery: ${bill.deliveryFee === 0 ? 'FREE / Pickup' : formatNPR(bill.deliveryFee)}`);
  lines.push(`*TOTAL: ${formatNPR(bill.total)}*`);
  lines.push('');
  lines.push('*CUSTOMER DETAILS*');
  lines.push(`Name: ${customer.name}`);
  lines.push(`Phone: ${customer.phone}`);
  lines.push(`Fulfilment: ${customer.fulfilment}`);
  if (customer.fulfilment === 'Delivery') lines.push(`Address: ${customer.address}`);
  if (customer.time) lines.push(`Preferred time: ${customer.time}`);
  if (customer.instructions) lines.push(`Note: ${customer.instructions}`);
  lines.push('');
  lines.push('Please confirm availability and timing. Thank you!');
  return lines.join('\n');
};

export const buildReservationMessage = ({ reservation, settings }) => {
  const lines = [`*${reservation.kind === 'room' ? 'ROOM RESERVATION' : 'TABLE RESERVATION'} — ${settings.brandName}*`, ''];
  lines.push(`Name: ${reservation.name}`);
  lines.push(`Phone: ${reservation.phone}`);
  lines.push(`E-mail: ${reservation.email || '—'}`);
  if (reservation.kind === 'room') {
    lines.push(`Room: ${reservation.roomName}`);
    lines.push(`Check-in: ${reservation.checkIn}  |  Check-out: ${reservation.checkOut}`);
    lines.push(`Guests: ${reservation.adults} adult(s), ${reservation.children} child(ren) · ${reservation.rooms} room(s)`);
  } else {
    lines.push(`Date: ${reservation.date}  |  ${reservation.meal} at ${reservation.time}`);
    lines.push(`Guests: ${reservation.guests}`);
  }
  if (reservation.requests) lines.push(`Requests: ${reservation.requests}`);
  lines.push(`Ref: ${reservation.id}`);
  return lines.join('\n');
};

export const buildMessageMessage = ({ name, phone, subject, message, settings }) =>
  [
    `*${subject || 'Website Enquiry'} — ${settings.brandName}*`,
    '',
    `Name: ${name}`,
    `Phone: ${phone || 'Not provided'}`,
    '',
    message,
  ].join('\n');
