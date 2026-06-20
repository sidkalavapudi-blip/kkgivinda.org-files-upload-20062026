/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, FileImage } from 'lucide-react';

export default function Gallery() {
  return (
    <section id="gallery" className="py-16 sm:py-24 bg-gradient-to-b from-white to-amber-50/40 overflow-hidden min-h-[60vh] flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        
        {/* Centered Under Construction Indicator */}
        <div className="mb-6 flex justify-center" id="gallery_construction_badge">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest bg-amber-100 text-amber-900 border border-amber-300 shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
            </span>
            Portal Under Construction
          </span>
        </div>
        
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-amber-950 tracking-wide mb-8">
          Pictorial Gallery
        </h2>
        
        {/* Construction Placeholder Card */}
        <div className="bg-white/60 border border-amber-200/60 rounded-2xl p-8 md:p-12 max-w-2xl mx-auto backdrop-blur-sm shadow-sm relative overflow-hidden">
          {/* subtle decorative background */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none select-none">
            <FileImage className="w-48 h-48 text-amber-900" />
          </div>
          
          <div className="relative z-10">
            <h3 className="font-sans text-lg font-bold text-orange-700 uppercase tracking-widest mb-4">
              Under Construction: Work in Progress
            </h3>
            <p className="text-stone-600 leading-relaxed text-sm sm:text-base max-w-lg mx-auto">
              We are currently curating and digitizing our extensive archival collection of historical restoration photographs and community welfare initiatives. This interactive visual gallery will be available soon.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
