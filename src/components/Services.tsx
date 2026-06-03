/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, IndianRupee, Sparkles, Filter } from 'lucide-react';
import { SALON_SERVICES, SERVICE_CATEGORIES } from '../data/services';
import { Service } from '../types';

interface ServicesProps {
  onServiceSelect: (service: Service) => void;
}

export default function Services({ onServiceSelect }: ServicesProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredServices = selectedCategory === 'All'
    ? SALON_SERVICES
    : SALON_SERVICES.filter(s => s.category === selectedCategory);

  return (
    <section id="services-grid-section" className="bg-[#111111] text-[#FDF7F0] py-20 relative">
      {/* Decorative Blur */}
      <div className="absolute top-1/3 right-1/10 w-96 h-96 bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/10 w-80 h-80 bg-amber-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 select-none">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-500 font-bold block mb-2">Our Artistry Menu</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-normal text-[#FDF7F0] mb-6">
            Bespoke Services & Scalp Treatments
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#FDF7F0]/60 max-w-lg mx-auto font-light leading-relaxed">
            Every ritual is adjusted strictly for your dermo-type and personal style preferences, paired with world-class products.
          </p>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-6" />
        </div>

        {/* Filter Navigation layout */}
        <div className="mb-12">
          <div className="flex items-center justify-center space-x-2 text-amber-500/80 mb-6 font-semibold select-none text-xs tracking-wider uppercase">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter Categories:</span>
          </div>

          <div
            id="categories-scroller"
            className="flex flex-wrap items-center justify-center gap-2 overflow-x-auto pb-4 px-2 scrollbar-none max-w-5xl mx-auto"
          >
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                id={`cat-filter-btn-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setSelectedCategory(cat)}
                className={`font-sans text-xs font-medium px-4 py-2 rounded-full border transition-all duration-300 uppercase tracking-wider cursor-pointer whitespace-nowrap block ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-[#111111] border-amber-500 font-semibold shadow-lg shadow-amber-500/10'
                    : 'bg-transparent text-[#FDF7F0]/70 border-[#FDF7F0]/10 hover:border-amber-500/30 hover:text-amber-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Cards Listing */}
        <motion.div
          id="services-cards-grid"
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div
                layout
                key={service.id}
                id={`service-card-${service.id}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-[#111111]-light/40 border border-white/5 hover:border-amber-500/30 rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-amber-500/5 transition-all duration-300 flex flex-col group"
              >
                {/* Fixed Image Wrapper */}
                <div className="aspect-[16/10] overflow-hidden relative border-b border-white/5">
                  <img
                    src={service.imageUrl}
                    alt={service.name}
                    id={`service-card-img-${service.id}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  {/* Category overlay */}
                  <span className="absolute top-4 left-4 bg-[#111111]/85 backdrop-blur-sm text-amber-500 font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded border border-amber-500/20">
                    {service.category}
                  </span>
                </div>

                {/* Content block */}
                <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-lg font-semibold text-[#FDF7F0] group-hover:text-amber-400 transition-colors">
                      {service.name}
                    </h3>
                    <p className="font-sans text-xs text-[#FDF7F0]/60 leading-relaxed font-light line-clamp-3">
                      {service.description}
                    </p>
                  </div>

                  {/* Pricing and duration info */}
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] tracking-wider text-[#FDF7F0]/40 uppercase block">Premium Session</span>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5 text-amber-500/80" />
                        <span className="font-mono text-xs text-[#FDF7F0]/80">{service.duration} Mins</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] tracking-wider text-[#FDF7F0]/40 uppercase block">Investment</span>
                      <div className="flex items-center justify-end text-amber-500 font-serif font-bold text-lg">
                        <IndianRupee className="w-4 h-4 text-amber-500" />
                        <span>{service.price.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </div>

                  {/* Booking shortcut */}
                  <button
                    id={`btn-book-service-${service.id}`}
                    onClick={() => onServiceSelect(service)}
                    className="w-full bg-[#111111] hover:bg-amber-500 hover:text-[#111111] text-amber-400 font-sans text-[11px] font-bold py-3 px-4 rounded border border-amber-500/30 hover:border-transparent transition-all uppercase tracking-wider flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <span>Reserve Treatment</span>
                    <Sparkles className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic empty helper */}
        {filteredServices.length === 0 && (
          <div className="text-center py-20">
            <p className="font-sans text-[#FDF7F0]/40 text-sm">No specialized services currently logged for category "{selectedCategory}"</p>
          </div>
        )}

      </div>
    </section>
  );
}
