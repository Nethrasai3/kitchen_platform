import axios from 'axios';

export async function sendWhatsApp(to, message) {
  const provider = process.env.WHATSAPP_PROVIDER;
  if (provider === 'twilio') {
    // Twilio API send message (pseudo)
    // await client.messages.create({ from: process.env.WHATSAPP_FROM, to: `whatsapp:${to}`, body: message });
    return { ok: true };
  }
  if (provider === 'gupshup') {
    // call gupshup API
    return { ok: true };
  }
  // Meta Cloud API: implement token-based POST here
  return { ok: false, error: 'No provider configured' };
}
