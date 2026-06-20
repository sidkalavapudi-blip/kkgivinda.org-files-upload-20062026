/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu as HamburgerIcon, 
  X as CloseIcon, 
  Landmark, 
  Compass, 
  PhoneCall, 
  HeartHandshake, 
  Globe, 
  ChevronDown, 
  ChevronRight,
  Image as GalleryIcon,
  Info,
  ShieldCheck,
  Search,
  BookOpen,
  Sparkles,
  Newspaper,
  FileText,
  ArrowRight,
  UserCheck,
  Users,
  Settings,
  Flame,
  SearchCheck,
  FileSpreadsheet
} from 'lucide-react';
import { TRUST_META } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import logoImage from '../assets/images/Logo.png.jpeg';
import SecurityCenter from './SecurityCenter';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (sectionId: string, subSectionId?: string) => void;
  activeSubSection?: string;
}

// Search Index matching site content for high-contrast leap search
const SEARCH_INDEX = [
  { title: "Sabbavaram Swamy Temple Restoration", category: "Temples", sectionId: "temples", subId: "temple-support", excerpt: "17th-century rural temple requiring waterproofing and priest fund, located in Sabbavaram, Visakhapatnam." },
  { title: "Biography of Prof. Kalavapudi Krishnamacharyulu", category: "About Us", sectionId: "about", subId: "history", excerpt: "Academic and structural civil engineering legacy at Andhra University AUCE leading a dedicated life." },
  { title: "Trust Vision & Mission Values", category: "About Us", sectionId: "about", subId: "vision", excerpt: "Motto: Service to Humanity is Service to God. Guiding rural temple preservation and welfare." },
  { title: "Tax Exemption 80G Approval Certificate", category: "Resources", sectionId: "resources", subId: "docs", excerpt: "Donors receive active tax exemption relief under Indian Income Tax Section 80G." },
  { title: "Annual Action Plan & Auditing (FY2026)", category: "Resources", sectionId: "resources", subId: "docs", excerpt: "Detailed priority guides, material ledger, financial trackers and banking information." },
  { title: "Official SBI Bank Account Details", category: "Donations", sectionId: "donate", subId: "donate", excerpt: "State Bank of India (SBI Direct): Account 42031010101082, MVP Colony Branch, IFSC SBIN0008023." },
  { title: "Volunteer with the Dharma Trust", category: "Get Involved", sectionId: "contact", subId: "volunteer", excerpt: "Join community welfare schemes, free meal packaging drives, and local temple cleanups." },
  { title: "Partner with Us (Institutional support)", category: "Get Involved", sectionId: "contact", subId: "partner", excerpt: "Collaborate as an institution, donor or technical company to guide larger restoration structures." },
  { title: "Contact Information & MVP Colony Office", category: "Contact", sectionId: "contact", subId: "contact-form", excerpt: "Office coordinates at Flat 402, Srinivasa Elite Apartment, Sector-5, MVP Colony, Visakhapatnam." }
];

export default function Navbar({ activeSection, setActiveSection, activeSubSection = '' }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false); // Mobile drawer toggle
  const [scrolled, setScrolled] = useState(false);
  const [currentLang, setCurrentLang] = useState('en');
  const [isSecurityOpen, setIsSecurityOpen] = useState(false);
  const [isFileProtocol, setIsFileProtocol] = useState(false);
  const [translationNotice, setTranslationNotice] = useState<string | null>(null);
  const [isTranslationLoading, setIsTranslationLoading] = useState(true);

  // Search state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(SEARCH_INDEX);

  // Active hover states for dropdowns (desktop)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Text flow layout direction (RTL support)
  const [isRTL, setIsRTL] = useState(false);

  // Mobile drawer nested accordions states
  const [mobileAccordions, setMobileAccordions] = useState<{ [key: string]: boolean }>({
    about: false,
    initiatives: false,
    getInvolved: false,
    resources: false,
  });

  const toggleMobileAccordion = (key: string) => {
    setMobileAccordions(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Toggle RTL Layout flow
  const handleRTLToggle = () => {
    const nextRTL = !isRTL;
    setIsRTL(nextRTL);
    if (nextRTL) {
      document.documentElement.dir = 'rtl';
    } else {
      document.documentElement.dir = 'ltr';
    }
  };

  // Check file protocol on mount
  useEffect(() => {
    if (window.location.protocol === "file:") {
      setIsFileProtocol(true);
      setTranslationNotice("Language translation requires localhost or deployed hosting.");
      setIsTranslationLoading(false);
    }
  }, []);

  const navbarRef = useRef<HTMLDivElement>(null);

  // Detect scroll to handle styling of sticky navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 45);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Listen to mouse clicks outside to close menus
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Sync translation language state from standard googtrans cookies
  useEffect(() => {
    const match = document.cookie.match(/googtrans=\/en\/([a-zA-Z-]+)/);
    if (match && match[1]) {
      setCurrentLang(match[1]);
    }
  }, []);

  // Search logic
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults(SEARCH_INDEX);
    } else {
      const q = searchQuery.toLowerCase();
      const filtered = SEARCH_INDEX.filter(item => 
        item.title.toLowerCase().includes(q) || 
        item.category.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q)
      );
      setSearchResults(filtered);
    }
  }, [searchQuery]);

  // Google Translate script initialization
  useEffect(() => {
    if (window.location.protocol === "file:") {
      setIsTranslationLoading(false);
      return;
    }

    if (!(window as any).googleTranslateElementInit) {
      (window as any).googleTranslateElementInit = () => {
        try {
          if ((window as any).google && (window as any).google.translate) {
            new (window as any).google.translate.TranslateElement({
              pageLanguage: 'en',
              includedLanguages: 'en,hi,te,or,ta,kn,ml',
              autoDisplay: false
            }, 'google_translate_element_hidden');
            setIsTranslationLoading(false);
          }
        } catch (e) {
          console.error("Google Translate Init callback failed:", e);
          setIsTranslationLoading(false);
        }
      };
    }

    const existingScript = document.querySelector('script[src*="translate.google.com"]');
    if (existingScript) {
      setIsTranslationLoading(false);
      return;
    }

    try {
      const script = document.createElement('script');
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      
      script.onload = () => {
        setTimeout(() => {
          if (!(window as any).google || !(window as any).google.translate) {
            console.warn("Google Translate loaded but Translate object is missing.");
          }
          setIsTranslationLoading(false);
        }, 3000);
      };

      script.onerror = () => {
        console.error("Failed to load Google Translate script.");
        setTranslationNotice("Could not load translation service.");
        setIsTranslationLoading(false);
      };

      document.body.appendChild(script);
    } catch (e) {
      console.error("Google Translate loader exception:", e);
      setIsTranslationLoading(false);
    }
  }, []);

  // Triggers the Google Translate dropdown change
  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lang = e.target.value;
    setCurrentLang(lang);
    
    if (window.location.protocol === "file:") {
      setTranslationNotice("Language translation requires localhost or deployed hosting.");
      return;
    }
    
    try {
      if (lang === 'en') {
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=" + window.location.hostname;
        document.cookie = "googtrans=/en/en; path=/;";
      } else {
        document.cookie = "googtrans=/en/" + lang + "; path=/;";
        document.cookie = "googtrans=/en/" + lang + "; path=/; domain=" + window.location.hostname;
      }
    } catch (err) {
      console.warn("Failed to set language cookie:", err);
    }

    const triggerTranslate = () => {
      const selectElement = document.querySelector('.goog-te-combo') as HTMLSelectElement;
      if (!selectElement) return;

      let valueToSet = lang;
      if (lang === 'en') {
        let hasEn = false;
        for (let i = 0; i < selectElement.options.length; i++) {
          if (selectElement.options[i].value === 'en') hasEn = true;
        }
        if (!hasEn) valueToSet = '';
      }

      selectElement.value = valueToSet;
      selectElement.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
    };

    triggerTranslate();
    setTimeout(triggerTranslate, 300);
  };

  const handleNavClick = (id: string, subId: string = '') => {
    setActiveSection(id, subId);
    setIsOpen(false);
    setActiveDropdown(null);
  };

  const handleSearchResultClick = (item: typeof SEARCH_INDEX[0]) => {
    setActiveSection(item.sectionId, item.subId);
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <div ref={navbarRef}>
      {/* 
        ========================================================================
        STICKY NAVIGATION & DISCLAIMER WRAPPER CONTAINER
        ========================================================================
      */}
      <div className="fixed top-0 left-0 right-0 z-50 flex flex-col">
        {/* 
          ========================================================================
          DESKTOP NAVBAR - COMPACT, STICKY & DEVOTIONAL WITH HIGH PORTABILITY
          ========================================================================
        */}
        <nav
          id="app_navbar"
          className={`relative w-full transition-all duration-300 ease-out bg-amber-950 text-white border-b border-amber-500/30 shadow-2xl ${
            scrolled ? 'py-1.5' : 'py-3'
          }`}
        >
        <div className="w-full max-w-[1445px] mx-auto px-4 lg:px-6">
          <div className="flex justify-between items-center h-14 md:h-16 w-full gap-2.5">
            
            {/* Brand Logo and Title */}
            <div
              className="flex items-center gap-3 cursor-pointer group shrink-0 notranslate select-none max-w-[45%] lg:max-w-[30%]"
              translate="no"
              onClick={() => handleNavClick('home')}
              id="brand_logo_section"
            >
              <img
                src={logoImage}
                alt="Prof. K. Krishnamacharyulu Trust Logo"
                className="w-auto h-11 md:h-13 xl:h-14 object-contain rounded-lg border border-amber-400/20 group-hover:scale-105 transition-transform duration-300 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col min-w-0">
                <span className="text-amber-100 font-serif font-black text-[10px] md:text-xs xl:text-[13px] tracking-wide leading-tight whitespace-nowrap overflow-hidden text-ellipsis block group-hover:text-amber-300 transition-colors">
                  Prof. K. Krishnamacharyulu
                </span>
                <span className="text-amber-400 font-sans text-[7px] md:text-[8.5px] font-extrabold tracking-widest uppercase mt-0.5 whitespace-nowrap overflow-hidden text-ellipsis block font-mono">
                  Memorial Charitable & Dharma Trust
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex flex-1 justify-center max-w-xl xl:max-w-2xl px-2">
              <ul className="flex items-center gap-1.5 font-sans relative">
                
                {/* 1. Home */}
                <li>
                  <button
                    onClick={() => handleNavClick('home')}
                    className={`px-3 py-2 text-[11px] font-extrabold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                      activeSection === 'home' ? 'text-yellow-300 bg-amber-900/40' : 'text-stone-100 hover:bg-amber-900/60'
                    }`}
                  >
                    Home
                  </button>
                </li>

                {/* 2. About Us Dropdown */}
                <li 
                  className="relative group"
                  onMouseEnter={() => setActiveDropdown('about')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    onClick={() => handleNavClick('about')}
                    className={`px-3 py-2 text-[11px] font-extrabold uppercase tracking-wider rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                      activeSection === 'about' ? 'text-yellow-300 bg-amber-900/40' : 'text-stone-100 hover:bg-amber-900/60'
                    }`}
                    aria-expanded={activeDropdown === 'about'}
                    aria-haspopup="true"
                  >
                    <span>About Us</span>
                    <ChevronDown className="w-3.5 h-3.5 text-amber-400/80 group-hover:text-amber-300" />
                  </button>

                  <AnimatePresence>
                    {activeDropdown === 'about' && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute left-0 mt-1 w-52 bg-amber-950 border border-amber-500/30 rounded-xl shadow-2xl p-2 z-50 text-left font-sans"
                      >
                        <button
                          onClick={() => handleNavClick('about', 'history')}
                          className={`w-full text-left px-3 py-2 rounded-lg text-[11px] font-bold tracking-wide transition-colors flex items-center justify-between ${
                            activeSection === 'about' && activeSubSection === 'history' ? 'bg-amber-900 text-yellow-300' : 'text-stone-100 hover:bg-amber-900/50 hover:text-white'
                          }`}
                        >
                          <span>Trust History & Biography</span>
                          <ChevronRight className="w-3 h-3 text-amber-500/70" />
                        </button>
                        <button
                          onClick={() => handleNavClick('about', 'vision')}
                          className={`w-full text-left px-3 py-2 rounded-lg text-[11px] font-bold tracking-wide transition-colors flex items-center justify-between mt-1 ${
                            activeSection === 'about' && activeSubSection === 'vision' ? 'bg-amber-900 text-yellow-300' : 'text-stone-100 hover:bg-amber-900/50 hover:text-white'
                          }`}
                        >
                          <span>Vision & Mission</span>
                          <ChevronRight className="w-3 h-3 text-amber-500/70" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>

                {/* 3. Our Initiatives (Mega Menu) */}
                <li 
                  className="relative group"
                  onMouseEnter={() => setActiveDropdown('initiatives')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    onClick={() => handleNavClick('temples')}
                    className={`px-3 py-2 text-[11px] font-extrabold uppercase tracking-wider rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                      activeSection === 'temples' ? 'text-yellow-300 bg-amber-900/40' : 'text-stone-100 hover:bg-amber-900/60'
                    }`}
                    aria-expanded={activeDropdown === 'initiatives'}
                    aria-haspopup="true"
                  >
                    <span>Our Initiatives</span>
                    <ChevronDown className="w-3.5 h-3.5 text-amber-400/80 group-hover:text-amber-300" />
                  </button>

                  <AnimatePresence>
                    {activeDropdown === 'initiatives' && (
                      <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 14 }}
                        className="absolute -left-16 mt-1 w-[320px] bg-amber-950 border border-amber-500/30 rounded-2xl shadow-2xl p-4 z-50 text-left font-sans"
                      >
                        <span className="text-[9px] font-extrabold uppercase tracking-widest text-amber-400 font-mono block mb-2 pb-1.5 border-b border-amber-500/10">Active Welfare Programs</span>
                        <div className="flex flex-col gap-2">
                          
                          {/* Program Card 1 */}
                          <div 
                            onClick={() => handleNavClick('temples', 'temple-support')}
                            className="bg-amber-900/20 border border-amber-500/10 rounded-xl p-2.5 hover:bg-amber-900/40 hover:border-amber-400/30 transition-all cursor-pointer group"
                          >
                            <div className="flex items-center gap-1.5 mb-1 text-orange-400">
                              <Landmark className="w-4 h-4" />
                              <span className="text-[10.5px] font-black uppercase tracking-wide">Temple Support Restoration</span>
                            </div>
                            <p className="text-[10px] text-stone-300 leading-tight">Waterproofing structural repairs and oil-lamp supply for neglected village shrines.</p>
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>

                {/* 4. Get Involved Dropdown */}
                <li 
                  className="relative group"
                  onMouseEnter={() => setActiveDropdown('get-involved')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    onClick={() => handleNavClick('donate')}
                    className={`px-3 py-2 text-[11px] font-extrabold uppercase tracking-wider rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                      activeSection === 'donate' ? 'text-yellow-300 bg-amber-900/40' : 'text-stone-100 hover:bg-amber-900/60'
                    }`}
                    aria-expanded={activeDropdown === 'get-involved'}
                    aria-haspopup="true"
                  >
                    <span>Get Involved</span>
                    <ChevronDown className="w-3.5 h-3.5 text-amber-400/80 group-hover:text-amber-300" />
                  </button>

                  <AnimatePresence>
                    {activeDropdown === 'get-involved' && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute left-0 mt-1 w-52 bg-amber-950 border border-amber-500/30 rounded-xl shadow-2xl p-2 z-50 text-left font-sans"
                      >
                        <button
                          onClick={() => handleNavClick('donate', 'donate')}
                          className={`w-full text-left px-3 py-2 rounded-lg text-[11px] font-bold tracking-wide transition-colors flex items-center gap-2 ${
                            activeSection === 'donate' ? 'bg-amber-900 text-yellow-300' : 'text-stone-100 hover:bg-amber-900/50'
                          }`}
                        >
                          <HeartHandshake className="w-3.5 h-3.5 text-orange-400" />
                          <span>Donate Securely</span>
                        </button>
                        <button
                          onClick={() => handleNavClick('contact', 'volunteer')}
                          className={`w-full text-left px-3 py-2 rounded-lg text-[11px] font-bold tracking-wide transition-colors flex items-center gap-2 mt-1 ${
                            activeSection === 'contact' && activeSubSection === 'volunteer' ? 'bg-amber-900 text-yellow-300' : 'text-stone-100 hover:bg-amber-900/50'
                          }`}
                        >
                          <UserCheck className="w-3.5 h-3.5 text-orange-400" />
                          <span>Volunteer With Us</span>
                        </button>
                        <button
                          onClick={() => handleNavClick('contact', 'partner')}
                          className={`w-full text-left px-3 py-2 rounded-lg text-[11px] font-bold tracking-wide transition-colors flex items-center gap-2 mt-1 ${
                            activeSection === 'contact' && activeSubSection === 'partner' ? 'bg-amber-900 text-yellow-300' : 'text-stone-100 hover:bg-amber-900/50'
                          }`}
                        >
                          <Users className="w-3.5 h-3.5 text-orange-400" />
                          <span>Partner With Us</span>
                        </button>
                        <button
                          onClick={() => handleNavClick('contact', 'contact-form')}
                          className={`w-full text-left px-3 py-2 rounded-lg text-[11px] font-bold tracking-wide transition-colors flex items-center gap-2 mt-1 ${
                            activeSection === 'contact' && activeSubSection === 'contact-form' ? 'bg-amber-900 text-yellow-300' : 'text-stone-100 hover:bg-amber-900/50'
                          }`}
                        >
                          <PhoneCall className="w-3.5 h-3.5 text-orange-400" />
                          <span>Contact Form</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>

                {/* 5. Resources Dropdown */}
                <li 
                  className="relative group"
                  onMouseEnter={() => setActiveDropdown('resources')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    onClick={() => handleNavClick('resources')}
                    className={`px-3 py-2 text-[11px] font-extrabold uppercase tracking-wider rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                      activeSection === 'resources' ? 'text-yellow-300 bg-amber-900/40' : 'text-stone-100 hover:bg-amber-900/60'
                    }`}
                    aria-expanded={activeDropdown === 'resources'}
                    aria-haspopup="true"
                  >
                    <span>Resources</span>
                    <ChevronDown className="w-3.5 h-3.5 text-amber-400/80 group-hover:text-amber-300" />
                  </button>

                  <AnimatePresence>
                    {activeDropdown === 'resources' && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute left-0 mt-1 w-52 bg-amber-950 border border-amber-500/30 rounded-xl shadow-2xl p-2 z-50 text-left font-sans"
                      >
                        <button
                          onClick={() => handleNavClick('resources', 'news')}
                          className={`w-full text-left px-3 py-2 rounded-lg text-[11px] font-bold tracking-wide transition-colors flex items-center justify-between ${
                            activeSection === 'resources' && activeSubSection === 'news' ? 'bg-amber-900 text-yellow-300' : 'text-stone-100 hover:bg-amber-900/50'
                          }`}
                        >
                          <span className="flex items-center gap-2"><Newspaper className="w-3.5 h-3.5 text-amber-400" /> News & Updates</span>
                        </button>
                        <button
                          onClick={() => handleNavClick('resources', 'blog')}
                          className={`w-full text-left px-3 py-2 rounded-lg text-[11px] font-bold tracking-wide transition-colors flex items-center justify-between mt-1 ${
                            activeSection === 'resources' && activeSubSection === 'blog' ? 'bg-amber-900 text-yellow-300' : 'text-stone-100 hover:bg-amber-900/50'
                          }`}
                        >
                          <span className="flex items-center gap-2"><BookOpen className="w-3.5 h-3.5 text-amber-400" /> Blog & Articles</span>
                        </button>
                        <button
                          onClick={() => handleNavClick('gallery', 'gallery')}
                          className={`w-full text-left px-3 py-2 rounded-lg text-[11px] font-bold tracking-wide transition-colors flex items-center justify-between mt-1 ${
                            activeSection === 'gallery' ? 'bg-amber-900 text-yellow-300' : 'text-stone-100 hover:bg-amber-900/50'
                          }`}
                        >
                          <span className="flex items-center gap-2"><GalleryIcon className="w-3.5 h-3.5 text-amber-400" /> Photo Gallery</span>
                        </button>
                        <button
                          onClick={() => handleNavClick('resources', 'docs')}
                          className={`w-full text-left px-3 py-2 rounded-lg text-[11px] font-bold tracking-wide transition-colors flex items-center justify-between mt-1 ${
                            activeSection === 'resources' && activeSubSection === 'docs' ? 'bg-amber-900 text-yellow-300' : 'text-stone-100 hover:bg-amber-900/50'
                          }`}
                        >
                          <span className="flex items-center gap-2"><FileText className="w-3.5 h-3.5 text-amber-400" /> Documents/Reports</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>

                {/* 6. Contact */}
                <li>
                  <button
                    onClick={() => handleNavClick('contact')}
                    className={`px-3 py-2 text-[11px] font-extrabold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                      activeSection === 'contact' ? 'text-yellow-300 bg-amber-900/40' : 'text-stone-100 hover:bg-amber-900/60'
                    }`}
                  >
                    Contact
                  </button>
                </li>

              </ul>
            </div>

            {/* Right badging, Language switcher & Action Buttons */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              
              {/* Search Trigger Button */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 bg-amber-900/40 border border-amber-500/20 hover:border-amber-400/50 text-amber-300 hover:text-yellow-300 rounded-full transition-all cursor-pointer min-w-[36px] min-h-[36px] flex items-center justify-center"
                aria-label="Open search engine Dialog"
                title="Search Site Content"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Text direction RTL/LTR toggle */}
              <button
                onClick={handleRTLToggle}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[9px] font-sans font-black bg-amber-900/40 border border-amber-500/20 hover:border-amber-400/50 hover:bg-amber-900 transition-colors uppercase cursor-pointer"
                title="Toggle Text Reading Flow Direction (LTR/RTL test)"
              >
                <Settings className="w-3.5 h-3.5 text-amber-400" />
                <span>FLOW: {isRTL ? 'RTL' : 'LTR'}</span>
              </button>

              {/* Client-Side E2EE Shield status */}
              <button
                onClick={() => setIsSecurityOpen(true)}
                className="flex items-center space-x-1 text-[9px] font-sans font-black text-amber-400 tracking-wider bg-amber-500/10 border border-amber-500/25 hover:border-amber-400/60 hover:bg-amber-500/15 transition-all duration-200 px-2.5 py-1.5 rounded-full cursor-pointer notranslate select-none"
                translate="no"
                title="Open Client End-to-End Encryption Security Center"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>SECURED 🔒</span>
              </button>

              {/* Language Selector Dropdown */}
              <div className="relative flex items-center bg-amber-950/40 border border-amber-500/20 rounded-full pl-2 pr-6 py-1.5 hover:bg-stone-900/10 hover:border-amber-400/50 transition-all duration-200 notranslate text-[10px] select-none" translate="no">
                <Globe className="w-3.5 h-3.5 mr-1 text-amber-400" />
                <select
                  className="bg-transparent font-bold text-[10px] text-stone-100 cursor-pointer outline-none focus:ring-0 appearance-none pr-0.5 border-none"
                  aria-label="Select Language"
                  onChange={handleLanguageChange}
                  value={currentLang}
                >
                  <option value="en" className="bg-amber-950 text-white">EN</option>
                  <option value="hi" className="bg-amber-950 text-white">HI</option>
                  <option value="te" className="bg-amber-950 text-white">TE</option>
                  <option value="or" className="bg-amber-950 text-white">OR</option>
                  <option value="ta" className="bg-amber-950 text-white">TA</option>
                  <option value="kn" className="bg-amber-950 text-white">KN</option>
                  <option value="ml" className="bg-amber-950 text-white">ML</option>
                </select>
                <ChevronDown className="w-3 h-3 text-amber-400 absolute right-1.5 pointer-events-none" />
              </div>

              {/* CTA Donate Now Trigger */}
              <button
                id="cta_nav_donate"
                onClick={() => handleNavClick('donate')}
                className="relative overflow-hidden px-4 py-2 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 text-white font-extrabold uppercase tracking-widest text-[9px] shadow-sm border border-amber-500/25 hover:border-amber-400/50 hover:shadow-lg hover:shadow-amber-500/25 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer flex items-center gap-1"
              >
                <HeartHandshake className="w-3 h-3 text-yellow-300 animate-pulse" />
                <span>Donate</span>
              </button>
            </div>

            {/* Mobile / Tablet Controls Bar */}
            <div className="flex lg:hidden items-center gap-2 shrink-0">
              {/* Quick Mobile Action (Search) */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-amber-400 bg-amber-900/30 rounded-xl hover:text-white transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center border border-amber-500/20"
                aria-label="Search mobile site"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Mobile hamburger Menu toggle */}
              <button
                id="mobile_menu_toggle"
                onClick={() => setIsOpen(!isOpen)}
                className="text-stone-100 p-2 rounded-xl hover:bg-amber-900 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <CloseIcon className="h-6 w-6 text-amber-400" /> : <HamburgerIcon className="h-6 w-6 text-amber-400" />}
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* 
        ========================================================================
        SITE UNDER CONSTRUCTION DISCLAIMER TAB BANNER (PLACED BELOW NAV BAR)
        ========================================================================
      */}
      <div 
        id="site_under_construction_top_banner"
        className="relative w-full h-7 md:h-8 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-stone-900 text-[9px] md:text-[10px] font-sans font-black text-center flex items-center justify-center gap-1.5 md:gap-2 border-b border-amber-600/30 shadow-md uppercase tracking-wider md:tracking-widest"
      >
        <span className="inline-flex items-center gap-1 bg-amber-950 text-yellow-300 font-mono text-[8px] md:text-[9px] font-extrabold px-1.5 py-0.5 rounded shadow-inner">
          <Sparkles className="w-2.5 h-2.5 text-yellow-300 shrink-0 animate-pulse" />
          DISCLAIMER
        </span>
        <span className="font-serif">Official Trust Web Portal is Under Construction — Some archives are currently being verified</span>
      </div>
    </div>

      {/* 
        ========================================================================
        MOBILE DRAWER WITH GENTLE ACCORDIONS
        ========================================================================
      */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-stone-950/70 backdrop-blur-xs z-40 lg:hidden"
            />

            {/* Sliding Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="fixed right-0 top-0 bottom-0 w-80 sm:w-96 bg-amber-950 border-l border-amber-500/25 shadow-2xl z-50 lg:hidden flex flex-col justify-between"
              id="mobile_nav_drawer"
            >
              {/* Drawer Container */}
              <div className="flex-1 overflow-y-auto px-5 py-6">
                
                {/* Header inside drawer */}
                <div className="flex items-center justify-between border-b border-amber-500/20 pb-4 mb-6">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center text-white font-bold text-[11px] select-none">
                      <span className="font-serif font-black">KK</span>
                    </div>
                    <span className="font-serif font-extrabold text-[10px] text-amber-100 tracking-wider uppercase">
                      KK Memorial Trust
                    </span>
                  </div>
                  
                  <button
                    id="close_mobile_menu"
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-full text-stone-300 hover:text-white hover:bg-amber-900 transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
                    aria-label="Close menu"
                  >
                    <CloseIcon className="h-5 w-5" />
                  </button>
                </div>

                {/* Mobile Drawer Navigation Items - Accordion Enabled */}
                <nav className="space-y-3 mt-2" id="mobile_drawer_items">
                  
                  {/* Item 1: Home */}
                  <button
                    onClick={() => handleNavClick('home')}
                    className={`w-full min-h-[44px] px-4 rounded-xl flex items-center space-x-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      activeSection === 'home' ? 'bg-amber-900 text-yellow-300 border-l-4 border-amber-400' : 'text-stone-100 hover:bg-amber-900/60'
                    }`}
                  >
                    <Compass className="w-4.5 h-4.5 text-amber-400 shrink-0" />
                    <span>Home</span>
                  </button>

                  {/* Item 2: About Us Accordion */}
                  <div className="space-y-1">
                    <button
                      onClick={() => toggleMobileAccordion('about')}
                      className="w-full min-h-[44px] px-4 rounded-xl flex items-center justify-between text-xs font-bold uppercase tracking-wider text-stone-100 hover:bg-amber-900/60 cursor-pointer"
                    >
                      <div className="flex items-center space-x-3">
                        <Info className="w-4.5 h-4.5 text-amber-400 shrink-0" />
                        <span>About Us</span>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-amber-450 transition-transform ${mobileAccordions.about ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileAccordions.about && (
                      <div className="pl-8 space-y-1 mt-1 bg-amber-950/20 rounded-xl p-1.5 border border-amber-500/5">
                        <button
                          onClick={() => handleNavClick('about', 'history')}
                          className="w-full text-left py-2 px-3 text-[11px] font-bold text-stone-300 hover:text-white rounded-lg"
                        >
                          • Trust History & Biography
                        </button>
                        <button
                          onClick={() => handleNavClick('about', 'vision')}
                          className="w-full text-left py-2 px-3 text-[11px] font-bold text-stone-300 hover:text-white rounded-lg mt-0.5"
                        >
                          • Vision & Mission
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Item 3: Our Initiatives Accordion */}
                  <div className="space-y-1">
                    <button
                      onClick={() => toggleMobileAccordion('initiatives')}
                      className="w-full min-h-[44px] px-4 rounded-xl flex items-center justify-between text-xs font-bold uppercase tracking-wider text-stone-100 hover:bg-amber-900/60 cursor-pointer"
                    >
                      <div className="flex items-center space-x-3">
                        <Landmark className="w-4.5 h-4.5 text-amber-400 shrink-0" />
                        <span>Our Initiatives</span>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-amber-450 transition-transform ${mobileAccordions.initiatives ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileAccordions.initiatives && (
                      <div className="pl-8 space-y-1 mt-1 bg-amber-950/20 rounded-xl p-1.5 border border-amber-500/5">
                        <button
                          onClick={() => handleNavClick('temples', 'temple-support')}
                          className="w-full text-left py-2 px-3 text-[11px] font-bold text-stone-300 hover:text-white rounded-lg"
                        >
                          • Dilapidated Temple Restoration
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Item 4: Get Involved Accordion */}
                  <div className="space-y-1">
                    <button
                      onClick={() => toggleMobileAccordion('getInvolved')}
                      className="w-full min-h-[44px] px-4 rounded-xl flex items-center justify-between text-xs font-bold uppercase tracking-wider text-stone-100 hover:bg-amber-900/60 cursor-pointer"
                    >
                      <div className="flex items-center space-x-3">
                        <HeartHandshake className="w-4.5 h-4.5 text-amber-400 shrink-0" />
                        <span>Get Involved</span>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-amber-450 transition-transform ${mobileAccordions.getInvolved ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileAccordions.getInvolved && (
                      <div className="pl-8 space-y-1 mt-1 bg-amber-950/20 rounded-xl p-1.5 border border-amber-500/5">
                        <button
                          onClick={() => handleNavClick('donate', 'donate')}
                          className="w-full text-left py-2 px-3 text-[11px] font-bold text-stone-300 hover:text-white rounded-lg"
                        >
                          • Secure Donations
                        </button>
                        <button
                          onClick={() => handleNavClick('contact', 'volunteer')}
                          className="w-full text-left py-2 px-3 text-[11px] font-bold text-stone-300 hover:text-white rounded-lg mt-0.5"
                        >
                          • Volunteer Registration
                        </button>
                        <button
                          onClick={() => handleNavClick('contact', 'partner')}
                          className="w-full text-left py-2 px-3 text-[11px] font-bold text-stone-300 hover:text-white rounded-lg mt-0.5"
                        >
                          • Partner Collaborations
                        </button>
                        <button
                          onClick={() => handleNavClick('contact', 'contact-form')}
                          className="w-full text-left py-2 px-3 text-[11px] font-bold text-stone-300 hover:text-white rounded-lg mt-0.5"
                        >
                          • Send Inquiries Message
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Item 5: Resources Accordion */}
                  <div className="space-y-1">
                    <button
                      onClick={() => toggleMobileAccordion('resources')}
                      className="w-full min-h-[44px] px-4 rounded-xl flex items-center justify-between text-xs font-bold uppercase tracking-wider text-stone-100 hover:bg-amber-900/60 cursor-pointer"
                    >
                      <div className="flex items-center space-x-3">
                        <FileText className="w-4.5 h-4.5 text-amber-400 shrink-0" />
                        <span>Resources</span>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-amber-450 transition-transform ${mobileAccordions.resources ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileAccordions.resources && (
                      <div className="pl-8 space-y-1 mt-1 bg-amber-950/20 rounded-xl p-1.5 border border-amber-500/5">
                        <button
                          onClick={() => handleNavClick('resources', 'news')}
                          className="w-full text-left py-2 px-3 text-[11px] font-bold text-stone-300 hover:text-white rounded-lg"
                        >
                          • News & Public Announcements
                        </button>
                        <button
                          onClick={() => handleNavClick('resources', 'blog')}
                          className="w-full text-left py-2 px-3 text-[11px] font-bold text-stone-300 hover:text-white rounded-lg mt-0.5"
                        >
                          • Heritage Blog Articles
                        </button>
                        <button
                          onClick={() => handleNavClick('gallery', 'gallery')}
                          className="w-full text-left py-2 px-3 text-[11px] font-bold text-stone-300 hover:text-white rounded-lg mt-0.5"
                        >
                          • Photo Gallery Album
                        </button>
                        <button
                          onClick={() => handleNavClick('resources', 'docs')}
                          className="w-full text-left py-2 px-3 text-[11px] font-bold text-stone-300 hover:text-white rounded-lg mt-0.5"
                        >
                          • Official Audits & Reports PDF
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Item 6: Contact */}
                  <button
                    onClick={() => handleNavClick('contact')}
                    className={`w-full min-h-[44px] px-4 rounded-xl flex items-center space-x-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      activeSection === 'contact' ? 'bg-amber-900 text-yellow-300 border-l-4 border-amber-400' : 'text-stone-100 hover:bg-amber-900/60'
                    }`}
                  >
                    <PhoneCall className="w-4.5 h-4.5 text-amber-400 shrink-0" />
                    <span>Contact Us</span>
                  </button>

                  {/* LTR/RTL Flow Toggle for Mobile */}
                  <div className="px-4 py-2 border border-amber-500/20 bg-amber-900/40 rounded-xl flex items-center justify-between mt-4">
                    <span className="text-[10px] font-extrabold text-amber-300 uppercase shrink-0">Reading Direction</span>
                    <button
                      onClick={handleRTLToggle}
                      className="px-3 py-1 bg-amber-500 text-stone-950 text-[10px] font-black rounded-lg uppercase tracking-wider"
                    >
                      {isRTL ? 'Set LTR' : 'Set RTL'}
                    </button>
                  </div>

                  {/* Client-Side E2EE Shield status for mobile */}
                  <div className="px-4 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-between notranslate select-none" translate="no">
                    <div className="flex items-center space-x-2">
                      <ShieldCheck className="w-4 h-4 text-amber-400" />
                      <span className="text-[10px] text-amber-200 font-extrabold uppercase">Local E2E Security</span>
                    </div>
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        setIsSecurityOpen(true);
                      }}
                      className="px-2.5 py-1 bg-amber-400 text-stone-950 font-extrabold text-[9px] uppercase tracking-wider rounded-md hover:bg-amber-300 transition-colors"
                    >
                      Status
                    </button>
                  </div>

                  {/* Language Selector for mobile devices */}
                  <div className="relative px-4 py-3 bg-amber-900 border border-amber-500/20 rounded-xl flex items-center space-x-3 hover:bg-amber-900/85 transition-all duration-200 notranslate select-none" translate="no">
                    <Globe className="w-5 h-5 text-amber-400 shrink-0" />
                    <select
                      className="w-full bg-transparent text-white text-xs font-bold focus:outline-none cursor-pointer appearance-none pr-8 border-none"
                      aria-label="Select Language"
                      onChange={handleLanguageChange}
                      value={currentLang}
                    >
                      <option value="en" className="bg-amber-950 text-white">English (EN)</option>
                      <option value="hi" className="bg-amber-950 text-white">हिन्दी (Hindi)</option>
                      <option value="te" className="bg-amber-950 text-white">తెలుగు (Telugu)</option>
                      <option value="or" className="bg-amber-950 text-white">ଓଡ଼ିଆ (Oriya)</option>
                      <option value="ta" className="bg-amber-950 text-white">தமிழ் (Tamil)</option>
                      <option value="kn" className="bg-amber-950 text-white">ಕನ್ನಡ (Kannada)</option>
                      <option value="ml" className="bg-amber-950 text-white">മലയാളം (Malayalam)</option>
                    </select>
                    <ChevronDown className="w-5 h-5 text-amber-400 absolute right-4 pointer-events-none" />
                  </div>

                </nav>
              </div>

              {/* Secure Trust Drawer Footer */}
              <div className="p-4 bg-stone-950/50 border-t border-amber-500/20 text-center select-none">
                <p className="text-[10px] text-amber-200 font-bold mb-2">
                  Reg No: {TRUST_META.regNo}
                </p>
                <div className="flex justify-center items-center space-x-1.5 text-[9px] text-emerald-400 font-black uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full w-fit mx-auto mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>80G Active Welfare</span>
                </div>
                <button
                  id="mobile_drawer_donate_btn"
                  onClick={() => handleNavClick('donate')}
                  className="w-full min-h-[44px] rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs uppercase tracking-widest shadow-md transition-colors cursor-pointer"
                >
                  Donate Securely
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 
        ========================================================================
        ADVANCED HIGH-CONTRAST PORTAL SEARCH MODAL (INTEGRATED)
        ========================================================================
      */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-55 overflow-y-auto" role="dialog" aria-modal="true">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSearchOpen(false)}
              className="fixed inset-0 bg-stone-950/80 backdrop-blur-xs"
            />
            
            {/* Search panel container */}
            <div className="flex min-h-screen items-start justify-center p-4 pt-16 sm:pt-24 relative z-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{ type: 'spring', duration: 0.35 }}
                className="w-full max-w-2xl bg-amber-950 border border-amber-500/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col font-sans"
              >
                {/* Search field bar */}
                <div className="p-4 border-b border-amber-500/20 flex items-center gap-3 relative">
                  <Search className="w-5 h-5 text-amber-400 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search temples, audits, registrations, welfare schemes..."
                    className="w-full bg-transparent border-none text-stone-100 placeholder-stone-400 font-bold text-sm focus:outline-none focus:ring-0"
                    autoFocus
                  />
                  <button
                    onClick={() => setIsSearchOpen(false)}
                    className="p-1 px-2.0 hover:bg-amber-900 border border-amber-500/25 uppercase text-[9px] font-black tracking-wider text-amber-300 rounded-md shrink-0 flex items-center justify-center cursor-pointer min-w-[44px]"
                  >
                    Close
                  </button>
                </div>

                {/* Listing of matched assets */}
                <div className="flex-1 max-h-96 overflow-y-auto p-4 space-y-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400/80 font-mono block mb-2">
                    Search Results ({searchResults.length})
                  </span>

                  {searchResults.length === 0 ? (
                    <div className="text-center py-10">
                      <p className="text-stone-400 text-xs font-semibold leading-relaxed">No matching results found for "{searchQuery}".</p>
                      <p className="text-stone-500 text-[10px] uppercase font-bold tracking-wider mt-1.5">Try searching: sbi, 80g, restore, sabbavaram or volunteer</p>
                    </div>
                  ) : (
                    searchResults.map((item, index) => (
                      <div
                        key={index}
                        onClick={() => handleSearchResultClick(item)}
                        className="bg-amber-900/10 border border-amber-500/15 rounded-xl p-3 hover:bg-amber-900/40 hover:border-amber-400/35 transition-all cursor-pointer flex items-start gap-3 group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center shrink-0 mt-0.5 select-none">
                          <SearchCheck className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] font-black uppercase text-orange-400 font-mono tracking-widest bg-orange-500/5 px-2 py-0.5 rounded border border-orange-500/10">
                              {item.category}
                            </span>
                            <span className="text-[9px] text-stone-500 font-semibold group-hover:text-amber-400 transition-colors uppercase">
                              Jump to page →
                            </span>
                          </div>
                          <h4 className="font-serif text-sm font-bold text-amber-100 group-hover:text-amber-300 mt-1 transition-colors">
                            {item.title}
                          </h4>
                          <p className="text-stone-400 text-[11px] leading-relaxed mt-0.5">
                            {item.excerpt}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="bg-stone-950/60 p-3 border-t border-amber-500/10 text-center text-[10px] font-mono text-stone-500">
                  Guiding rapid discovery of kkgovinda.org trust assets.
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Dynamic Security Center Modal Overlay */}
      <SecurityCenter isOpen={isSecurityOpen} onClose={() => setIsSecurityOpen(false)} />

      {/* Dynamic Translation Status Loader / Notification Toast */}
      <AnimatePresence>
        {translationNotice && (
          <motion.div
            initial={{ opacity: 0, y: -55, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -55, scale: 0.95 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-55 w-11/12 max-w-sm bg-stone-900 border border-amber-500/40 px-4 py-3 rounded-xl shadow-xl flex items-start gap-2.5 text-stone-100 font-sans cursor-default"
          >
            <Globe className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400 block mb-0.5 font-mono">Translation Status</span>
              <p className="text-xs text-stone-300 leading-snug font-medium">{translationNotice}</p>
            </div>
            <button
              onClick={() => setTranslationNotice(null)}
              className="text-stone-400 hover:text-stone-200 transition-colors p-1"
              aria-label="Close Notice"
            >
              <CloseIcon className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
