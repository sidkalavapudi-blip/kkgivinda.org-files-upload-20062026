/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import About from './components/About';
import Temples from './components/Temples';
import DonationForm from './components/DonationForm';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Structure from './components/Structure';
import ResourcesHub from './components/ResourcesHub';
import NotFound from './components/NotFound';

import { ArrowUp, PhoneCall, Home as HomeIcon, ChevronRight as BreadcrumbChevron } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';



export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [activeSubSection, setActiveSubSection] = useState('');
  const [selectedTemple, setSelectedTemple] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Synchronize state with URL hash and check directories
  useEffect(() => {
    const handleNavigationSync = () => {
      const hash = window.location.hash.trim().replace(/^#\/?/, '');
      if (!hash) {
        // Only set default if we are at home path, otherwise if they loaded an unmapped path show 404
        const pathname = window.location.pathname;
        if (pathname === '/' || pathname === '/index.html') {
          setActiveSection('home');
          setActiveSubSection('');
        } else {
          setActiveSection('404');
        }
        return;
      }

      const [sec, sub] = hash.split('/');
      const registeredSections = ['home', 'about', 'temples', 'gallery', 'donate', 'contact', 'resources', 'structure'];
      if (registeredSections.includes(sec)) {
        setActiveSection(sec);
        setActiveSubSection(sub || '');
      } else {
        setActiveSection('404');
      }
    };

    window.addEventListener('hashchange', handleNavigationSync);
    // Execute on initial run to restore shared states
    handleNavigationSync();

    return () => {
      window.removeEventListener('hashchange', handleNavigationSync);
    };
  }, []);

  // Scroll-to-top detection
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSupportTemple = (templeName: string) => {
    setSelectedTemple(templeName);
    setActiveSection('donate');
    setActiveSubSection('donate');
    window.location.hash = `donate/donate`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string, subId: string = '') => {
    setActiveSection(id);
    setActiveSubSection(subId);
    if (id === 'home') {
      window.location.hash = '';
    } else {
      window.location.hash = subId ? `${id}/${subId}` : id;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Helper to resolve breadcrumb labels based on active section states
  const getBreadcrumbs = () => {
    const paths = [{ label: 'Home', section: 'home', sub: '' }];

    if (activeSection === 'home') {
      return [];
    }

    // Determine parent path segment
    if (activeSection === 'about') {
      paths.push({ label: 'About Us', section: 'about', sub: '' });
      if (activeSubSection === 'history') {
        paths.push({ label: 'Trust History & Biography', section: 'about', sub: 'history' });
      } else if (activeSubSection === 'vision') {
        paths.push({ label: 'Vision & Mission', section: 'about', sub: 'vision' });
      } else {
        paths.push({ label: 'Overview', section: 'about', sub: '' });
      }
    } else if (activeSection === 'temples') {
      paths.push({ label: 'Our Initiatives', section: 'temples', sub: '' });
      if (activeSubSection === 'temple-support') {
        paths.push({ label: 'Temple Support Programs', section: 'temples', sub: 'temple-support' });
      } else {
        paths.push({ label: 'Overview', section: 'temples', sub: '' });
      }
    } else if (activeSection === 'donate') {
      paths.push({ label: 'Get Involved', section: 'donate', sub: '' });
      paths.push({ label: 'Donate Securely', section: 'donate', sub: 'donate' });
    } else if (activeSection === 'contact') {
      paths.push({ label: 'Get Involved', section: 'contact', sub: '' });
      if (activeSubSection === 'volunteer') {
        paths.push({ label: 'Volunteer Registration', section: 'contact', sub: 'volunteer' });
      } else if (activeSubSection === 'partner') {
        paths.push({ label: 'Partner With Us', section: 'contact', sub: 'partner' });
      } else if (activeSubSection === 'contact-form') {
        paths.push({ label: 'Contact Form Inquiry', section: 'contact', sub: 'contact-form' });
      } else {
        paths.push({ label: 'Contact Us', section: 'contact', sub: '' });
      }
    } else if (activeSection === 'resources') {
      paths.push({ label: 'Resources Hub', section: 'resources', sub: '' });
      if (activeSubSection === 'news') {
        paths.push({ label: 'News & Updates', section: 'resources', sub: 'news' });
      } else if (activeSubSection === 'blog') {
        paths.push({ label: 'Blog & Articles', section: 'resources', sub: 'blog' });
      } else if (activeSubSection === 'docs') {
        paths.push({ label: 'Documents & Reports', section: 'resources', sub: 'docs' });
      } else {
        paths.push({ label: 'General Resources', section: 'resources', sub: '' });
      }
    } else if (activeSection === 'gallery') {
      paths.push({ label: 'Resources', section: 'gallery', sub: '' });
      paths.push({ label: 'Photo Gallery Archive', section: 'gallery', sub: 'gallery' });
    } else if (activeSection === 'structure') {
      paths.push({ label: 'Trust Governing Structure', section: 'structure', sub: '' });
    }

    return paths;
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <div className="bg-amber-50/20 text-stone-800 min-h-screen selection:bg-orange-500 selection:text-white overflow-x-hidden w-full relative">
      
       {/* Main sticky navigation */}
      <Navbar activeSection={activeSection} setActiveSection={scrollToSection} activeSubSection={activeSubSection} />

      {/* Content sections mounts */}
      <main className={`relative min-h-[60vh] ${activeSection !== 'home' ? 'pt-32 sm:pt-36' : 'pt-28 sm:pt-32'}`}>
        
        {/* Dynamic Breadcrumbs Navigation Trail */}
        <AnimatePresence>
          {breadcrumbs.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="bg-amber-100/45 border-y border-amber-500/10 py-2.5 px-4 mb-4"
              id="breadcrumb_trail_container"
            >
              <div className="max-w-7xl mx-auto flex items-center space-x-1.5 text-[10.5px] text-stone-500 antialiased font-serif font-black">
                <button 
                  onClick={() => scrollToSection('home')} 
                  className="hover:text-orange-700 transition-colors flex items-center gap-1 font-bold cursor-pointer"
                  title="Return Home"
                >
                  <HomeIcon className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                  <span className="sr-only">Home</span>
                </button>

                {breadcrumbs.map((crumb, idx) => (
                  <React.Fragment key={idx}>
                    {idx > 0 && <BreadcrumbChevron className="w-3 h-3 text-stone-400 shrink-0" />}
                    {idx > 0 && (
                      <button
                        onClick={() => scrollToSection(crumb.section, crumb.sub)}
                        disabled={idx === breadcrumbs.length - 1}
                        className={`transition-colors font-bold ${
                          idx === breadcrumbs.length - 1 
                            ? 'text-orange-900/90 font-black cursor-default' 
                            : 'hover:text-orange-700 cursor-pointer'
                        }`}
                      >
                        {crumb.label}
                      </button>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
              {activeSection === 'home' && <Hero onNavigate={scrollToSection} />}
              {activeSection === 'about' && <About />}
              {activeSection === 'temples' && <Temples onSelectTemple={handleSupportTemple} />}
              {activeSection === 'gallery' && <Gallery />}
              {activeSection === 'donate' && (
                <DonationForm
                  selectedTempleFromCard={selectedTemple}
                  setSelectedTempleFromCard={setSelectedTemple}
                />
              )}
              {activeSection === 'contact' && <Contact />}
              {activeSection === 'resources' && <ResourcesHub initialTab={activeSubSection as any || 'news'} />}
              {activeSection === 'structure' && <Structure />}
              {activeSection === '404' && <NotFound onNavigate={scrollToSection} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Ground Footer */}
      <Footer onNavigate={scrollToSection} />

      {/* Side floats widgets */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-3 z-40" id="floating_controls">
        
        {/* Floating Call Assistance button */}
        <a
          href="tel:+919440123456"
          className="w-12 h-12 rounded-full bg-gradient-to-tr from-orange-600 to-amber-500 text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all text-xs font-bold ring-4 ring-orange-100"
          title="Direct Support Hotline"
        >
          <PhoneCall className="w-5 h-5 animate-pulse" />
        </a>

        {/* Floating Scroll To Top button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => scrollToSection('home')}
              className="w-12 h-12 rounded-full bg-amber-950 text-white flex items-center justify-center shadow-lg hover:bg-amber-900 transition-all cursor-pointer border border-amber-900"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

      </div>

    </div>
  );
}

