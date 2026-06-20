/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Facebook, Twitter, Youtube, Shield, Award, Landmark, ExternalLink, Mail, Heart } from 'lucide-react';
import { TRUST_META } from '../data';

interface FooterProps {
  onNavigate: (sectionId: string, subSectionId?: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent, id: string, subId: string = '') => {
    e.preventDefault();
    onNavigate(id, subId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="app_footer" className="bg-amber-950 text-white font-sans border-t border-amber-900 overflow-hidden relative">
      
      {/* Visual background splash */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-orange-700/10 rounded-full blur-3xl pointer-events-none" />
      
      {/* Upper Footer Segment */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col space-y-4">
            <span className="text-amber-300 font-serif font-extrabold text-lg tracking-wide uppercase">
              Kalavapudi Krishnamacharyulu Trust
            </span>
            <p className="text-xs text-stone-300/80 leading-relaxed max-w-sm">
              Supporting remote and neglected Hindu temples, providing free wholesome meals (Nitya Annadanam) to families, seniors, and patients, and preserving Vedic culture through educational sponsorships.
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 flex flex-col space-y-3.5">
            <span className="text-orange-400 font-sans font-extrabold text-[11px] tracking-widest uppercase">
              Program Pages
            </span>
            <div className="flex flex-col space-y-2 text-xs font-semibold text-stone-350">
              <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-amber-300 transition-colors">About Us Overview</a>
              <a href="#temples" onClick={(e) => handleLinkClick(e, 'temples')} className="hover:text-amber-300 transition-colors">Supported Temples</a>
              <a href="#gallery" onClick={(e) => handleLinkClick(e, 'gallery')} className="hover:text-amber-300 transition-colors">Media Gallery Portfolio</a>
              <a href="#donate" onClick={(e) => handleLinkClick(e, 'donate')} className="hover:text-amber-300 transition-colors">Secure Donation Portal</a>
              <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')} className="hover:text-amber-300 transition-colors">Office & Contact Coordinates</a>
            </div>
          </div>

          {/* Special Resources (Secondary Footer Menu) */}
          <div className="md:col-span-4 flex flex-col space-y-3.5">
            <span className="text-orange-400 font-sans font-extrabold text-[11px] tracking-widest uppercase">
              Welfare & Resources
            </span>
            <div className="flex flex-col space-y-2 text-xs font-semibold text-stone-350">
              <a href="#resources" onClick={(e) => handleLinkClick(e, 'resources', 'news')} className="hover:text-amber-300 transition-colors">• News & Announcements</a>
              <a href="#resources" onClick={(e) => handleLinkClick(e, 'resources', 'blog')} className="hover:text-amber-300 transition-colors">• Heritage Blogs & Articles</a>
              <a href="#resources" onClick={(e) => handleLinkClick(e, 'resources', 'docs')} className="hover:text-amber-300 transition-colors">• Legal Documents & Audits</a>
              <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact', 'volunteer')} className="hover:text-amber-300 transition-colors">• Volunteer Registration Portal</a>
              <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact', 'partner')} className="hover:text-amber-300 transition-colors">• Partner / Tie-Up Collaborations</a>
              
              <a href="#structure" onClick={(e) => handleLinkClick(e, 'structure')} className="text-amber-350 font-bold hover:text-amber-300 transition-colors flex items-center gap-1.5 border border-amber-900 bg-amber-950/40 p-2 rounded-xl max-w-xs hover:border-amber-700 mt-2">
                <Landmark className="w-4 h-4 text-orange-400" />
                <span>Visual Website Flowchart Map</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Solid compliance panel & Legal Copyright */}
      <div className="bg-amber-950 py-6 text-center text-[10px] text-stone-400 font-mono border-t border-amber-900/50 relative z-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-[11px]" id="compliance_info_footer_section">
            <div className="flex items-center gap-2.5 bg-emerald-950/60 border border-emerald-500/30 px-3 py-1.5 rounded-lg shrink-0" id="amber_status_badge">
              <span className="relative flex h-2 w-2">
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-emerald-400 font-bold uppercase tracking-wider text-[10px]">Active & Verified</span>
            </div>
            <p className="text-stone-400 text-xs text-center md:text-left" id="compliance_text_p">
              Statutory verification ledgers, audited compliance logs, and tax exemption certification assets are maintained with full transparency under Indian Trust Laws.
            </p>
          </div>

          <div className="text-xs text-stone-300 font-sans md:text-right" id="copyright_info_footer">
            © Kalavapudi Krishnamacharylu Charitable & Dharma Trust | All Rights Reserved
          </div>
          
        </div>
      </div>

    </footer>
  );
}
