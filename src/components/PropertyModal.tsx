/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Bed, Bath, Square, MapPin, Share2, Heart, Calendar, Check, Download } from 'lucide-react';
import { Property } from '../types';
import { useCurrency } from '../CurrencyContext';
import jsPDF from 'jspdf';

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
}

export default function PropertyModal({ property, onClose }: PropertyModalProps) {
  const { formatPrice } = useCurrency();

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleDownloadBrochure = async () => {
    if (!property) return;

    try {
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const primaryColor = '#D4AF37';
      const secondaryColor = '#0F0F0F';
      const textColor = '#FFFFFF';
      const lightTextColor = '#A0A0A0';

      // --- PAGE 1: COVER & DETAILS ---
      
      // Black Background for Cover
      pdf.setFillColor(secondaryColor);
      pdf.rect(0, 0, 210, 297, 'F');

      // Brand Logo / Header
      pdf.setTextColor(primaryColor);
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'bold');
      pdf.text('FINDGHANAHOMES | EXCLUSIVE ASSET', 20, 20);

      // Property Title
      pdf.setTextColor(textColor);
      pdf.setFontSize(28);
      pdf.setFont('times', 'italic');
      pdf.text(property.title, 20, 45);

      // Price & Location
      pdf.setTextColor(primaryColor);
      pdf.setFontSize(16);
      pdf.setFont('helvetica', 'normal');
      pdf.text(formatPrice(property.priceUSD), 20, 60);
      
      pdf.setTextColor(lightTextColor);
      pdf.setFontSize(10);
      pdf.text(property.location.toUpperCase(), 20, 68);

      // Main Property Image
      try {
        const img = new Image();
        img.crossOrigin = 'Anonymous';
        img.src = property.images[0];
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
        });
        
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          const dataURL = canvas.toDataURL('image/jpeg', 0.8);
          pdf.addImage(dataURL, 'JPEG', 20, 80, 170, 110);
        }
      } catch (e) {
        console.warn('Could not add image to PDF');
        pdf.setDrawColor(primaryColor);
        pdf.rect(20, 80, 170, 110, 'D');
      }

      // Specs Grid
      pdf.setTextColor(primaryColor);
      pdf.setFontSize(8);
      pdf.text('DIMENSIONS', 25, 205);
      pdf.text('BEDROOMS', 85, 205);
      pdf.text('BATHROOMS', 145, 205);

      pdf.setTextColor(textColor);
      pdf.setFontSize(12);
      pdf.text(`${property.areaSqm} SQM`, 25, 215);
      pdf.text(`${property.bedrooms || 'N/A'} UNITS`, 85, 215);
      pdf.text(`${property.bathrooms || 'N/A'} UNITS`, 145, 215);

      // The Narrative
      pdf.setTextColor(primaryColor);
      pdf.setFontSize(8);
      pdf.text('THE NARRATIVE', 20, 235);
      
      pdf.setTextColor(lightTextColor);
      pdf.setFontSize(10);
      const splitDescription = pdf.splitTextToSize(property.description, 170);
      pdf.text(splitDescription, 20, 245);

      // --- PAGE 2: AMENITIES & CONTACT ---
      pdf.addPage();
      pdf.setFillColor(secondaryColor);
      pdf.rect(0, 0, 210, 297, 'F');

      pdf.setTextColor(primaryColor);
      pdf.setFontSize(14);
      pdf.setFont('times', 'italic');
      pdf.text('Refined Amenities', 20, 30);

      if (property.amenities) {
        pdf.setTextColor(textColor);
        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'normal');
        property.amenities.forEach((amenity, index) => {
          pdf.text(`• ${amenity}`, 25, 45 + (index * 8));
        });
      }

      // Footer / Call to Action
      pdf.setDrawColor(primaryColor);
      pdf.line(20, 250, 190, 250);
      
      pdf.setTextColor(primaryColor);
      pdf.setFontSize(12);
      pdf.text('INVEST IN ACCRA', 20, 265);
      
      pdf.setTextColor(lightTextColor);
      pdf.setFontSize(9);
      pdf.text('Contact your FindGhanaHomes advisor for private viewing.', 20, 275);
      pdf.text('Direct Line: +233 50 703 5129 | FindGhanaHomes.com', 20, 282);

      pdf.save(`${property.title.replace(/\s+/g, '_')}_Presentation.pdf`);
    } catch (error) {
      console.error('Manual PDF generation failed:', error);
      // Fallback: Share link
      if (navigator.share) {
        navigator.share({
          title: `FindGhanaHomes: ${property.title}`,
          text: property.description,
          url: window.location.href,
        }).catch(err => console.log('Error sharing', err));
      } else {
        alert('Brochure temporary unavailable. Please contact us via WhatsApp for the official documents.');
      }
    }
  };

  if (!property) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center px-4 md:px-0"
      >
        <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={onClose} />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-6xl h-full md:h-auto md:max-h-[90vh] bg-[#0F0F0F] border-x md:border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 md:top-6 md:right-6 z-[110] text-white/50 hover:text-white transition-colors p-2 bg-black/60 rounded-full border border-white/10 shadow-2xl"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Image Side */}
          <div className="w-full md:w-3/5 h-1/3 md:h-full relative overflow-hidden bg-black shrink-0 flex flex-col">
            <div className="flex-1 relative overflow-hidden">
              <img
                src={property.images[0]}
                alt={property.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
            </div>
            {property.images.length > 1 && (
              <div className="h-24 bg-[#0A0A0A] border-t border-white/5 p-2 flex gap-2 overflow-x-auto no-scrollbar">
                {property.images.map((img, idx) => (
                  <img 
                    key={idx} 
                    src={img} 
                    className="h-full aspect-video object-cover rounded-sm border border-white/10 hover:border-[#D4AF37] cursor-pointer transition-all"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
            )}
            
            <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 right-4 md:right-8 pointer-events-none">
               <div className="flex gap-2 sm:gap-4">
                  <div className="bg-[#D4AF37] text-black px-3 py-1 text-[8px] sm:text-[10px] font-black uppercase tracking-widest">
                    {property.type}
                  </div>
                  <div className="bg-white/10 backdrop-blur-md text-white px-3 py-1 text-[8px] sm:text-[10px] font-black uppercase tracking-widest border border-white/10">
                    {property.suburb}
                  </div>
               </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="flex-1 p-6 sm:p-10 md:p-12 overflow-y-auto editorial-scrollbar">
            <div className="mb-6 sm:mb-8">
              <span className="text-[#D4AF37] uppercase tracking-[0.3em] text-[8px] sm:text-[10px] font-bold mb-3 block">
                Exclusive Listing
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif italic text-white mb-3 sm:mb-4 leading-tight">
                {property.title}
              </h2>
              <p className="text-xl sm:text-2xl font-light text-[#D4AF37] tracking-tighter">
                {formatPrice(property.priceUSD)}
              </p>
            </div>

            <div className="flex items-center gap-2 text-white/40 text-[9px] sm:text-[11px] uppercase tracking-widest mb-6 sm:mb-10 pb-6 sm:pb-10 border-b border-white/10 leading-relaxed max-w-[280px] sm:max-w-none">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              {property.location}
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-8 mb-8 sm:mb-12">
              <div className="text-left">
                <p className="text-[#D4AF37] text-[8px] uppercase tracking-widest mb-1 font-bold opacity-60">Space</p>
                <div className="flex items-center gap-1.5">
                  <Square className="w-3.5 h-3.5 text-white/50" />
                  <span className="text-sm sm:text-xl font-light text-white italic">{property.areaSqm}<span className="text-[10px] not-italic ml-0.5">m²</span></span>
                </div>
              </div>
              {property.bedrooms && (
                <div className="text-left">
                  <p className="text-[#D4AF37] text-[8px] uppercase tracking-widest mb-1 font-bold opacity-60">Beds</p>
                  <div className="flex items-center gap-1.5">
                    <Bed className="w-3.5 h-3.5 text-white/50" />
                    <span className="text-sm sm:text-xl font-light text-white italic">{property.bedrooms}</span>
                  </div>
                </div>
              )}
              {property.bathrooms && (
                <div className="text-left">
                  <p className="text-[#D4AF37] text-[8px] uppercase tracking-widest mb-1 font-bold opacity-60">Baths</p>
                  <div className="flex items-center gap-1.5">
                    <Bath className="w-3.5 h-3.5 text-white/50" />
                    <span className="text-sm sm:text-xl font-light text-white italic">{property.bathrooms}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-8 mb-10 sm:mb-12">
              <div>
                <h4 className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/30 mb-4">The Narrative</h4>
                <p className="text-white/60 font-light leading-relaxed text-base sm:text-lg italic serif mb-4">
                  {property.description}
                </p>
                <p className="text-white/30 text-[11px] sm:text-[13px] font-sans leading-relaxed">
                  Handpicked by FindGhanaHomes for architectural integrity and location value in Accra's premium zones.
                </p>
              </div>

              {property.amenities && (
                <div>
                  <h4 className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/30 mb-4">Refined Amenities</h4>
                  <div className="grid grid-cols-2 gap-y-3">
                    {property.amenities.map((amenity) => (
                      <motion.div 
                        key={amenity} 
                        whileHover={{ scale: 1.02, x: 4 }}
                        className="flex items-center gap-2 group cursor-default"
                      >
                        <Check className="w-3 h-3 text-[#D4AF37] group-hover:scale-125 transition-transform" />
                        <span className="text-[10px] sm:text-xs text-white/60 uppercase tracking-widest group-hover:text-white transition-colors">
                          {amenity}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:grid sm:grid-cols-2 gap-3 sm:gap-4">
              <a 
                href="#contact" 
                onClick={onClose}
                className="bg-[#D4AF37] text-black text-center py-4 sm:py-5 rounded-sm text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white transition-all flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" /> Schedule A Viewing
              </a>
              <button 
                onClick={handleDownloadBrochure}
                className="border border-white/20 text-white py-4 sm:py-5 rounded-sm text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white/5 transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" /> Download Brochure
              </button>
            </div>

            <div className="mt-8 flex justify-center gap-8 border-t border-white/5 pt-8">
              <button 
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: property.title,
                      url: window.location.href
                    });
                  }
                }}
                className="flex items-center gap-2 text-[10px] text-white/40 uppercase tracking-widest hover:text-[#D4AF37] transition-all"
              >
                <Share2 className="w-4 h-4" /> Share Asset
              </button>
              <button className="flex items-center gap-2 text-[10px] text-white/40 uppercase tracking-widest hover:text-[#D4AF37] transition-all">
                <Heart className="w-4 h-4" /> Add to Portfolio
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
