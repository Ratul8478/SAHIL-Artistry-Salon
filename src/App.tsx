/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Booking from './components/Booking';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Dashboard from './components/Dashboard';
import AiConsultant from './components/AiConsultant';
import Footer from './components/Footer';
import { Service } from './types';
import { Sparkles, MessageCircle, HelpCircle, X, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [preselectedService, setPreselectedService] = useState<Service | null>(null);
  const [showAiModal, setShowAiModal] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Monitor scroll for back-to-top indicator
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleServiceSelection = (service: Service) => {
    setPreselectedService(service);
    setActiveTab('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookClick = () => {
    setPreselectedService(null);
    setActiveTab('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreClick = () => {
    setActiveTab('services');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#111111] text-[#FDF7F0] font-sans selection:bg-amber-500/30 selection:text-amber-500 flex flex-col min-h-screen relative overflow-x-hidden">
      
      {/* 1. Global Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onBookClick={handleBookClick}
      />

      {/* 2. Main Tab View Router */}
      <main className="flex-grow pt-[72px] relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
          >
            {activeTab === 'home' && (
              <>
                <Hero
                  onBookClick={handleBookClick}
                  onExploreClick={handleExploreClick}
                />
                
                {/* Visual Accent Spacer */}
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                  <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-amber-500/15 to-transparent" />
                </div>

                <About />

                <div className="max-w-7xl mx-auto px-4 md:px-8">
                  <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-amber-500/15 to-transparent" />
                </div>

                {/* Inline services sample list */}
                <div className="py-12 bg-[#111111]">
                  <div className="text-center max-w-xl mx-auto mb-8 select-none">
                    <span className="text-xs uppercase tracking-widest text-amber-500 font-bold block mb-1">Our Offerings</span>
                    <h3 className="font-serif text-2xl text-white">Signature Formulations</h3>
                  </div>
                  <Services onServiceSelect={handleServiceSelection} />
                </div>

                <div className="max-w-7xl mx-auto px-4 md:px-8">
                  <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-amber-500/15 to-transparent" />
                </div>

                <Testimonials />

                <div className="max-w-7xl mx-auto px-4 md:px-8">
                  <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-amber-500/15 to-transparent" />
                </div>

                <Contact />
              </>
            )}

            {activeTab === 'about' && <About />}

            {activeTab === 'services' && (
              <Services onServiceSelect={handleServiceSelection} />
            )}

            {activeTab === 'gallery' && <Gallery />}

            {activeTab === 'booking' && (
              <Booking
                preselectedService={preselectedService}
                onBookingComplete={(apt) => {
                  console.log('Reservation completed inside app root:', apt);
                }}
              />
            )}

            {activeTab === 'testimonials' && <Testimonials />}

            {activeTab === 'contact' && <Contact />}

            {activeTab === 'ai-consultant' && <AiConsultant />}

            {activeTab === 'dashboard' && <Dashboard />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Floating Side Interactive AI Assistant Quick Trigger Widget */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3 items-end">
        
        {/* Help tooltip message */}
        <div className="bg-[#1a1a1a]/95 border border-amber-500/20 text-[#FDF7F0] text-[10px] uppercase tracking-wider py-1.5 px-3 rounded-lg shadow-lg hidden sm:block animate-bounce max-w-[200px] text-center font-semibold text-amber-400">
          ✨ Try Sahil AI Stylist
        </div>

        {/* Float Action Circle */}
        <button
          id="btn-ai-floating-trigger"
          onClick={() => {
            setActiveTab('ai-consultant');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="w-12 h-12 bg-amber-500 hover:bg-amber-600 rounded-full flex items-center justify-center text-[#111111] shadow-2xl shadow-amber-500/35 hover:scale-105 transition-transform duration-300 cursor-pointer border border-[#FFF8F5]/10"
          title="Open AI Beauty Consultant"
        >
          <MessageCircle className="w-5 h-5" />
        </button>

        {/* Back to top scroll navigation indicator */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={scrollToTop}
              className="w-10 h-10 bg-[#1a1a1a] border border-white/10 hover:border-amber-500/50 rounded-full flex items-center justify-center text-white/70 hover:text-amber-500 shadow-md cursor-pointer transition-colors duration-300"
              title="Scroll to Top"
            >
              <ChevronUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* 4. Shared Footer Grid */}
      <Footer
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        activeTab={activeTab}
      />
    </div>
  );
}
