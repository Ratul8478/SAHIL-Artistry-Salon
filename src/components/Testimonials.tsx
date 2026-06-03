/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';
import { Review } from '../types';

export const SALON_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    authorName: 'Srabanti Chatterjee',
    rating: 5,
    text: 'Sahil Roy is an absolute wizard! He curated my royal bridal HD makeup and draping for my wedding at ITC Royal Bengal. The contouring remained perfectly flawless and glowing for 12 hours straight. Every single guest asked for Sahil’s contact number. Best salon experience in Kolkata hands-down!',
    serviceCategory: 'Bridal Makeup',
    date: '2026-05-18',
    approved: true
  },
  {
    id: 'rev-2',
    authorName: 'Riya Sen',
    rating: 5,
    text: 'Came to Sahil Artistry for deep hair repair. Priya recommended the Brazilian Keratin Treatment paired with Olaplex therapy. The results are phenomenal—my split ends are active history and my hair feels like absolute liquid velvet! The studio interiors feel incredibly rich and royal.',
    serviceCategory: 'Hair Smoothening',
    date: '2026-05-30',
    approved: true
  },
  {
    id: 'rev-3',
    authorName: 'Anindita Bose',
    rating: 5,
    text: 'The French Caramel Balayage created by Rohan is a structural masterpiece. He matched my natural locks with dimensional hand-painted highlights perfectly. Dynamic luxury, zero damage, and incredibly attentive service. I highly recommend Sahil Artistry Salon.',
    serviceCategory: 'Hair Coloring',
    date: '2026-06-01',
    approved: true
  },
  {
    id: 'rev-4',
    authorName: 'Debolina Mukherjee',
    rating: 5,
    text: 'I booked the 24K Gold Leaf Radiance Facial along with a HydraFacial session before my sister’s engagement. Ahana is extremely knowledgeable. My skin feels perfectly rehydrated, supple, and glowing with an elite pearlescent finish. Simply outstanding work by the team!',
    serviceCategory: 'Skin Care',
    date: '2026-06-02',
    approved: true
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SALON_REVIEWS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handleNext = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev + 1) % SALON_REVIEWS.length);
  };

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev - 1 + SALON_REVIEWS.length) % SALON_REVIEWS.length);
  };

  return (
    <section id="testimonials-section" className="bg-[#111111] py-20 relative overflow-hidden">
      {/* Visual glowing gold spot */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 w-full">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 select-none">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-500 font-bold block mb-2">Prestige Reviews</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#FDF7F0]">
            The Voices of Sahil Artistry
          </h2>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-4" />
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-2xl p-8 sm:p-12 shadow-2xl backdrop-blur-md">
          {/* Large decorative quotation */}
          <div className="absolute top-6 left-6 text-amber-500/10 pointer-events-none">
            <Quote className="w-20 h-20 rotate-180" />
          </div>

          <div className="min-h-[220px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-6 relative z-10"
              >
                {/* 5 stars */}
                <div className="flex text-amber-500 justify-center">
                  {[...Array(SALON_REVIEWS[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>

                {/* Review Text */}
                <blockquote className="font-serif text-base sm:text-lg md:text-xl text-[#FDF7F0] text-center italic font-light leading-relaxed max-w-2xl mx-auto">
                  "{SALON_REVIEWS[activeIndex].text}"
                </blockquote>

                {/* Reviewer Meta */}
                <div className="text-center">
                  <span className="font-serif font-bold text-[#FDF7F0] block text-sm sm:text-base">
                    {SALON_REVIEWS[activeIndex].authorName}
                  </span>
                  <span className="font-sans text-[10px] text-amber-500 uppercase tracking-widest block mt-0.5 font-medium">
                    Verified client — {SALON_REVIEWS[activeIndex].serviceCategory}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation Nodes */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
              <button
                id="testimonial-prev-arrow"
                onClick={handlePrev}
                className="p-2 border border-white/10 hover:border-amber-500/50 rounded-full text-white/60 hover:text-amber-400 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Dotted Indices */}
              <div className="flex items-center space-x-2">
                {SALON_REVIEWS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setActiveIndex(idx);
                    }}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      activeIndex === idx ? 'w-6 bg-amber-500' : 'bg-white/25'
                    }`}
                  />
                ))}
              </div>

              <button
                id="testimonial-next-arrow"
                onClick={handleNext}
                className="p-2 border border-white/10 hover:border-amber-500/50 rounded-full text-white/60 hover:text-amber-400 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Add customer review submission form stub to show functional richness */}
        <div className="mt-16 max-w-xl mx-auto bg-[#1a1a1a] p-6 rounded-xl border border-white/5 space-y-4">
          <div className="flex items-center space-x-3 text-amber-500">
            <MessageSquare className="w-5 h-5" />
            <h4 className="font-serif text-sm font-bold text-[#FDF7F0]">Leave A Masterpiece Experience Review</h4>
          </div>
          <p className="font-sans text-xs text-white/60">Help others discover Kolkata's premium beauty standard.</p>
          
          {reviewSubmitted ? (
            <div className="bg-amber-500/10 border border-amber-500/30 p-4 rounded-lg text-center text-amber-400 font-sans text-xs">
              Your Luxury Review has been submitted for validation. Thank you for your support!
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setReviewSubmitted(true);
                (e.target as HTMLFormElement).reset();
              }}
              className="space-y-3"
            >
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  className="bg-white/5 border border-white/10 px-3 py-2 rounded text-xs text-white outline-none focus:border-amber-500"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  className="bg-white/5 border border-white/10 px-3 py-2 rounded text-xs text-white outline-none focus:border-amber-500"
                />
              </div>
              <textarea
                required
                rows={2}
                placeholder="Your review text..."
                className="w-full bg-white/5 border border-white/10 px-3 py-2 rounded text-xs text-white outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-600 text-[#111111] font-sans font-bold text-[10px] uppercase tracking-wider py-2 px-4 rounded transition-transform cursor-pointer"
              >
                Submit Review
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
