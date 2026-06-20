import React from 'react';
import { Home, Compass, MessageSquare, Heart, AlertCircle, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

interface NotFoundProps {
  onNavigate: (section: string, subSection?: string) => void;
}

export default function NotFound({ onNavigate }: NotFoundProps) {
  // Clear any incorrect hash and return home
  const handleGoHome = () => {
    window.location.hash = '';
    onNavigate('home');
  };

  return (
    <section 
      id="not-found-page" 
      className="py-16 sm:py-24 bg-gradient-to-b from-amber-50/10 to-amber-50/40 min-h-[70vh] flex items-center justify-center px-4"
    >
      <div className="max-w-xl w-full bg-white border border-amber-500/10 rounded-3xl shadow-xl p-8 sm:p-12 text-center relative overflow-hidden">
        
        {/* Decorative ambient glow */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10">
          {/* Large Stylized 404 Visual Indicator */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <span className="font-serif text-8xl md:text-9xl font-black text-amber-950/15 tracking-tighter block leading-none select-none">
                404
              </span>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-amber-500/5 hover:bg-amber-500/10 border border-amber-500/20 text-orange-700 rounded-full flex items-center justify-center shadow-inner animate-pulse">
                  <AlertCircle className="w-8 h-8" />
                </div>
              </div>
            </div>
          </div>

          <h1 className="font-serif text-2xl sm:text-3xl font-black text-amber-950 tracking-tight mb-3">
            Sacred Link Not Found
          </h1>
          
          <p className="text-stone-600 font-sans text-sm leading-relaxed mb-8 max-w-sm mx-auto">
            The page or resource you are looking for has been moved, archived, or is currently under restoration. Please choose a pathway below to guide your journey.
          </p>

          {/* Quick suggesting directories */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 text-left" id="suggested-pathways">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 p-3 rounded-2xl bg-stone-50 hover:bg-amber-50 border border-stone-200/60 hover:border-amber-500/20 text-stone-700 hover:text-amber-950 transition-all text-xs font-bold font-serif text-left cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full bg-white border border-stone-200 group-hover:border-amber-500/20 flex items-center justify-center text-stone-500 group-hover:text-amber-600">
                <Home className="w-4 h-4" />
              </div>
              <div>
                <span className="block font-black text-amber-950">Home Portal</span>
                <span className="text-[10px] text-stone-500 font-normal font-sans">Main directory</span>
              </div>
            </button>

            <button
              onClick={() => onNavigate('temples', 'temple-support')}
              className="flex items-center gap-3 p-3 rounded-2xl bg-stone-50 hover:bg-amber-50 border border-stone-200/60 hover:border-amber-500/20 text-stone-700 hover:text-amber-950 transition-all text-xs font-bold font-serif text-left cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full bg-white border border-stone-200 group-hover:border-amber-500/20 flex items-center justify-center text-stone-500 group-hover:text-amber-600">
                <Compass className="w-4 h-4" />
              </div>
              <div>
                <span className="block font-black text-amber-950">Welfare Pillars</span>
                <span className="text-[10px] text-stone-500 font-normal font-sans">Our active support schemes</span>
              </div>
            </button>

            <button
              onClick={() => onNavigate('donate', 'donate')}
              className="flex items-center gap-3 p-3 rounded-2xl bg-stone-50 hover:bg-amber-50 border border-stone-200/60 hover:border-amber-500/20 text-stone-700 hover:text-amber-950 transition-all text-xs font-bold font-serif text-left cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full bg-white border border-stone-200 group-hover:border-amber-500/20 flex items-center justify-center text-stone-500 group-hover:text-amber-600">
                <Heart className="w-4 h-4" />
              </div>
              <div>
                <span className="block font-black text-amber-950">Sponsorship Portal</span>
                <span className="text-[10px] text-stone-500 font-normal font-sans">80G tax clearance checks</span>
              </div>
            </button>

            <button
              onClick={() => onNavigate('contact', 'contact-form')}
              className="flex items-center gap-3 p-3 rounded-2xl bg-stone-50 hover:bg-amber-50 border border-stone-200/60 hover:border-amber-500/20 text-stone-700 hover:text-amber-950 transition-all text-xs font-bold font-serif text-left cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full bg-white border border-stone-200 group-hover:border-amber-500/20 flex items-center justify-center text-stone-500 group-hover:text-amber-600">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <span className="block font-black text-amber-950">Support Desk</span>
                <span className="text-[10px] text-stone-500 font-normal font-sans">Reach our administrators</span>
              </div>
            </button>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={handleGoHome}
              className="px-6 py-3 bg-amber-950 hover:bg-amber-900 text-white text-xs font-extrabold uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>Return to Dashboard</span>
            </button>

            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200/60 text-xs font-extrabold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 text-stone-500" />
              <span>Refresh Page</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
