/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Ruler, Pencil, ShieldCheck, Clock } from 'lucide-react';

const SERVICES = [
  {
    icon: Ruler,
    title: 'Free Construction Estimates',
    description: 'We provide accurate, transparent cost breakdowns for uncompleted properties to help you budget perfectly.',
    usp: true
  },
  {
    icon: Pencil,
    title: 'Free Architectural Designs',
    description: 'Bespoke architectural concepts tailored to your vision for any property purchased or managed through us.',
    usp: true
  },
  {
    icon: ShieldCheck,
    title: 'Property Management',
    description: 'Accra\'s #1 team ensuring your asset is maintained to elite standards and high occupancy.',
    usp: false
  },
  {
    icon: Clock,
    title: 'Schedule a Viewing',
    description: 'Instant appointments with dedicated agents who value your time and confidentiality.',
    usp: false
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-32 bg-[#0A0A0A] px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 sm:mb-24 px-4">
          <span className="text-[#D4AF37] uppercase tracking-[0.4em] text-[10px] sm:text-xs font-semibold mb-4 block">
            Our Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-light text-white mb-6 leading-tight">
            Beyond <span className="italic font-serif">Transactions</span>
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-sm sm:text-lg font-light leading-relaxed">
            At FindGhanaHomes, we don't just find you a house. We provide the technical elite support 
            to ensure your investment is sound from the ground up.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`p-10 border transition-all duration-500 group ${
                service.usp 
                ? 'bg-[#121212] border-[#D4AF37]/30 hover:border-[#D4AF37]' 
                : 'bg-transparent border-white/5 hover:border-white/20'
              }`}
            >
              <service.icon className="w-12 h-12 text-[#D4AF37] mb-8 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-medium text-white mb-4 leading-tight">
                {service.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              {service.usp && (
                <span className="text-[9px] uppercase tracking-[0.2em] font-black text-[#D4AF37] bg-[#D4AF37]/10 px-3 py-1">
                  Exclusive Benefit
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
