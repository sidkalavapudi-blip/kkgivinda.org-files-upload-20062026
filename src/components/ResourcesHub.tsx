/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Newspaper, BookOpen, FileText, ArrowRight, Download, Calendar, Bookmark, Landmark, ExternalLink, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { TRUST_META } from '../data';

interface ResourcesHubProps {
  initialTab?: 'news' | 'blog' | 'docs';
}

export default function ResourcesHub({ initialTab = 'news' }: ResourcesHubProps) {
  const [activeTab, setActiveTab] = useState<'news' | 'blog' | 'docs'>(initialTab);

  // Sync tab with initialTab changes if navigated from navbar
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const newsItems = [
    {
      id: 'news-1',
      date: 'June 10, 2026',
      title: 'Structural Audit Completed for Sabbavaram Swamy Temple',
      category: 'Temple Restoration',
      summary: 'Our team of volunteer engineers completed the water leakage mapping and stone strength testing. Grouting and rooftop waterproofing will begin next Monday.',
      readTime: '2 min read'
    },
    {
      id: 'news-2',
      date: 'May 28, 2026',
      title: 'Nitya Annadanam Scheme Reaches 1,500 Meals Milestones',
      category: 'Community Welfare',
      summary: 'With active donations and tireless work from local student volunteers, our kitchen in government hospitals distributed 1,500 wholesome hot meals this month.',
      readTime: '3 min read'
    },
    {
      id: 'news-3',
      date: 'April 15, 2026',
      title: 'Inaugural Sanskrit Vidyadana Merit Scholarships Awarded',
      category: 'Education Outreach',
      summary: 'Twenty needy students in Vizianagaram rural blocks were awarded academic sponsorships covering tuition fees and textbooks in the memory of Prof. K. Krishnamacharyulu.',
      readTime: '4 min read'
    }
  ];

  const blogArticles = [
    {
      id: 'blog-1',
      author: 'Family of Prof. K.',
      date: 'June 02, 2026',
      title: 'Service to Humanity as a Divine Calling: The Life of Prof. K. Krishnamacharyulu',
      excerpt: 'Exploring how standard structural engineering principles intersected with high moral standards and silent dharma service in the daily life of a dedicated mentor.',
      category: 'Heritage & Vision'
    },
    {
      id: 'blog-2',
      author: 'Er. Ramana Prasad (Retd.)',
      date: 'May 14, 2026',
      title: 'Preserving Ancient Stone Architecture Against Tropical Seepages',
      excerpt: 'A technical yet highly accessible structural breakdown of traditional lime mortar stabilization vs. modern polymer waterproofing for heritage temples built in 17th-century Andhra.',
      category: 'Technical Restorations'
    },
    {
      id: 'blog-3',
      author: 'Dharma Advisory Council',
      date: 'April 20, 2026',
      title: 'Underfunded Priests: The Silent Guardians of Rural Culture',
      excerpt: 'Why the Dhoopa Deepa Naivedyam initiative is vital to prevent remote village sanctuaries and local folklore worship centers from sliding into permanent decay.',
      category: 'Temple Culture'
    }
  ];

  const docsAndReports = [
    {
      id: 'doc-1',
      title: '80G Tax Exemption Approval Certificate',
      type: 'Official Directive',
      size: '1.2 MB',
      description: 'The statutory order issued by Commissioner of Income Tax (Exemptions) under sub-clause (vi) of clause (v) of Section 80G.',
      reference: TRUST_META.taxCode80G
    },
    {
      id: 'doc-2',
      title: 'Trust Registry Deed & Constitutional Guidelines',
      type: 'Legal Trust Asset',
      size: '2.4 MB',
      description: 'The certified registration book file executed at MVP Colony Office, Visakhapatnam, delineating the Trust objectives.',
      reference: `Registered Book No: ${TRUST_META.regNo}`
    },
    {
      id: 'doc-3',
      title: 'Annual Action Plan & Auditing Framework (FY26)',
      type: 'Financial Governance',
      size: '850 KB',
      description: 'Comprehensive guidelines and priorities regarding direct banking disbursements, priest stipends, and materials tracking.',
      reference: 'Approved on April 1, 2026'
    }
  ];

  return (
    <section id="resources_hub" className="py-12 sm:py-16 bg-gradient-to-b from-amber-50/40 via-white to-amber-50/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] font-mono font-extrabold uppercase bg-amber-500/10 text-amber-800 border border-amber-500/20 px-3 py-1 rounded-full tracking-widest inline-block mb-3">
            Knowledge & Transparency
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-amber-950 tracking-wide">
            Resources & Reports
          </h2>
          <p className="mt-3 text-stone-600 text-sm leading-relaxed">
            Access statutory credentials, latest announcements, legal trust materials, and structural research regarding project restorations.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center border-b border-stone-200 mb-10 max-w-xl mx-auto">
          <ul className="flex flex-wrap -mb-px text-sm font-bold text-center gap-2 " role="tablist">
            <li role="presentation">
              <button
                onClick={() => setActiveTab('news')}
                className={`inline-flex items-center gap-2 p-4 border-b-2 rounded-t-lg transition-all text-xs sm:text-sm uppercase tracking-wide cursor-pointer ${
                  activeTab === 'news'
                    ? 'border-orange-600 text-orange-600 font-extrabold'
                    : 'border-transparent text-stone-500 hover:text-stone-800 hover:border-stone-300'
                }`}
                role="tab"
                aria-selected={activeTab === 'news'}
              >
                <Newspaper className="w-4.5 h-4.5" />
                <span>News & Updates</span>
              </button>
            </li>
            <li role="presentation">
              <button
                onClick={() => setActiveTab('blog')}
                className={`inline-flex items-center gap-2 p-4 border-b-2 rounded-t-lg transition-all text-xs sm:text-sm uppercase tracking-wide cursor-pointer ${
                  activeTab === 'blog'
                    ? 'border-orange-600 text-orange-600 font-extrabold'
                    : 'border-transparent text-stone-500 hover:text-stone-800 hover:border-stone-300'
                }`}
                role="tab"
                aria-selected={activeTab === 'blog'}
              >
                <BookOpen className="w-4.5 h-4.5" />
                <span>Blog & Articles</span>
              </button>
            </li>
            <li role="presentation">
              <button
                onClick={() => setActiveTab('docs')}
                className={`inline-flex items-center gap-2 p-4 border-b-2 rounded-t-lg transition-all text-xs sm:text-sm uppercase tracking-wide cursor-pointer ${
                  activeTab === 'docs'
                    ? 'border-orange-600 text-orange-600 font-extrabold'
                    : 'border-transparent text-stone-500 hover:text-stone-800 hover:border-stone-300'
                }`}
                role="tab"
                aria-selected={activeTab === 'docs'}
              >
                <FileText className="w-4.5 h-4.5" />
                <span>Documents & Reports</span>
              </button>
            </li>
          </ul>
        </div>

        {/* Tab Content Display */}
        <div className="min-h-[300px]">
          {activeTab === 'news' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative max-w-4xl mx-auto bg-amber-50/20 border border-amber-500/10 rounded-2xl p-10 sm:p-14 text-center overflow-hidden"
              id="under_construction_container_news"
            >
              {/* Under Construction Tab positioned on the top center corner of this element */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2">
                <span className="bg-amber-100 text-amber-800 border-x border-b border-amber-500/20 px-5 py-1.5 rounded-b-xl text-[10px] font-mono font-extrabold uppercase tracking-widest shadow-xs">
                  Under Construction
                </span>
              </div>

              <div className="mt-4 flex flex-col items-center">
                <div className="w-12 h-12 bg-amber-500/5 border border-amber-500/10 text-amber-700 rounded-full flex items-center justify-center mb-4">
                  <Landmark className="w-5 h-5 animate-pulse text-orange-600" />
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-black text-amber-950 mb-2 tracking-wide">
                  News & Updates Section is Under Construction
                </h3>
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed max-w-md">
                  We are currently compiling, verifying, and indexing our legacy news feeds and official visual archives. Detailed reports and programmatic updates will be published shortly.
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'blog' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative max-w-4xl mx-auto bg-amber-50/20 border border-amber-500/10 rounded-2xl p-10 sm:p-14 text-center overflow-hidden"
              id="under_construction_container_blog"
            >
              {/* Under Construction Tab positioned on the top center corner of this element */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2">
                <span className="bg-amber-100 text-amber-800 border-x border-b border-amber-500/20 px-5 py-1.5 rounded-b-xl text-[10px] font-mono font-extrabold uppercase tracking-widest shadow-xs">
                  Under Construction
                </span>
              </div>

              <div className="mt-4 flex flex-col items-center">
                <div className="w-12 h-12 bg-amber-500/5 border border-amber-500/10 text-amber-700 rounded-full flex items-center justify-center mb-4">
                  <BookOpen className="w-5 h-5 animate-pulse text-orange-600" />
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-black text-amber-950 mb-2 tracking-wide">
                  Blog & Articles Section is Under Construction
                </h3>
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed max-w-md">
                  We are currently consolidating, editing, and translating our historic blog archives and memorial publications of Prof. Kalavapudi Krishnamacharyulu. These reflections will be published shortly.
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'docs' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative max-w-4xl mx-auto bg-amber-50/20 border border-amber-500/10 rounded-2xl p-10 sm:p-14 text-center overflow-hidden"
              id="under_construction_container_docs"
            >
              {/* Under Construction Tab positioned on the top center corner of this element */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2">
                <span className="bg-amber-100 text-amber-800 border-x border-b border-amber-500/20 px-5 py-1.5 rounded-b-xl text-[10px] font-mono font-extrabold uppercase tracking-widest shadow-xs">
                  Under Construction
                </span>
              </div>

              <div className="mt-4 flex flex-col items-center">
                <div className="w-12 h-12 bg-amber-500/5 border border-amber-500/10 text-amber-700 rounded-full flex items-center justify-center mb-4">
                  <FileText className="w-5 h-5 animate-pulse text-orange-600" />
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-black text-amber-950 mb-2 tracking-wide">
                  Documents & Audit Reports are Under Construction
                </h3>
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed max-w-md">
                  Our official audit records, tax exemption certifications, and public registers are being digitally compiled and securely processed for online download. Standard reference IDs remain available upon request.
                </p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Regulatory footer banner */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mt-16 max-w-3xl mx-auto flex items-start gap-3 text-xs leading-relaxed text-stone-600 shadow-xs">
          <HelpCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-amber-950 block mb-0.5">Need help verifying credentials?</span>
            The Trust operates with maximum financial and administrative integrity. If your organization requires direct physical copies of standard bank mandates, registration certificates, or custom sitemap files, feel free to contact us at <strong className="text-amber-950 font-semibold">{TRUST_META.contact.email}</strong>.
          </div>
        </div>

      </div>
    </section>
  );
}
