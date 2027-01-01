export const SITE = {
  name: 'Senger Learning Academy',
  shortName: 'SLA',
  founder: 'Rohit Senger',
  tagline: 'Learn with Clarity. Grow with Confidence.',
  quote:
    'Education is not just about learning information; it is about developing the skills and confidence to achieve your dreams.',
  heroVideoUrl: import.meta.env.VITE_HERO_VIDEO_URL || '',
  phone: import.meta.env.VITE_CONTACT_PHONE || '+91 99999 99999',
  phoneHref: (import.meta.env.VITE_CONTACT_PHONE || '+919999999999').replace(/[^+\d]/g, ''),
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '919999999999',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'admissions@sengerlearningacademy.in',
  address:
    import.meta.env.VITE_INSTITUTE_ADDRESS ||
    'Senger Learning Academy Campus (Exact street address to be updated in environment settings)',
  mapsEmbedUrl: import.meta.env.VITE_MAPS_EMBED_URL || '',
  apiUrl: import.meta.env.VITE_API_URL || '/api',
};

export function getWhatsAppUrl(customMessage) {
  const defaultMsg =
    'Hello Senger Learning Academy, I would like to enquire about admission and courses.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${SITE.whatsappNumber}?text=${text}`;
}
