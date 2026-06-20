/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Landmark, HeartHandshake, TrendingUp, Sparkles, PlusCircle } from 'lucide-react';
import { motion } from 'motion/react';
import TempleSubmissionForm from './TempleSubmissionForm';

interface TemplesProps {
  onSelectTemple: (templeName: string) => void;
}

export default function Temples({ onSelectTemple }: TemplesProps) {
  const [isSubmissionModalOpen, setIsSubmissionModalOpen] = useState(false);

  return (
    <section id="temples" className="py-16 sm:py-24 bg-gradient-to-b from-white via-amber-50/20 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="temples_header">
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200/80 px-4 py-1.5 rounded-full mb-4 shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
            </span>
            <span className="text-[10px] text-amber-900 font-bold uppercase tracking-wider">Portal Under Construction</span>
          </div>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-amber-950 tracking-wide">
            Temples Requiring Immediate Care
          </h2>
          <p className="mt-4 text-stone-600 text-sm sm:text-base leading-relaxed">
            In keeping with Professor Krishnamacharyulu's structural expertise and deep devotion, we have mapped and audited ancient shrines in remote parts of Visakhapatnam. Every donation directly funds specialized repairs and basic priest stipends.
          </p>
        </div>

        {/* Temple Cards Grid */}
        <div className="bg-white/60 border border-amber-200/60 rounded-2xl p-8 md:p-12 max-w-2xl mx-auto backdrop-blur-sm shadow-sm relative overflow-hidden mb-16" id="temples_grid_section">
          {/* subtle decorative background */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none select-none">
            <Landmark className="w-48 h-48 text-amber-900" />
          </div>
          
          <div className="relative z-10 text-center">
            <div className="inline-flex items-center justify-center p-4 bg-orange-50/80 border border-orange-200/60 rounded-full mb-6 shadow-sm">
              <Sparkles className="w-8 h-8 text-orange-500 animate-pulse" />
            </div>
            <h3 className="font-sans text-lg font-bold text-orange-700 uppercase tracking-widest mb-4">
              Under Construction: Work in Progress
            </h3>
            <p className="text-stone-600 leading-relaxed text-sm sm:text-base max-w-lg mx-auto mb-6">
              We are currently assessing and documenting several historic temples in need of immediate structural repairs. Our audit matrix and comprehensive restoration ledger will be available here soon.
            </p>
            <button
              onClick={() => onSelectTemple('General Temple Restoration')}
              className="px-6 py-3 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-700 hover:to-amber-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <HeartHandshake className="w-4.5 h-4.5" />
              <span>Contribute to General Ledger Meanwhile</span>
            </button>
          </div>
        </div>

        {/* Global Campaign Assessment Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-amber-50/40 rounded-2xl border border-amber-100 p-8 text-center max-w-2xl mx-auto"
          id="programs_initiatives_wip_card"
        >
          <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mx-auto mb-4 border border-orange-200/50">
            <TrendingUp className="w-6 h-6 animate-pulse" />
          </div>
          <h3 className="font-serif text-lg font-bold text-amber-950 mb-2">
            Have another ancient temple in mind?
          </h3>
          <p className="text-stone-600 text-xs sm:text-sm leading-relaxed mb-6">
            Our assessment team actively surveys and audits dilapidated shrines across North Coastal Andhra. Reach out to our team to submit structural details, priest contact coordinates, or immediate restoration requests.
          </p>
          <button
            onClick={() => setIsSubmissionModalOpen(true)}
            className="px-6 py-3 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-700 hover:to-amber-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <PlusCircle className="w-4.5 h-4.5" />
            <span>Submit a Temple for Assessment</span>
          </button>
        </motion.div>

      </div>
      
      <TempleSubmissionForm 
        isOpen={isSubmissionModalOpen}
        onClose={() => setIsSubmissionModalOpen(false)}
      />
    </section>
  );
}
