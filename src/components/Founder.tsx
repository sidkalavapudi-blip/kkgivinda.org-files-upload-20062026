import React from "react";
import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';

export default function Founder() {
  return (
    <div 
      className="relative bg-gradient-to-b from-amber-50 to-orange-50/75 border border-amber-200/60 rounded-3xl p-6 sm:p-10 max-w-2xl mx-auto shadow-xl shadow-amber-950/5 mb-10 overflow-hidden text-center"
      id="founder"
    >
      {/* Dynamic graphic accents */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* Elegant Memorial Emblem */}
      <div className="flex flex-col items-center space-y-4">
        
        {/* Ornate Scholastic Frame instead of photo */}
        <div className="relative shrink-0 mb-2">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-amber-600 via-yellow-500 to-amber-700 opacity-90 blur-xs" />
          <div className="relative bg-amber-950 p-4 rounded-full shadow-lg">
            <GraduationCap className="w-10 h-10 text-amber-200" />
          </div>
          {/* Subtle golden decorations */}
          <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-amber-400 rounded-tl-sm" />
          <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-amber-400 rounded-br-sm" />
        </div>

        {/* Info panel */}
        <div className="space-y-3 max-w-xl">
          <div className="inline-flex items-center gap-1.5 bg-amber-100 border border-amber-250 text-amber-950 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-xs">
            <span className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-pulse" />
            <span>In Eternal Memory</span>
          </div>
          
          <h3 className="text-xl sm:text-2xl font-serif font-black text-amber-950 leading-tight">
            Professor Kalavapudi Krishnamacharyulu (Late)
          </h3>
          
          <p className="text-xs font-bold text-orange-700 tracking-wide uppercase font-sans">
            UNESCO Scholar & Head of Civil Engineering (1955 - 1980)
          </p>
          
          <p className="text-stone-650 text-xs sm:text-sm leading-relaxed italic border-t border-amber-200/50 pt-4 font-medium max-w-lg mx-auto">
            "A distinguished structural engineer, UNESCO Advisor, and legendary professor at Andhra University College of Engineering (AUCE), Visakhapatnam. His visionary leadership laid the literal and academic foundations for generations of engineering excellence."
          </p>
        </div>
      </div>
    </div>
  );
}

