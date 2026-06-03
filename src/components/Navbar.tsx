/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import Logo from './Logo';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onBookClick: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'booking', label: 'Appointments' },
    { id: 'testimonials', label: 'Reviews' },
    { id: 'contact', label: 'Contact' },
    { id: 'dashboard', label: 'Staff Login' }
  ];

  return (
    <>
      <header
        id="navbar-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-shadow-xl border-b border-amber-500/10 backdrop-blur-md bg-[#111111]/90 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Elegant Serif Logo */}
            <div
              id="brand-logo"
              className="flex items-center space-x-2.5 cursor-pointer group"
              onClick={() => setActiveTab('home')}
            >
              <Logo className="w-10 h-10 group-hover:scale-105 transition-transform duration-500" isDarkBackground={true} />
              <div>
                <span className="font-serif text-lg tracking-[0.25em] text-[#FDF7F0] block font-bold leading-none">
                  SAHIL
                </span>
                <span className="text-[10px] tracking-[0.3em] uppercase text-amber-500 block pt-0.5">
                  Artistry Salon
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav id="desktop-nav" className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`relative font-sans text-xs tracking-wider uppercase font-medium transition-all duration-300 py-1 cursor-pointer ${
                    activeTab === item.id
                      ? 'text-amber-500 font-semibold'
                      : 'text-[#FDF7F0]/80 hover:text-amber-400'
                  }`}
                >
                  {item.label}
                  {activeTab === item.id && (
                    <motion.div
                      layoutId="navActiveLine"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-amber-500"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </nav>

            {/* Contact Call & Action buttons */}
            <div className="hidden sm:flex items-center space-x-4">
              <a
                href="tel:8777502669"
                id="header-phone-link"
                className="flex items-center space-x-2 font-mono text-xs text-[#FDF7F0]/80 hover:text-amber-500 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-amber-500" />
                <span>+91 87775 02669</span>
              </a>
              <button
                id="header-cta-book"
                onClick={onBookClick}
                className="bg-amber-500 hover:bg-amber-600 text-[#111111] font-sans text-xs tracking-wider uppercase font-semibold px-6 py-2.5 rounded-full transition-transform hover:scale-105 shadow-lg shadow-amber-500/20 flex items-center space-x-2 border border-transparent hover:border-amber-400/50 cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Reserve Seat</span>
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              id="mobile-menu-trigger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-[#FDF7F0]/90 focus:outline-none p-1 border border-[#FDF7F0]/10 rounded hover:border-amber-500/30 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-amber-500" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[64px] left-0 right-0 bg-[#111111]/98 border-b border-amber-500/10 backdrop-blur-lg z-40 lg:hidden overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  id={`mobile-nav-link-${item.id}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left py-2 px-3 rounded-lg text-sm tracking-wider uppercase font-sans ${
                    activeTab === item.id
                      ? 'bg-amber-500/10 text-amber-500 font-semibold border-l-2 border-amber-500'
                      : 'text-[#FDF7F0]/80 hover:bg-[#111111]-light/50 hover:text-amber-500'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
              <div className="pt-4 border-t border-amber-500/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <a
                  href="tel:8777502669"
                  id="mobile-phone-link"
                  className="flex items-center space-x-2 font-mono text-sm text-[#FDF7F0]/80"
                >
                  <Phone className="w-4 h-4 text-amber-500" />
                  <span>+91 87775 02669</span>
                </a>
                <button
                  id="mobile-cta-book"
                  onClick={() => {
                    onBookClick();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full sm:w-auto bg-amber-500 text-[#111111] font-sans text-xs tracking-wider uppercase font-semibold py-3 px-6 rounded-full text-center flex items-center justify-center space-x-2 hover:bg-amber-600 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Reserve Seat Now</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
