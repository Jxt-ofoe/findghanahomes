/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PROPERTIES } from '../constants';
import PropertyCard from './PropertyCard';
import PropertyModal from './PropertyModal';
import { Property, PropertyType } from '../types';

const CATEGORIES: PropertyType[] = ['Apartment', 'Villa', 'Land', 'Commercial', 'House'];

export default function ListingsGrid() {
  const [activeFilter, setActiveFilter] = useState<PropertyType | 'All'>('All');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const filteredProperties = PROPERTIES.filter(p => 
    activeFilter === 'All' ? true : p.type === activeFilter
  );

  return (
    <section id="listings" className="py-20 sm:py-32 bg-black px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-12 sm:mb-20">
          <div className="max-w-xl">
            <span className="text-[#D4AF37] uppercase tracking-[0.4em] text-[10px] sm:text-xs font-semibold mb-4 block underline underline-offset-8">
              Curation
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-white leading-tight">
              Luxury <span className="italic font-serif">Listings</span>
            </h2>
          </div>

          <div className="w-full md:w-auto overflow-x-auto no-scrollbar pb-4 md:pb-0">
            <div className="flex flex-nowrap md:flex-wrap gap-2 min-w-max md:min-w-0">
              <button
                onClick={() => setActiveFilter('All')}
                className={`px-6 py-2 text-[10px] uppercase tracking-widest font-bold font-sans transition-all border rounded-full border-white/10 ${
                  activeFilter === 'All' 
                    ? 'bg-[#D4AF37] border-[#D4AF37] text-black' 
                    : 'text-white/40 hover:text-white hover:border-white/40'
                }`}
              >
                All
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-6 py-2 text-[10px] uppercase tracking-widest font-bold font-sans transition-all border rounded-full border-white/10 ${
                    activeFilter === cat 
                      ? 'bg-[#D4AF37] border-[#D4AF37] text-black' 
                      : 'text-white/40 hover:text-white hover:border-white/40'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {filteredProperties.map((property) => (
            <PropertyCard 
              key={property.id} 
              property={property} 
              onView={(p) => setSelectedProperty(p)}
            />
          ))}
        </div>

        <PropertyModal 
          property={selectedProperty} 
          onClose={() => setSelectedProperty(null)} 
        />

        {filteredProperties.length === 0 && (
          <div className="text-center py-20 text-white/30 uppercase tracking-widest text-sm">
            No properties found in this category
          </div>
        )}
      </div>
    </section>
  );
}
