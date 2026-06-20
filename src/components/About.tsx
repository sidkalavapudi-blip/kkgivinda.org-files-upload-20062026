/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Founder from './Founder';

export default function About() {
  const [isBioExpanded, setIsBioExpanded] = useState(false);

  return (
    <section id="about" className="py-16 sm:py-24 bg-gradient-to-b from-amber-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="about_header">
          {/* Trust Constitution status */}
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200/80 px-4 py-1.5 rounded-full mb-4 shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
            </span>
            <span className="text-[10px] text-amber-900 font-bold uppercase tracking-wider">Portal Under Construction</span>
          </div>

          <span className="text-xs font-bold text-orange-600 block mb-1">
            Inspiration & Legacy
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-amber-950 tracking-wide">
            Our History & Sacred Foundation
          </h2>
          <p className="mt-4 text-stone-600 text-sm sm:text-base leading-relaxed">
            The Kalavapudi Krishnamacharyulu Memorial Charitable and Dharma Trust was founded in 2026 to formalize the persistent charitable activities championed by Professor Krishnamacharyulu during his lifetime.
          </p>
        </div>

        {/* Biography Text Centered Layout */}
        <div className="max-w-3xl mx-auto space-y-6" id="professor_biography_text">
          <Founder />

          <div className="space-y-6 text-stone-700 text-sm leading-relaxed text-justify font-sans">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-serif font-bold text-amber-950 flex justify-center items-center gap-2">
                Biography of Late Professor Kalavapudi Krishnamacharyulu
              </h3>
              <p className="italic text-base text-amber-900/80 mt-1">(Prof. K. Krishnamacharyulu)</p>
            </div>

            <div>
              <h4 className="flex items-center gap-2 font-bold text-amber-950 border-b-2 border-amber-200/60 pb-2 mb-3 text-lg uppercase tracking-wide font-serif">
                <span className="text-xl">🌟</span> Overview
              </h4>
              <p className="mb-3">
                Late Professor Kalavapudi Krishnamacharyulu, fondly remembered as <em>Prof. K. Krishnamacharyulu</em>, was a man of quiet dedication and profound humility. Rather than seeking public recognition, he believed deeply in the value of silent service and earnest work. For him, true accomplishment lay in the positive impact made on others' lives, not in personal accolades.
              </p>
              <p>
                He carried this philosophy throughout his life, working tirelessly behind the scenes as a dedicated educator and administrator. He is quietly revered for his instrumental role in nurturing the <strong>Andhra University College of Engineering (AUCE), Visakhapatnam</strong>.
                {!isBioExpanded && (
                  <button
                    onClick={() => setIsBioExpanded(true)}
                    className="inline-flex items-center ml-2 text-orange-700 font-extrabold hover:text-orange-800 transition-colors uppercase tracking-widest text-[10px] bg-orange-100/80 px-2.5 py-1 rounded-md cursor-pointer border border-orange-200"
                  >
                    Read More...
                  </button>
                )}
              </p>
            </div>

            <AnimatePresence>
              {isBioExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  className="space-y-6 overflow-hidden"
                >
                  <div>
                    <h4 className="flex items-center gap-2 font-bold text-amber-950 border-b-2 border-amber-200/60 pb-2 mb-3 text-lg uppercase tracking-wide font-serif">
                      <span className="text-xl">🏛️</span> 1. Academic Dedication
                    </h4>
                    <ul className="list-none space-y-3 pl-2">
                      <li className="relative pl-5 before:content-[''] before:w-1.5 before:h-1.5 before:bg-orange-500 before:rounded-full before:absolute before:left-0 before:top-2">
                        <strong>Quiet Beginnings (1955):</strong> In 1955, Prof. Krishnamacharyulu gently guided the creation of the early <em>Department of Engineering</em> at Andhra University. True to his nature, he focused on the work itself rather than the credit.
                      </li>
                      <li className="relative pl-5 before:content-[''] before:w-1.5 before:h-1.5 before:bg-orange-500 before:rounded-full before:absolute before:left-0 before:top-2">
                        <strong>Earnest Leadership:</strong> He laid the foundational groundwork for civil, mechanical, and electrical engineering, focusing purely on building an environment that would genuinely nurture generations of students.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-2 font-bold text-amber-950 border-b-2 border-amber-200/60 pb-2 mb-3 text-lg uppercase tracking-wide font-serif">
                      <span className="text-xl">🏗️</span> 2. Stewardship of Civil Engineering
                    </h4>
                    <ul className="list-none space-y-3 pl-2 mb-4">
                      <li className="relative pl-5 before:content-[''] before:w-1.5 before:h-1.5 before:bg-orange-500 before:rounded-full before:absolute before:left-0 before:top-2">
                        <strong>Steadfast Service:</strong> Leading the Civil Engineering Department for <strong>25 years (1955–1980)</strong>, he remained a humble servant to his students and institution, steadily working to improve the department every day.
                      </li>
                      <li className="relative pl-5 before:content-[''] before:w-1.5 before:h-1.5 before:bg-orange-500 before:rounded-full before:absolute before:left-0 before:top-2">
                        <strong>Facilitating Growth:</strong> He quietly encouraged postgraduate programs and research, always placing the spotlight on the academic growth of his students and peers rather than his own administrative successes.
                      </li>
                    </ul>
                    <div className="bg-orange-50/70 border-l-4 border-orange-400 p-4 rounded-r-lg">
                      <p className="text-amber-950">
                        <strong>Silent Impact:</strong> His greatest legacy is perhaps invisible: the countless lives he touched and guided through his rigorous standards, kindness, and unwavering commitment to doing the right thing.
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-2 font-bold text-amber-950 border-b-2 border-amber-200/60 pb-2 mb-3 text-lg uppercase tracking-wide font-serif">
                      <span className="text-xl">⚖️</span> 3. A Legacy of Principle
                    </h4>
                    <p className="mb-3">
                      Though he never sought the limelight, Prof. Krishnamacharyulu stood firmly for fairness and duty. His legacy intersects with significant legal history regarding the rights and parity of educators.
                    </p>
                    <p className="text-center font-serif text-amber-900 font-bold mb-3 italic">
                      K. Krishnamacharyulu v. Sri Venkateswara Hindu College of Engineering (1997)
                    </p>
                    <p>
                      This landmark case reinforced the principle that educational institutions carry a fundamental <strong>public duty</strong>. It reflects his core belief that education is a sacred service to society, and those who provide it must be treated with basic fairness and respect.
                    </p>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-2 font-bold text-amber-950 border-b-2 border-amber-200/60 pb-2 mb-3 text-lg uppercase tracking-wide font-serif">
                      <span className="text-xl">🌿</span> 4. The Path Forward
                    </h4>
                    <p>
                      Prof. Krishnamacharyulu preferred his work to speak for itself. Today, the <strong>Kalavapudi Krishnamacharyulu Charitable & Dharma Trust</strong> attempts to walk in his footsteps, honoring his memory by quietly supporting temples, education, and immediate community needs with the same unassuming dedication he lived by.
                    </p>
                    {isBioExpanded && (
                      <button
                        onClick={() => setIsBioExpanded(false)}
                        className="mt-4 inline-flex items-center text-orange-700 font-extrabold hover:text-orange-800 transition-colors uppercase tracking-widest text-[10px] bg-orange-100/80 px-4 py-2 rounded-md cursor-pointer border border-orange-200"
                      >
                        Show Less
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative bg-amber-50/70 border border-amber-200/50 rounded-xl p-6 italic text-stone-700 text-sm leading-relaxed font-serif text-amber-950/90 shadow-sm mt-8">
            <Quote className="w-6 h-6 text-orange-400 absolute -top-3 left-6 fill-amber-50 bg-white rounded-full p-0.5" />
            <h4 className="flex items-center gap-2 font-bold text-orange-700 mb-2 not-italic font-sans text-xs uppercase tracking-widest">
              <span className="text-sm">🔥</span> Motto
            </h4>
            <p className="text-base text-center font-medium">&ldquo;Service to Humanity is Service to God. May no lamp in any village ever fade for want of support.&rdquo;</p>
          </div>

          <p className="text-stone-700 text-sm leading-relaxed text-justify font-sans">
            Established with legal trust guidelines, we focus heavily on temples in and around Visakhapatnam that require immediate structural remediation and daily puja funds, ensuring transparency and professional monitoring.
          </p>

          {/* Regulatory Credentials & Verification Status - Certified */}
          <div className="bg-amber-50/40 border border-amber-200/60 rounded-2xl p-5 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4" id="regulatory_credentials_section">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-800 font-extrabold text-sm border border-amber-200 shrink-0">
                 🛡️
               </div>
               <div className="text-left">
                 <h4 className="font-sans font-extrabold text-xs text-amber-950 uppercase tracking-wider">
                   Government Approved Non-Profit Status
                 </h4>
                 <p className="text-[11px] text-stone-500 font-medium leading-normal mt-0.5">
                   Registered public charitable trust with active <strong>80G</strong> compliance guidelines for tax exemption and secure support tracking.
                 </p>
               </div>
             </div>
             <div className="flex items-center gap-1.5 bg-amber-100 text-amber-950 font-mono text-[10px] font-extrabold px-3 py-1.5 rounded-lg border border-amber-300 shadow-sm select-none whitespace-nowrap">
               <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse shrink-0" />
               UNDER CONSTRUCTION
             </div>
          </div>
        </div>

      </div>
    </section>
  );
}
