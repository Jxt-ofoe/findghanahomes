/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Building2, ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen border-b border-white/10 flex flex-col md:grid md:grid-cols-12 bg-[#0F0F0F] pt-20 overflow-hidden">
      {/* Left Content (7/12) */}
      <div className="col-span-7 flex flex-col justify-center px-10 lg:px-24 py-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[#D4AF37] font-sans text-[10px] tracking-[0.3em] uppercase mb-4 block">
            The #1 Real Estate Authority
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-[100px] leading-[1] mb-6 sm:mb-10 font-serif italic text-white uppercase sm:normal-case">
            Elite Living <br className="hidden sm:block" /> 
            <span className="text-[#D4AF37] not-italic">Redefined.</span>
          </h1>
          
          <div className="bg-white/5 border border-white/10 p-1 flex flex-col sm:flex-row items-stretch sm:items-center max-w-2xl backdrop-blur-md shadow-2xl">
            <input 
              type="text" 
              placeholder="Area (e.g. East Legon)..." 
              className="bg-transparent flex-1 px-4 sm:px-6 py-4 text-sm font-sans focus:outline-none text-white placeholder:text-white/30" 
            />
            <div className="flex border-t sm:border-t-0 sm:border-l border-white/10">
              <select className="flex-1 bg-transparent px-4 sm:px-6 py-4 text-[9px] font-sans uppercase tracking-[0.2em] text-[#D4AF37] outline-none cursor-pointer">
                <option className="bg-[#0F0F0F]">Type</option>
                <option className="bg-[#0F0F0F]">Villa</option>
                <option className="bg-[#0F0F0F]">Apartment</option>
              </select>
              <button className="bg-[#D4AF37] text-black px-8 sm:px-10 py-4 sm:py-5 font-bold uppercase text-[10px] tracking-[0.2em] font-sans hover:bg-white transition-all whitespace-nowrap">
                Search
              </button>
            </div>
          </div>

          <div className="mt-8 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 border-t border-white/10 pt-8 sm:pt-10">
            <div>
              <h4 className="text-[#D4AF37] uppercase text-[9px] tracking-[0.2em] mb-2 font-sans font-bold">Residences</h4>
              <div className="flex flex-wrap gap-x-2 text-[10px] font-sans text-white/40 italic">
                <span>Cantonments</span> • <span>East Legon</span>
              </div>
            </div>
            <div className="hidden sm:block">
              <h4 className="text-[#D4AF37] uppercase text-[10px] tracking-[0.2em] mb-3 font-sans font-bold">Market Intelligence</h4>
              <p className="text-[11px] font-serif italic leading-relaxed text-white/40 max-w-[200px]">
                "Impeccable integrity and strategic insight for your global portfolio."
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Visual (5/12) */}
      <div className="col-span-5 bg-[#1A1A1A] relative flex flex-col border-l border-white/10">
        <div className="absolute inset-0 grayscale-[0.3] opacity-60">
           <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200"
            alt="Elite Accra Villa"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="absolute top-10 right-10 z-10 w-full max-w-[320px]">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-black/60 backdrop-blur-xl p-8 border-l-4 border-[#D4AF37] shadow-2xl"
          >
            <p className="text-[#D4AF37] text-[10px] font-sans uppercase tracking-[0.3em] mb-2 font-bold">Featured Listing</p>
            <h3 className="text-2xl font-serif mb-4 italic text-white leading-tight">The Ivory Villa, Cantonments</h3>
            <p className="text-xl font-sans text-white/90 font-light mb-6 tracking-tighter">$1,250,000</p>
            <button className="flex items-center gap-2 text-[#D4AF37] text-[10px] uppercase tracking-[0.2em] font-bold group">
              View Details <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        <div className="mt-auto h-48 grid grid-cols-2 relative z-20 border-t border-white/10">
          <button className="p-8 border-r border-white/10 flex flex-col justify-center text-left group bg-[#D4AF37] hover:bg-white transition-all duration-500">
            <span className="text-[10px] uppercase tracking-[0.2em] text-black/50 mb-1 font-sans font-bold">Landlord Portal</span>
            <span className="text-black font-bold uppercase text-xs font-sans underline underline-offset-8">Property Registration</span>
          </button>
          <button className="p-8 flex flex-col justify-center text-left group bg-black hover:bg-[#D4AF37] transition-all duration-500">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-1 font-sans font-bold">Immediate Action</span>
            <span className="text-white font-bold uppercase text-xs font-sans group-hover:text-black">Schedule A Viewing</span>
          </button>
        </div>
      </div>
    </section>
  );
}
