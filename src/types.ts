/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PropertyType = 'Apartment' | 'House' | 'Villa' | 'Land' | 'Commercial';
export type ListingCategory = 'Buy' | 'Rent' | 'Invest';

export interface Property {
  id: string;
  title: string;
  description: string;
  priceUSD: number;
  location: string;
  suburb: string;
  type: PropertyType;
  category: ListingCategory;
  bedrooms?: number;
  bathrooms?: number;
  areaSqm: number;
  images: string[];
  amenities?: string[];
  featured: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface NeighborhoodGuide {
  id: string;
  name: string;
  description: string;
  image: string;
  highlights: string[];
}
