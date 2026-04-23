/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Property, Testimonial, NeighborhoodGuide } from './types';

export const USD_TO_GHS = 12.5; // Example conversion rate

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'The Obsidian Villa',
    description: 'A masterpiece of modern architecture featuring smart home technology and a private cinema.',
    priceUSD: 1200000,
    location: 'East Legon, Accra',
    suburb: 'East Legon',
    type: 'Villa',
    category: 'Buy',
    bedrooms: 5,
    bathrooms: 6,
    areaSqm: 650,
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1600'],
    amenities: ['Smart Home', 'Private Cinema', 'Infinity Pool', 'Wine Cellar', '24/7 Security'],
    featured: true,
  },
  {
    id: '2',
    title: 'Skyline Penthouse',
    description: 'Unparalleled views of the Accra skyline with floor-to-ceiling windows and elite finishes.',
    priceUSD: 850000,
    location: 'Airport Residential Area, Accra',
    suburb: 'Airport Residential',
    type: 'Apartment',
    category: 'Buy',
    bedrooms: 3,
    bathrooms: 4,
    areaSqm: 320,
    images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1600'],
    amenities: ['Panoramic Views', 'Gym Access', 'Concierge', 'Roof Terrace'],
    featured: true,
  },
  {
    id: '3',
    title: 'Cantonments Prime Land',
    description: 'Investment opportunity in the most sought-after neighborhood in Accra.',
    priceUSD: 2500000,
    location: 'Cantonments, Accra',
    suburb: 'Cantonments',
    type: 'Land',
    category: 'Invest',
    areaSqm: 1200,
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1600'],
    amenities: ['Walled & Gated', 'Title Registered', 'Direct Road Access'],
    featured: false,
  },
  {
    id: '4',
    title: 'The Gold Coast Estate',
    description: 'A contemporary luxury house with an expansive garden and guest wing.',
    priceUSD: 950000,
    location: 'Cantonments, Accra',
    suburb: 'Cantonments',
    type: 'House',
    category: 'Buy',
    bedrooms: 4,
    bathrooms: 5,
    areaSqm: 480,
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600'],
    amenities: ['Private Garden', 'Guest Wing', 'Modular Kitchen', 'Electric Fence'],
    featured: false,
  }
];

export const NEIGHBORHOODS: NeighborhoodGuide[] = [
  {
    id: 'east-legon',
    name: 'East Legon',
    description: 'The heartbeat of Accra luxury living, home to celebrities and elite professionals.',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1600',
    highlights: ['Premier Schools', 'Upscale Dining', 'Safe Community']
  },
  {
    id: 'cantonments',
    name: 'Cantonments',
    description: 'The capital\'s most prestigious residential suburb, hosting several diplomatic missions.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1600',
    highlights: ['Diplomatic Enclave', 'Quiet Streets', 'Security']
  },
  {
    id: 'airport-residential',
    name: 'Airport Residential',
    description: 'Premium convenience meets high-end living in the center of the business district.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600',
    highlights: ['Proximity to Airport', 'Business Hub', 'Modern High-rises']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Kwame Mensah',
    role: 'CEO, TechBase Ghana',
    content: 'FindGhanaHomes provided an unparalleled service. Their integrity and efficiency in securing our corporate residence were world-class.',
    avatar: 'https://i.pravatar.cc/150?u=kwame'
  },
  {
    id: '2',
    name: 'Sarah Osei',
    role: 'Real Estate Investor',
    content: 'The free architectural design service saved us thousands. They don\'t just sell homes; they help you build wealth.',
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  }
];
