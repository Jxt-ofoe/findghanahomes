/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, MapPin, Phone, MessageSquare } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-32 bg-black px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-[#D4AF37] uppercase tracking-[0.4em] text-xs font-semibold mb-4 block">
              Inquiries
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-light text-white mb-8 sm:mb-12">
              Start Your <br className="hidden sm:block" /><span className="italic font-serif">Journey</span>
            </h2>

            <div className="space-y-8 sm:space-y-10">
              <div className="flex gap-4 sm:gap-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#121212] border border-white/10 flex items-center justify-center rounded-sm shrink-0">
                  <MapPin className="text-[#D4AF37] w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h4 className="text-white text-sm sm:text-base font-medium mb-1">Our Residence</h4>
                  <p className="text-white/50 text-xs sm:text-sm font-light">24 Abidjan Ave, East Legon<br />Accra, Ghana</p>
                </div>
              </div>

              <div className="flex gap-4 sm:gap-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#121212] border border-white/10 flex items-center justify-center rounded-sm shrink-0">
                  <Phone className="text-[#D4AF37] w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h4 className="text-white text-sm sm:text-base font-medium mb-1">Direct Line</h4>
                  <p className="text-white/50 text-xs sm:text-sm font-light">+233 50 703 5129</p>
                  <p className="text-[10px] text-[#D4AF37] uppercase tracking-widest mt-2 font-bold">Available 24/7 via WhatsApp</p>
                </div>
              </div>
            </div>

            <div className="mt-12 sm:mt-16 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
              {/* Google Maps Placeholder / Embed */}
              <div className="w-full h-48 sm:h-64 bg-[#121212] border border-white/10 rounded-sm overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center text-white/20 uppercase tracking-[0.3em] text-xs">
                  Google Maps Integration
                </div>
                <iframe
                  title="FindGhanaHomes Location"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  marginHeight={0}
                  marginWidth={0}
                  src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=24%20Abidjan%20Ave,%20Accra,%20Ghana+(FindGhanaHomes)&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                />
              </div>
            </div>
          </div>

          <div className="bg-[#121212] p-10 md:p-16 border border-white/10 rounded-sm">
             <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-2">
                   <label className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">Full Name</label>
                   <input 
                     type="text" 
                     className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-all"
                     placeholder="John Doe"
                   />
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">Inquiry Type</label>
                   <select 
                     className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-all appearance-none"
                   >
                     <option className="bg-[#121212]">Schedule a Viewing</option>
                     <option className="bg-[#121212]">Property Registration</option>
                     <option className="bg-[#121212]">Architectural Design</option>
                     <option className="bg-[#121212]">Construction Estimate</option>
                   </select>
                 </div>
               </div>
               
               <div className="space-y-2">
                 <label className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">Message</label>
                 <textarea 
                   rows={4}
                   className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-all resize-none"
                   placeholder="I am interested in your services for..."
                 />
               </div>

               <button className="w-full bg-[#D4AF37] text-black py-5 uppercase font-black tracking-[0.3em] text-sm hover:bg-white transition-all">
                 Send Inquiry
               </button>
             </form>
          </div>
        </div>
      </div>
    </section>
  );
}
