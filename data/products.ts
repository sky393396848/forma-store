import { Product } from '@/types'

export const products: Product[] = [
  {
    id: '1',
    slug: 'arc-pro',
    name: 'Arc Pro',
    tagline: 'Precision engineered for those who demand more.',
    description:
      'Arc Pro is built for the relentless. Crafted from aerospace-grade aluminum with a matte finish that resists fingerprints and time. Every edge, every curve — intentional.',
    badge: 'New',
    images: [
      'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80',
      'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800&q=80',
      'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80',
    ],
    specs: [
      { label: 'Material', value: 'Aerospace-grade aluminum' },
      { label: 'Finish', value: 'Matte anodized' },
      { label: 'Weight', value: '320g' },
      { label: 'Dimensions', value: '240 × 120 × 18mm' },
      { label: 'Warranty', value: '3 years' },
    ],
    features: [
      {
        title: 'Zero Compromise Build',
        description: 'CNC-machined from a single billet of aluminum. No seams, no shortcuts.',
      },
      {
        title: 'Matte Anodized Finish',
        description: 'Scratch-resistant surface that looks better with age.',
      },
      {
        title: 'Precision Tolerances',
        description: 'Every component fits within ±0.01mm. You feel the difference.',
      },
    ],
    featured: true,
    category: 'Accessories',
  },
  {
    id: '2',
    slug: 'void-case',
    name: 'Void Case',
    tagline: 'Protection without compromise.',
    description:
      "The Void Case wraps your device in military-grade protection while maintaining a profile so slim you forget it's there. Available in three colorways.",
    badge: 'Bestseller',
    images: [
      'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800&q=80',
      'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&q=80',
    ],
    specs: [
      { label: 'Material', value: 'Polycarbonate + TPU' },
      { label: 'Drop Protection', value: 'MIL-STD-810G (2m)' },
      { label: 'Thickness', value: '1.2mm' },
      { label: 'Weight', value: '28g' },
      { label: 'Colors', value: 'Obsidian, Ash, Bone' },
    ],
    features: [
      {
        title: 'MIL-SPEC Drop Protection',
        description: 'Tested to survive 2-meter drops on concrete. Certified.',
      },
      {
        title: 'Ultra-Slim Profile',
        description: 'At 1.2mm, it adds virtually nothing to your device.',
      },
      {
        title: 'Wireless Charging Compatible',
        description: 'No need to remove the case. Ever.',
      },
    ],
    featured: true,
    category: 'Cases',
  },
  {
    id: '3',
    slug: 'lumen-desk',
    name: 'Lumen Desk',
    tagline: 'Light your workspace. Own your focus.',
    description:
      'Lumen Desk delivers tunable white light from 2700K to 6500K with zero flicker. Designed for creators, engineers, and anyone who spends serious time at a desk.',
    badge: 'Limited',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a35f0c4e8?w=800&q=80',
    ],
    specs: [
      { label: 'Color Temperature', value: '2700K – 6500K' },
      { label: 'Brightness', value: '1200 lux @ 50cm' },
      { label: 'Flicker', value: 'Zero (PWM-free)' },
      { label: 'Power', value: '24W' },
      { label: 'Connectivity', value: 'USB-C + Touch dimmer' },
    ],
    features: [
      {
        title: 'Tunable White Light',
        description: 'Shift from warm amber to cool daylight with a single touch.',
      },
      {
        title: 'Zero Flicker Technology',
        description: 'PWM-free driver eliminates eye strain during long sessions.',
      },
      {
        title: 'Minimal Footprint',
        description: 'Magnetic base. Adjustable arm. Takes up less space than a coffee mug.',
      },
    ],
    featured: true,
    category: 'Lighting',
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured)
}
