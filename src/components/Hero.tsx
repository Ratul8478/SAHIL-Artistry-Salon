/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Award, Star, Scissors, Users, Calendar, ArrowRight } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onBookClick, onExploreClick }: HeroProps) {
  // Simple countdown ticker mockup that iterates nicely upon load
  const [counts, setCounts] = useState({ clients: 0, services: 0, rating: 0, experts: 0 });

  useEffect(() => {
    const duration = 2000; // ms
    const startTime = Date.now();

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      setCounts({
        clients: Math.floor(progress * 5000),
        services: Math.floor(progress * 10000),
        rating: Math.round((progress * 5) * 10) / 10,
        experts: Math.floor(progress * 10)
      });

      if (progress === 1) {
        clearInterval(timer);
        setCounts({ clients: 5000, services: 10000, rating: 5.0, experts: 10 });
      }
    }, 45);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero-section"
      className="relative min-h-screen bg-[#111111] overflow-hidden flex flex-col justify-center pt-24"
    >
      {/* Golden Glowing Blur Nodes in Backdrop */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-amber-500/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-80 h-90 bg-amber-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative luxury vector lines */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-12 md:py-16">
        
        {/* Left Side: Copy and CTAs */}
        <div className="lg:col-span-7 space-y-8 select-none text-center lg:text-left">
          {/* VIP Welcome Badge */}
          <motion.div
            id="hero-badge"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-500/10 to-amber-500/30 border border-amber-500/20 px-4 py-1.5 rounded-full"
          >
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="text-[10px] sm:text-xs font-sans tracking-[0.1em] text-amber-400 font-semibold uppercase">
              5.0 Rated Kolkata Luxury Destination
            </span>
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-wide text-[#FDF7F0] leading-[1.12]"
            >
              Sculpting Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-400 to-[#FFF8F5]">
                Masterpiece
              </span>, <br className="hidden sm:block" />
              Defining Your Prestige
            </motion.h1>

            <motion.p
              id="hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-sans text-sm sm:text-base text-[#FDF7F0]/70 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light"
            >
              Sahil Artistry Salon is an exclusive, luxury sanctuary in Kolkata. Guided by award-winning bridal and styling maven 
              Sahil Roy, we construct custom beauty therapies, dimensional haircoloring, and royal couture styling.
            </motion.p>
          </div>

          {/* Call to Actions */}
          <motion.div
            id="hero-ctas"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <button
              id="hero-btn-book"
              onClick={onBookClick}
              className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-[#111111] font-sans text-xs tracking-widest uppercase font-bold py-4 px-8 rounded-full transition-transform hover:scale-105 shadow-xl shadow-amber-500/20 cursor-pointer"
            >
              Reserve Seat
            </button>
            <button
              id="hero-btn-services"
              onClick={onExploreClick}
              className="w-full sm:w-auto bg-transparent hover:bg-[#FDF7F0]/5 text-[#FDF7F0] border border-[#FDF7F0]/20 hover:border-amber-500/50 font-sans text-xs tracking-widest uppercase font-bold py-4 px-8 rounded-full transition-all flex items-center justify-center space-x-2 group cursor-pointer"
            >
              Explore Services
              <ArrowRight className="w-4 h-4 text-[#FDF7F0]/80 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Right Side: Showcase image & Stats board */}
        <div className="lg:col-span-5 relative w-full pt-6">
          <motion.div
            id="hero-image-board"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="relative max-w-md mx-auto"
          >
            {/* Outline backdrop element */}
            <div className="absolute -inset-1.5 border border-amber-500/30 rounded-2xl pointer-events-none translate-x-2.5 translate-y-2.5" />
            
            {/* Core Image Container */}
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600"
                alt="Luxury Indian Bridal Masterpiece"
                id="hero-cover-img"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover select-none pointer-events-none hover:scale-105 transition-transform duration-1000 animate-fade-in"
              />
              {/* Soft overlay vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-80" />
            </div>

            {/* Overlapping Floating Artistry Tag */}
            <div className="absolute bottom-6 -left-6 bg-[#111111]/90 backdrop-blur-md border border-amber-500/30 px-5 py-3 rounded-lg shadow-xl hidden md:block">
              <span className="font-serif text-sm text-[#FDF7F0] block leading-tight">Sahil Roy</span>
              <span className="font-sans text-[10px] text-amber-500 uppercase tracking-widest">Master Artisan</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Banner Section */}
      <div id="stats-banner" className="border-t border-amber-500/10 bg-[#111111]/80 py-10 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y divide-amber-500/10 md:divide-y-0 md:divide-x divide-solid">
            {/* Stat Item 1 */}
            <div id="stat-item-clients" className="text-center pt-4 md:pt-0">
              <div className="flex justify-center items-center space-x-1.5 text-amber-500 mb-1">
                <Users className="w-5 h-5" />
                <span className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-[#FDF7F0]">
                  {counts.clients}+
                </span>
              </div>
              <p className="font-sans text-xs tracking-wider uppercase text-[#FDF7F0]/60">
                Happy Clients Served
              </p>
            </div>

            {/* Stat Item 2 */}
            <div id="stat-item-rating" className="text-center pt-4 md:pt-0">
              <div className="flex justify-center items-center space-x-1.5 text-amber-500 mb-1">
                <Star className="w-5 h-5 fill-current" />
                <span className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-[#FDF7F0]">
                  {counts.rating.toFixed(1)} / 5.0
                </span>
              </div>
              <p className="font-sans text-xs tracking-wider uppercase text-[#FDF7F0]/60">
                Google Customer Stars
              </p>
            </div>

            {/* Stat Item 3 */}
            <div id="stat-item-experts" className="text-center pt-4 md:pt-0">
              <div className="flex justify-center items-center space-x-1.5 text-amber-500 mb-1">
                <Scissors className="w-5 h-5" />
                <span className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-[#FDF7F0]">
                  {counts.experts}+
                </span>
              </div>
              <p className="font-sans text-xs tracking-wider uppercase text-[#FDF7F0]/60">
                Luxe Styling Experts
              </p>
            </div>

            {/* Stat Item 4 */}
            <div id="stat-item-delivered" className="text-center pt-4 md:pt-0">
              <div className="flex justify-center items-center space-x-1.5 text-amber-500 mb-1">
                <Award className="w-5 h-5" />
                <span className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-[#FDF7F0]">
                  {counts.services}+
                </span>
              </div>
              <p className="font-sans text-xs tracking-wider uppercase text-[#FDF7F0]/60">
                Treatments Completed
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
