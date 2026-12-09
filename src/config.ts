// ─────────────────────────────────────────────────────────────
// Site-wide settings. Change these values; every page updates.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Mico Ceylon Organics',
  legalName: 'Mico Ceylon Organics (Private) Ltd',
  tagline: 'Best from the nature',
  founded: '2015',
  url: 'https://micoceylonorganics.lk',
  lang: 'en',
  email: 'info@micoceylonorganics.lk',
  phones: [
    { label: '+94 033 228 24 29', href: 'tel:+94332282429' },
    { label: '+94 775 255 355', href: 'tel:+94775255355' },
  ],
  whatsapp: '94775255355', // international format, no + or spaces
  address: {
    street: 'Pitadepalawaththa, Yatawaka, Urapola',
    city: 'Gampaha',
    postalCode: '11126',
    country: 'Sri Lanka',
    countryCode: 'LK',
  },
  // Add the real profile links when ready. Empty ones are hidden.
  social: {
    facebook: '',
    linkedin: '',
    instagram: '',
    youtube: '',
  },
};

// ─── Demo mode ───────────────────────────────────────────────
// While true, a slim notice tells visitors this is a preview, and the
// forms show a "demo" confirmation instead of sending. Every invented
// value is listed in DEMO-CONTENT.md and tagged `// DEMO` in the code.
// Set to false only after Mico has confirmed or replaced that content.
export const demo = {
  enabled: true,
  notice: 'Preview site. Some figures, certificates and photos are sample content until Mico confirms them.',
};

// Logo concept in use (1–6, see public/images/brand/). Swap the number to change it everywhere.
const logoConcept = 1;
export const brand = {
  logo: `/images/brand/logo-${logoConcept}.png`,
  logoWhite: `/images/brand/logo-${logoConcept}-white.png`,
};

// Forms are sent by Web3Forms (free plan available): https://web3forms.com
// 1. Create an access key for info@micoceylonorganics.lk on that site.
// 2. Paste it below. Until then, forms show a "not connected yet" notice.
export const forms = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: '', // e.g. 'a1b2c3d4-....'
};

// Google Analytics 4 measurement ID, e.g. 'G-XXXXXXXXXX'.
// Loaded only after the visitor accepts cookies.
export const analyticsId = '';

// Production process video. Paste a YouTube video ID (the part after v=).
export const processVideoId = '';

export const waLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
