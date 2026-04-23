/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ChevronRight } from 'lucide-react';
import { NEIGHBORHOODS } from '../constants';

export default function NeighborhoodGuides() {
  return (
    <section id="neighborhoods" className="py-32 bg-[#0A0A0A] px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-12 sm:mb-20">
          <div className="max-w-xl">
            <span className="text-[#D4AF37] uppercase tracking-[0.4em] text-[10px] sm:text-xs font-semibold mb-4 block underline underline-offset-8">
              Exploration
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-light text-white leading-tight">
              Neighborhood <span className="italic font-serif">Guides</span>
            </h2>
          </div>
          <p className="text-white/30 max-w-md font-light text-xs sm:text-sm italic tracking-tight leading-relaxed">
            Unlock the secrets of Accra's most elite suburbs from those who know them best.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-px bg-[#1A1A1A] md:bg-white/5 border-white/5">
          {NEIGHBORHOODS.map((guide) => (
            <div 
              key={guide.id}
              className="bg-black/40 group relative overflow-hidden"
            >
              <div className="aspect-[3/4] relative">
                <img
                  src={guide.image}
                  alt={guide.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.4] group-hover:brightness-[0.6]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 p-10 flex flex-col justify-end">
                  <h3 className="text-3xl font-light text-white mb-4 uppercase tracking-tighter">
                    {guide.name}
                  </h3>
                  <p className="text-white/70 text-sm font-light mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {guide.description}
                  </p>
                  
                  <ul className="flex flex-wrap gap-2 mb-8">
                    {guide.highlights.map(h => (
                      <li key={h} className="text-[10px] text-[#D4AF37] border border-[#D4AF37]/30 px-2 py-1 uppercase tracking-widest bg-black/50">
                        {h}
                      </li>
                    ))}
                  </ul>

                  <button className="flex items-center gap-2 text-white text-xs uppercase tracking-[0.3em] group-hover:text-[#D4AF37] transition-colors">
                    View Guide <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
