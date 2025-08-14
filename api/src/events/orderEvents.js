import { sendWhatsApp } from '../services/whatsapp.js';

export async function onOrderPlaced(order, customer) {
  if (!customer?.phone) return;
  await sendWhatsApp(customer.phone, `🍲 Bagara Box 220 — Order received! #${order._id}\nTotal: ₹${order.grandTotal}`);
}
