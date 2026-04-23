/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const WHATSAPP_NUMBER = '+233507035129';
  const MESSAGE = encodeURIComponent("Hello FindGhanaHomes, I am interested in your luxury real estate services.");
  
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[60] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform group"
    >
      <div className="absolute right-full mr-4 bg-white text-black px-4 py-2 rounded-sm text-[10px] font-bold uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Chat with an agent
      </div>
      <MessageCircle className="w-7 h-7" />
    </a>
  );
}
