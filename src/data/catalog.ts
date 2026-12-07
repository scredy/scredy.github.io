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
    image: '',
    photoHint: 'Dried mango strips and banana coins',
  },
  {
    slug: 'fruit-powders',
    name: 'Fruit powders and flour',
    short: 'Banana, mango, pineapple, papaya and jackfruit powders, plus green banana flour.',
    intro:
      'Organic fruit powders and flours for bakery, beverage, confectionery and food manufacturing.',
    image: '',
    photoHint: 'Fruit powders in bowls',
  },
  {
    slug: 'canned-bottled',
    name: 'Canned and bottled fruit',
    short: 'Fruit in natural juice, mango puree, young jackfruit and banana blossom in brine.',
    intro:
      'Organic fruit in natural pineapple or mango juice, fruit puree, and jackfruit and banana blossom in brine. Jars, cans and vacuum pouches.',
    image: '',
    photoHint: 'Jars and cans of fruit',
  },
  {
    slug: 'king-coconut-water',
    name: 'King coconut water',
    short: 'Natural, or blended with pineapple, passion fruit or lemongrass. 350 ml.',
    intro:
      'Organic Sri Lankan king coconut water, natural or blended with fruit juice and herbs. 350 ml bottles.',
    image: '',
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

// Wording for "issuer" and "covers" is generic until Mico confirms the exact details.
export const certifications: Certification[] = [
  { code: 'BRC', name: 'BRCGS Food Safety', issuer: '[Certification body – to confirm]', covers: 'Global standard for food safety and quality management in manufacturing.', pdf: '', logo: '' },
  { code: 'EU Organic', name: 'EU Organic', issuer: '[Certification body – to confirm]', covers: 'Organic production and processing for sale in the European Union.', pdf: '', logo: '' },
  { code: 'USDA Organic', name: 'USDA Organic (NOP)', issuer: '[Certification body – to confirm]', covers: 'Organic production and handling under the US National Organic Program.', pdf: '', logo: '' },
  { code: 'ISO 22000', name: 'ISO 22000:2018', issuer: '[Certification body – to confirm]', covers: 'Food safety management system across the supply chain.', pdf: '', logo: '' },
  { code: 'HACCP', name: 'HACCP', issuer: '[Certification body – to confirm]', covers: 'Hazard analysis and critical control points for food safety.', pdf: '', logo: '' },
  { code: 'Kosher', name: 'Kosher', issuer: '[Certification body – to confirm]', covers: 'Products prepared in line with kosher dietary requirements.', pdf: '', logo: '' },
  { code: 'ROC', name: 'ROC', issuer: '[Certification body – to confirm]', covers: '[Scope – to confirm with Mico]', pdf: '', logo: '' },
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
  { title: 'Receiving fruit', body: 'Fresh organic fruit arrives from partner farms and is inspected.' },
  { title: 'Washing and cutting', body: 'Fruit is cleaned, peeled and cut to the buyer’s specification.' },
  { title: 'Drying or canning', body: 'Controlled dehydration, or filling in natural juice or brine.' },
  { title: 'Quality control', body: 'Colour, sweetness and moisture are checked on every batch.' },
  { title: 'Packing and export', body: 'Packed in bulk, retail or private label, with export documents.' },
];
