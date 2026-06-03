/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Maximize2, X, MoveHorizontal, Star } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  category: 'Interior' | 'Hair' | 'Bridal' | 'Transformations';
  imageUrl: string;
}

export default function Gallery() {
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'Interior' | 'Hair' | 'Bridal' | 'Transformations'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Before & After comparison slider state
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 to 100)
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 'g-1',
      title: 'Flawless Regal Bengali Bridal HD Base',
      category: 'Bridal',
      imageUrl: 'https://images.unsplash.com/photo-1595891298406-5ab1850378ba?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'g-2',
      title: 'French Caramel Hand-Painted Balayage',
      category: 'Hair',
      imageUrl: 'https://images.unsplash.com/photo-1605497746444-ac9dbd50a950?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'g-3',
      title: 'Sahil Artistry Salon Selimpur lounge',
      category: 'Interior',
      imageUrl: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'g-4',
      title: 'Satin-Luminous Hair Keratin Straightening',
      category: 'Transformations',
      imageUrl: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'g-5',
      title: 'Classic Moroccanoil Wash Basin Station',
      category: 'Interior',
      imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'g-6',
      title: 'Royal Mughal Shehnai Bridal Contours',
      category: 'Bridal',
      imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600'
    }
  ];

  const filteredItems = selectedFilter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedFilter);

  // Before / After handlers
  const handleSliderMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1 || isDragging.current) {
      handleSliderMove(e.clientX);
    }
  };

  return (
    <section id="gallery-portfolio-section" className="bg-[#111111] text-[#FDF7F0] py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 select-none">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-500 font-bold block mb-2">Our Masterpieces</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white mb-6">
            Luxury Visual Gallery
          </h2>
          <p className="font-sans text-xs sm:text-sm text-white/60 max-w-md mx-auto leading-relaxed">
            Witness the pristine precision of dynamic hair coloring and bespoke editorial makeover ceremonies.
          </p>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-6" />
        </div>

        {/* 1. BEFORE & AFTER SLIDER (VANGUARD PREMIUM FEATURE) */}
        <div className="max-w-4xl mx-auto mb-20 bg-[#1a1a1a] p-6 sm:p-8 rounded-2xl border border-[#D4AF37]/15 shadow-xl">
          <div className="text-center mb-6">
            <span className="text-xs uppercase tracking-wider text-amber-500 font-bold flex items-center justify-center space-x-1 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Slider</span>
            </span>
            <h3 className="font-serif text-xl sm:text-2xl text-white font-semibold">Bridal Contour Transformation</h3>
            <p className="font-sans text-xs text-white/60 mt-1">Drag the gold cursor left and right to see the makeovers</p>
          </div>

          <div
            id="before-after-container"
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onMouseDown={() => { isDragging.current = true; }}
            onMouseUp={() => { isDragging.current = false; }}
            onMouseLeave={() => { isDragging.current = false; }}
            className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-xl overflow-hidden select-none cursor-ew-resize border border-amber-500/15 shadow-inner"
          >
            {/* After Image (Full background) */}
            <img
              src="https://images.unsplash.com/photo-1595891298406-5ab1850378ba?auto=format&fit=crop&q=80&w=900"
              alt="After makeover Sahil Artistry"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <div className="absolute bottom-4 right-4 bg-amber-500 text-[#111111] text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded shadow border border-amber-400">
              After Makeover
            </div>

            {/* Before Image (Revealed over the top using clip-path) */}
            <div
              className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden"
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            >
              <img
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=900"
                alt="Before makeover Sahil Artistry"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-125"
                style={{ width: containerRef.current?.getBoundingClientRect().width }}
              />
              <div className="absolute bottom-4 left-4 bg-[#111111]/85 text-[#FDF7F0] text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded shadow border border-white/10">
                Before Treatment
              </div>
            </div>

            {/* Slidable Divider Axis Line */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-amber-500 z-20 shadow-lg cursor-ew-resize flex items-center justify-center"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-8 h-8 rounded-full bg-amber-500 text-[#111111] flex items-center justify-center shadow-md shadow-amber-900/50 border border-amber-300">
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* 2. GALLERY INTERACTIVE PORTFOLIO GRID */}
        <div>
          {/* Filters List */}
          <div className="flex flex-wrap justify-center gap-2 mb-8 select-none">
            {(['All', 'Interior', 'Hair', 'Bridal', 'Transformations'] as const).map((filter) => (
              <button
                key={filter}
                id={`gallery-filter-${filter.toLowerCase()}`}
                onClick={() => setSelectedFilter(filter)}
                className={`font-sans text-xs font-semibold px-5 py-2.5 rounded-full border transition-all uppercase tracking-wide cursor-pointer ${
                  selectedFilter === filter
                    ? 'bg-amber-500 text-black border-amber-400 font-bold'
                    : 'bg-white/5 text-white/70 border-white/10 hover:border-amber-500/30 hover:text-amber-400'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Masonry-Style Grid of Custom Items */}
          <motion.div
            id="gallery-items-grid"
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <motion.div
                  layout
                  key={item.id}
                  id={`gallery-item-card-${item.id}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  className="bg-[#1a1a1a]/85 border border-white/5 rounded-xl overflow-hidden group shadow-md hover:shadow-xl hover:border-amber-500/25 transition-all relative cursor-pointer"
                  onClick={() => setLightboxIndex(index)}
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      id={`gallery-item-img-${item.id}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {/* Hover Gloss overlay */}
                    <div className="absolute inset-0 bg-[#111111]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-amber-500 text-[#111111] flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                        <Maximize2 className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border-t border-white/5 flex items-center justify-between bg-[#141414]">
                    <div>
                      <h4 className="font-serif text-sm font-semibold text-[#FDF7F0] group-hover:text-amber-400 transition-colors">{item.title}</h4>
                      <span className="font-sans text-[10px] text-amber-500 font-semibold uppercase tracking-widest">{item.category}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* 3. LIGHTBOX SYSTEM */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              id="gallery-lightbox-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
              onClick={() => setLightboxIndex(null)}
            >
              <button
                id="lightbox-close-btn"
                className="absolute top-6 right-6 text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full outline-none border border-white/20 cursor-pointer"
                onClick={() => setLightboxIndex(null)}
              >
                <X className="w-6 h-6" />
              </button>

              <div
                className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center"
                onClick={(e) => e.stopPropagation()} // retain popup state on clicked image
              >
                <img
                  src={filteredItems[lightboxIndex].imageUrl}
                  alt={filteredItems[lightboxIndex].title}
                  id="lightbox-main-img"
                  referrerPolicy="no-referrer"
                  className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain shadow-2xl border border-white/5"
                />
                
                <div className="text-center mt-4 text-[#FDF7F0] space-y-1 select-none">
                  <h4 className="font-serif text-base sm:text-lg font-bold">{filteredItems[lightboxIndex].title}</h4>
                  <p className="font-sans text-xs text-amber-400 uppercase tracking-widest">{filteredItems[lightboxIndex].category} Showcase</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
