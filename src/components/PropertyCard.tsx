/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Bed, Bath, Square, MapPin } from 'lucide-react';
import { Property } from '../types';
import { useCurrency } from '../CurrencyContext';

interface PropertyCardProps {
  property: Property;
  onView: (p: Property) => void;
}

export default function PropertyCard({ property, onView }: PropertyCardProps) {
  const { formatPrice } = useCurrency();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onClick={() => onView(property)}
      className="group bg-[#121212] border border-white/10 overflow-hidden hover:border-[#D4AF37] transition-all duration-500 rounded-sm cursor-pointer"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 grayscale-[0.2] group-hover:grayscale-0"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-6 left-6 flex gap-2">
          <span className="bg-[#D4AF37] text-black text-[9px] font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-sm shadow-xl">
            {property.category}
          </span>
        </div>
      </div>

      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-3xl font-serif italic text-white group-hover:text-[#D4AF37] transition-colors leading-tight">
            {property.title}
          </h3>
          <p className="text-xl font-sans font-light tracking-tighter text-[#D4AF37]">
            {formatPrice(property.priceUSD)}
          </p>
        </div>
        
        <div className="flex items-center gap-2 text-white/40 text-[10px] uppercase tracking-[0.2em] mb-8">
          <MapPin className="w-3 h-3 text-[#D4AF37]" />
          {property.location}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-6 text-white/30">
          <div className="flex gap-8">
            {property.bedrooms && (
              <div className="flex items-center gap-2">
                <Bed className="w-4 h-4 text-[#D4AF37]/50" />
                <span className="text-[10px] uppercase font-bold tracking-widest">{property.bedrooms} Beds</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Square className="w-4 h-4 text-[#D4AF37]/50" />
              <span className="text-[10px] uppercase font-bold tracking-widest">{property.areaSqm} sqm</span>
            </div>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onView(property);
            }}
            className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] border-b border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all pb-1"
          >
            View Details
          </button>
        </div>
      </div>
    </motion.div>
  );
}
