export type ProductCategory =
  | 'All Items'
  | 'Pipes & Fittings (CPVC/UPVC/GI)'
  | 'Taps, Showers & Mixers'
  | 'Sanitaryware & Basins'
  | 'Water Tanks & Motors';

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All Items'>;
  spec: string;
  unitLabel: string;
  image: string;
  imageAlt: string;
}

export interface BookingDetails {
  fullName: string;
  mobile: string;
  address: string;
  visitTime: string;
  services: string[];
  description: string;
}

export const STORE_INFO = {
  name: 'Fauji Hardware & Sanitary Store',
  shortName: 'Fauji Hardware & Sanitary',
  tagline: 'Complete Plumbing Supplies, Sanitaryware & Fast Home Plumber Repair Services.',
  serviceTag: 'Hamesha Taiyar Service',
  address: 'Near Abdulla Masjid, Mubarikpur, Punhana, Nuh, Haryana',
  hours: 'Open Daily: 8:00 AM – 8:00 PM',
  callDisplay: '+91 83988 27635',
  callHref: 'tel:+918398827635',
  whatsappDisplay: '+91 90508 69178',
  whatsappDigits: '919050869178',
  whatsappBaseUrl: 'https://wa.me/919050869178',
};

export const CATEGORIES: ProductCategory[] = [
  'All Items',
  'Pipes & Fittings (CPVC/UPVC/GI)',
  'Taps, Showers & Mixers',
  'Sanitaryware & Basins',
  'Water Tanks & Motors',
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'cpvc-upvc-pipes',
    name: 'CPVC & UPVC Pipes & Elbows',
    category: 'Pipes & Fittings (CPVC/UPVC/GI)',
    spec: 'Heavy-duty leak-proof piping for hot and cold water lines with standard elbows, tees & couplers.',
    unitLabel: 'Lengths / Pcs',
    image: '/src/assets/images/product_cpvc_pipes_1798040466548.jpg',
    imageAlt: 'Stacked cream CPVC and white UPVC plumbing pipes with elbows and tee fittings',
  },
  {
    id: 'brass-wall-mixers',
    name: 'Brass & Chrome Wall Mixers / Taps',
    category: 'Taps, Showers & Mixers',
    spec: 'Rust-free modern bathroom & kitchen taps with smooth quarter-turn brass spindles and chrome finish.',
    unitLabel: 'Sets / Pcs',
    image: '/src/assets/images/product_wall_mixer_1798040468754.jpg',
    imageAlt: 'Modern polished chrome and brass bathroom wall mixer faucet with lever handles',
  },
  {
    id: 'rain-showers-faucets',
    name: 'Overhead Rain Showers & Health Faucets',
    category: 'Taps, Showers & Mixers',
    spec: 'High-flow stainless steel rain shower heads paired with leak-free health faucet jet spray sets.',
    unitLabel: 'Sets',
    image: '/src/assets/images/product_rain_shower_1798040467794.jpg',
    imageAlt: 'Stainless steel square overhead rain shower head and brushed chrome handheld health faucet',
  },
  {
    id: 'ceramic-basins-commodes',
    name: 'Ceramic Wash Basins & Western Commodes',
    category: 'Sanitaryware & Basins',
    spec: 'Stain-resistant glossy white ceramic wash basins and durable dual-flush western commode suites.',
    unitLabel: 'Units',
    image: '/src/assets/images/product_ceramic_basin_1798040467626.jpg',
    imageAlt: 'Glossy white ceramic tabletop wash basin beside a modern one-piece western commode',
  },
  {
    id: 'water-tanks-valves',
    name: 'Multi-Layer Water Storage Tanks & Ball Valves',
    category: 'Water Tanks & Motors',
    spec: 'UV-stabilized overhead water storage tanks with solid brass and red-handle CPVC ball valves.',
    unitLabel: 'Tanks / Valves',
    image: '/src/assets/images/product_water_tank_1798040468666.jpg',
    imageAlt: 'Heavy-duty dark blue multi-layer water storage tank with brass and CPVC ball valves',
  },
  {
    id: 'teflon-solvent-wrenches',
    name: 'Teflon Tape, Solvent Cement & Pipe Wrenches',
    category: 'Pipes & Fittings (CPVC/UPVC/GI)',
    spec: 'Fast-setting solvent cement, high-density PTFE thread seal tape, GI fittings & steel wrenches.',
    unitLabel: 'Pcs / Packs',
    image: '/src/assets/images/product_plumbing_tools_1798040467984.jpg',
    imageAlt: 'Steel pipe wrench, blue PTFE Teflon tape rolls, solvent cement tin, and brass hex fittings',
  },
];

export const PLUMBER_SERVICES: string[] = [
  'Tap / Pipe Leakage Repair',
  'New Bathroom / Kitchen Fitting',
  'Water Tank & Motor Installation',
  'Blocked Drain / Sink Repair',
  'Geyser & RO Pipe Connection',
];

export const VISIT_TIME_OPTIONS: string[] = [
  'Urgent / Within 2 Hours',
  'Morning',
  'Evening',
];

export const TRUST_HIGHLIGHTS = [
  'Genuine Branded Fittings',
  'Same-Day Plumber Visit',
  'Retail Counter Sale',
  'Mubarikpur & Punhana Service Area',
];

export function buildGeneralWhatsAppUrl(): string {
  const text = `Hello ${STORE_INFO.name}, I would like to inquire about plumbing items or book a home plumber near Mubarikpur / Punhana.`;
  return `${STORE_INFO.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}

export function buildInquiryWhatsAppUrl(
  items: {product: ProductItem; quantity: number}[],
  customerNote?: string
): string {
  const lines = [
    `Hello ${STORE_INFO.name},`,
    '',
    'I would like to check availability & retail price for these items:',
    ...items.map((item, idx) => `${idx + 1}. ${item.product.name} — Qty: ${item.quantity}`),
  ];

  if (customerNote && customerNote.trim()) {
    lines.push('', `Village / Note: ${customerNote.trim()}`);
  }

  lines.push('', 'Please share today’s retail prices and availability.');
  return `${STORE_INFO.whatsappBaseUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildBookingWhatsAppUrl(details: BookingDetails): string {
  const serviceText =
    details.services.length > 0 ? details.services.join(', ') : 'General Plumbing Repair';

  const lines = [
    `*Plumber Booking — ${STORE_INFO.name}*`,
    `_(${STORE_INFO.serviceTag})_`,
    '',
    `Name: ${details.fullName.trim() || 'Not provided'}`,
    `Mobile: ${details.mobile.trim() || 'Not provided'}`,
    `Address: ${details.address.trim() || 'Mubarikpur, Punhana'}`,
    `Preferred Time: ${details.visitTime}`,
    `Service Needed: ${serviceText}`,
  ];

  if (details.description.trim()) {
    lines.push(`Issue Details: ${details.description.trim()}`);
  }

  lines.push('', 'Please confirm plumber availability and visit time.');
  return `${STORE_INFO.whatsappBaseUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
}
