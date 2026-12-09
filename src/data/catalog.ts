import { photo } from '../lib/photo';
// Product categories, certifications and other shared lists.

export type Category = {
  slug: string;
  name: string;
  short: string;
  intro: string;
  image: string; // path under /public, e.g. '/images/categories/dried.webp'; empty = placeholder
  photoHint: string;
};

export const categories: Category[] = [
  {
    slug: 'dehydrated-fruit',
    name: 'Dehydrated fruit',
    short: 'Pineapple, mango, banana, jackfruit and papaya in rings, strips, dices and halves.',
    intro:
      'Organic dehydrated tropical fruit, dried in our own facility in Gampaha. Available in a range of cuts and sizes, in bulk, retail or private label packs.',
    image: photo('cat-dehydrated', '/images/scenes/range-mango.webp'),
    photoHint: 'Dried mango strips and banana coins',
  },
  {
    slug: 'fruit-powders',
    name: 'Fruit powders and flour',
    short: 'Banana, mango, pineapple, papaya and jackfruit powders, plus green banana flour.',
    intro:
      'Organic fruit powders and flours for bakery, beverage, confectionery and food manufacturing.',
    image: photo('cat-powders', '/images/scenes/group-powders.webp'),
    photoHint: 'Fruit powders in bowls',
  },
  {
    slug: 'canned-bottled',
    name: 'Canned and bottled fruit',
    short: 'Fruit in natural juice, mango puree, young jackfruit and banana blossom in brine.',
    intro:
      'Organic fruit in natural pineapple or mango juice, fruit puree, and jackfruit and banana blossom in brine. Jars, cans and vacuum pouches.',
    image: photo('cat-canned', '/images/scenes/group-canned.webp'),
    photoHint: 'Jars and cans of fruit',
  },
  {
    slug: 'king-coconut-water',
    name: 'King coconut water',
    short: 'Natural, or blended with pineapple, passion fruit or lemongrass. 350 ml.',
    intro:
      'Organic Sri Lankan king coconut water, natural or blended with fruit juice and herbs. 350 ml bottles.',
    image: photo('cat-coconut', '/images/scenes/group-coconut.webp'),
    photoHint: 'King coconut water bottles',
  },
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);

export type Certification = {
  code: string;
  name: string;
  issuer: string; // to confirm with Mico
  covers: string; // to confirm with Mico
  pdf: string; // path under /public, e.g. '/downloads/certificates/brc.pdf'; empty = "coming soon"
  logo: string; // path under /public; empty = text badge
};

// DEMO: issuer wording is generic until Mico confirms the exact body for each certificate.
export const certifications: Certification[] = [
  { code: 'BRC', name: 'BRCGS Food Safety', issuer: 'Accredited third-party certification body' /* DEMO */, covers: 'Global standard for food safety and quality management in manufacturing.', pdf: '', logo: '' },
  { code: 'EU Organic', name: 'EU Organic', issuer: 'Accredited third-party certification body' /* DEMO */, covers: 'Organic production and processing for sale in the European Union.', pdf: '', logo: '' },
  { code: 'USDA Organic', name: 'USDA Organic (NOP)', issuer: 'Accredited third-party certification body' /* DEMO */, covers: 'Organic production and handling under the US National Organic Program.', pdf: '', logo: '' },
  { code: 'ISO 22000', name: 'ISO 22000:2018', issuer: 'Accredited third-party certification body' /* DEMO */, covers: 'Food safety management system across the supply chain.', pdf: '', logo: '' },
  { code: 'HACCP', name: 'HACCP', issuer: 'Accredited third-party certification body' /* DEMO */, covers: 'Hazard analysis and critical control points for food safety.', pdf: '', logo: '' },
  { code: 'Kosher', name: 'Kosher', issuer: 'Accredited third-party certification body' /* DEMO */, covers: 'Products prepared in line with kosher dietary requirements.', pdf: '', logo: '' },
  { code: 'ROC', name: 'ROC', issuer: 'Accredited third-party certification body' /* DEMO */, covers: 'Registration and compliance for food export.' /* DEMO */, pdf: '', logo: '' },
  // FDA registration: add here once confirmed.
];

export const stats: { big: string; label: string; count?: number; suffix?: string }[] = [
  { big: '2015', label: 'Established in Gampaha, Sri Lanka' },
  { big: '20 MT', count: 20, suffix: ' MT', label: 'Dried fruit produced per month' },
  { big: '100,000', count: 100000, suffix: '', label: 'Canned and bottled units per month' },
  { big: 'No. 1', label: 'Largest dried banana producer in Sri Lanka, with year-round supply' },
];

export const whyMico = [
  { title: 'Direct producer', body: 'We process and export ourselves, for long-term supply reliability.', icon: 'factory' },
  { title: 'Large-scale capacity', body: '20 MT of dried fruit and 100,000 canned or bottled units every month.', icon: 'chart' },
  { title: 'Smallholder farmer network', body: 'Sustainable sourcing from local organic smallholder farmers.', icon: 'leaf' },
  { title: 'Consistent quality', body: 'Uniform colour, natural sweetness and optimal moisture in every lot.', icon: 'star' },
  { title: 'Flexible packaging', body: 'Bulk, retail and custom private label packaging.', icon: 'box' },
];

export const processSteps = [
  { title: 'Receiving fruit', body: 'Fresh organic fruit arrives from partner farms and is inspected.', image: photo('process-receiving', '/images/scenes/banana-bunch.webp') },
  { title: 'Washing and cutting', body: 'Fruit is cleaned, peeled and cut to the buyer’s specification.', image: photo('process-cutting', '/images/scenes/mango-cheek.webp') },
  { title: 'Drying or canning', body: 'Controlled dehydration, or filling in natural juice or brine.', image: photo('process-drying', '/images/scenes/papaya-strips-table.webp') },
  { title: 'Quality control', body: 'Colour, sweetness and moisture are checked on every batch.', image: photo('process-quality', '/images/scenes/banana-coins-bowl.webp') },
  { title: 'Packing and export', body: 'Packed in bulk, retail or private label, with export documents.', image: photo('process-packing', '/images/scenes/range-mango.webp') },
];

// Extra photos shown on each product page, by fruit. First image = close-up, second = range shot.
// DEMO: built from Mico's packaging concept renders; replace with real product photography.
export const fruitPhotos: Record<string, { src: string; alt: string }[]> = {
  Banana: [
    { src: '/images/scenes/banana-coins-bowl.webp', alt: 'Dried banana coins in a wooden bowl' },
    { src: '/images/scenes/hero-banana.webp', alt: 'Mico dried banana range' },
    { src: '/images/scenes/banana-flour-bowl.webp', alt: 'Banana flour and banana dices' },
  ],
  Mango: [
    { src: '/images/scenes/mango-cheek.webp', alt: 'Fresh mango cut into cubes' },
    { src: '/images/scenes/range-mango.webp', alt: 'Mico dried mango range' },
    { src: '/images/scenes/mango-leaves.webp', alt: 'Mango leaves and dried mango strips' },
  ],
  Papaya: [
    { src: '/images/scenes/fresh-papaya.webp', alt: 'Fresh papaya and dried papaya strips' },
    { src: '/images/scenes/range-papaya.webp', alt: 'Mico dried papaya range' },
    { src: '/images/scenes/papaya-dices-bowl.webp', alt: 'Dried papaya dices in a bowl' },
  ],
  Jackfruit: [
    { src: '/images/scenes/young-jackfruit-cut.webp', alt: 'Young jackfruit, cut' },
    { src: '/images/scenes/range-jackfruit.webp', alt: 'Mico dried jackfruit range' },
    { src: '/images/scenes/young-jackfruit.webp', alt: 'Dried young jackfruit pack' },
  ],
  'Banana blossom': [
    { src: '/images/scenes/banana-blossom.webp', alt: 'Dried banana blossom pack' },
    { src: '/images/products/organic-banana-blossoms-in-brine.webp', alt: 'Banana blossom in brine' },
    { src: '/images/scenes/banana-bunch.webp', alt: 'Bananas from partner farms' },
  ],
  Pineapple: [
    { src: '/images/scenes/group-pineapple.webp', alt: 'Mico dried pineapple range' },
    { src: '/images/scenes/group-canned.webp', alt: 'Pineapple and mango in natural juice' },
    { src: '/images/scenes/group-powders.webp', alt: 'Mico fruit powders' },
  ],
  'King coconut': [
    { src: '/images/scenes/group-coconut.webp', alt: 'Mico king coconut water range' },
    { src: '/images/products/organic-king-coconut-water-natural.webp', alt: 'Natural king coconut water' },
    { src: '/images/products/organic-king-coconut-water-with-lemongrass.webp', alt: 'King coconut water with lemongrass' },
  ],
  'Mixed fruit': [
    { src: '/images/scenes/group-canned.webp', alt: 'Fruit in natural juice' },
    { src: '/images/scenes/fresh-papaya.webp', alt: 'Fresh papaya' },
    { src: '/images/scenes/mango-cheek.webp', alt: 'Fresh mango' },
  ],
};
