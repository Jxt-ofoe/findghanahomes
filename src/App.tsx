/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ListingsGrid from './components/ListingsGrid';
import ServicesSection from './components/ServicesSection';
import TrustSection from './components/TrustSection';
import NeighborhoodGuides from './components/NeighborhoodGuides';
import ContactSection from './components/ContactSection';
import WhatsAppButton from './components/WhatsAppButton';
import { CurrencyProvider } from './CurrencyContext';

export default function App() {
  return (
    <CurrencyProvider>
      <div className="min-h-screen bg-[#0F0F0F] text-white font-sans selection:bg-[#D4AF37] selection:text-black border-4 md:border-[12px] border-[#1A1A1A]">
        <Navbar />
        
        <main>
          <Hero />
          
          <div className="relative">
            {/* Subtle light leak effects for luxury atmosphere */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#D4AF37]/5 blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#D4AF37]/5 blur-[120px] pointer-events-none" />
            
            <ListingsGrid />
            <ServicesSection />
            <TrustSection />
            <NeighborhoodGuides />
            <ContactSection />
          </div>
        </main>

        <footer className="py-20 bg-black border-t border-white/5 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="text-center md:text-left">
              <span className="text-xl font-bold tracking-tighter text-white uppercase italic">
                FindGhana<span className="text-[#D4AF37]">Homes</span>
              </span>
              <p className="text-white/30 text-xs mt-2 font-light">
                © 2026 FindGhanaHomes. All rights reserved. <br />
                The Luxury Standard in West African Real Estate.
              </p>
            </div>
            
            <div className="flex gap-8">
              {['Instagram', 'LinkedIn', 'YouTube'].map(social => (
                <a key={social} href="#" className="text-[10px] uppercase tracking-[0.2em] text-white/40 hover:text-[#D4AF37] transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>
        </footer>

        <WhatsAppButton />
      </div>
    </CurrencyProvider>
  );
}
