/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

export default function TrustSection() {
  return (
    <section className="py-32 bg-black px-6 border-y border-white/5 relative overflow-hidden">
      {/* Decorative text */}
      <div className="absolute top-0 right-0 text-[15rem] font-serif italic text-white/[0.02] -translate-y-1/2 translate-x-1/4 pointer-events-none uppercase">
        Trust
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20 items-center">
          <div className="lg:col-span-1">
            <span className="text-[#D4AF37] uppercase tracking-[0.4em] text-xs font-semibold mb-4 block">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-light text-white mb-8">
              What Elite <br className="hidden sm:block" /><span className="italic font-serif">Clients</span> Say
            </h2>
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-[#D4AF37] text-[#D4AF37]" />
              ))}
            </div>
            <p className="text-white/40 font-light">
              Our reputation is built on architectural precision and financial integrity in the heart of Accra.
            </p>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((t) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-[#121212] p-8 border border-white/10 rounded-sm relative"
              >
                <Quote className="absolute top-6 right-6 w-10 h-10 text-[#D4AF37]/20" />
                <p className="text-white/70 text-lg font-light leading-relaxed mb-8 italic">
                  "{t.content}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-12 h-12 rounded-full border border-[#D4AF37]/30"
                  />
                  <div>
                    <h4 className="text-white font-medium">{t.name}</h4>
                    <p className="text-[#D4AF37] text-xs uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
