/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Landmark, Phone, Globe } from 'lucide-react';
import { useCurrency } from '../CurrencyContext';

const NAV_ITEMS = [
  { label: 'Buy', href: '#listings' },
  { label: 'Rent', href: '#listings' },
  { label: 'Invest', href: '#listings' },
  { label: 'Services', href: '#services' },
  { label: 'Guides', href: '#neighborhoods' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { currency, setCurrency } = useCurrency();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#D4AF37] rotate-44 flex items-center justify-center shrink-0 shadow-lg">
            <span className="text-[#0F0F0F] font-bold -rotate-44 text-[10px] tracking-tight">FH</span>
          </div>
          <span className="text-xl font-bold tracking-[0.2em] text-white uppercase italic">
            FindGhana<span className="text-[#D4AF37]">Homes</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[11px] uppercase tracking-[0.15em] font-sans font-light text-white/70 hover:text-[#D4AF37] transition-all hover:translate-y-[-1px]"
            >
              {item.label}
            </a>
          ))}
          
          <div className="h-4 w-px bg-white/20 mx-2"></div>

          <div className="flex items-center bg-white/5 p-1 rounded-full border border-white/10 backdrop-blur-md">
            <button
              onClick={() => setCurrency('USD')}
              className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest transition-all ${
                currency === 'USD' ? 'bg-[#D4AF37] text-black' : 'text-white/50'
              }`}
            >
              USD
            </button>
            <button
              onClick={() => setCurrency('GHS')}
              className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest transition-all ${
                currency === 'GHS' ? 'bg-[#D4AF37] text-black' : 'text-white/50'
              }`}
            >
              GHS
            </button>
          </div>
          
          <a 
            href="#contact"
            className="bg-[#D4AF37] text-black px-6 py-2.5 rounded-sm text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white transition-all shadow-xl"
          >
            Inquire
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-black border-b border-white/10 px-6 py-10 flex flex-col gap-6"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-light text-white"
              >
                {item.label}
              </a>
            ))}
            <div className="flex gap-4 pt-6 border-t border-white/10">
              <button 
                onClick={() => setCurrency('USD')}
                className={`flex-1 py-3 text-center rounded-sm ${currency === 'USD' ? 'bg-[#D4AF37] text-black' : 'border border-white/20 text-white'}`}
              >
                USD
              </button>
              <button 
                onClick={() => setCurrency('GHS')}
                className={`flex-1 py-3 text-center rounded-sm ${currency === 'GHS' ? 'bg-[#D4AF37] text-black' : 'border border-white/20 text-white'}`}
              >
                GHS
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
