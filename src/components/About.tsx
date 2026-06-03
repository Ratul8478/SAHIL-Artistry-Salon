/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Heart, Sparkles, Award, Clock } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Award,
      title: 'Celebrity Artistry',
      description: 'Headed by Sahil Roy, acclaimed for bringing state-of-the-art HD Airbrush makeup and western color palettes straight to high-society Bengal.'
    },
    {
      icon: ShieldCheck,
      title: 'Sterile Luxury Protocol',
      description: 'Your health and luxury comfort is absolute. We employ surgical-grade UV sterilization on all implements after every single beauty treatment.'
    },
    {
      icon: Heart,
      title: 'Bespoke Formulation',
      description: 'We do not compromise. Fully stocked with premium, authentic global products like Olaplex, Moroccanoil, Kérastase, and MAC cosmetics.'
    },
    {
      icon: Clock,
      title: 'Sovereign Scheduling',
      description: 'Zero wait periods. When you secure a time with PRIYA, SAHIL, or ROHAN, that slot belongs strictly and fully to your aesthetic transformation.'
    }
  ];

  const milestones = [
    { year: '2016', title: 'The Genesis', desc: 'Sahil Roy launches a private bridal studio in south Kolkata, pioneering personalized high-definition skin contours.' },
    { year: '2019', title: 'Celebrity expansion', desc: 'Appoints Priya Sen and opens a state-of-the-art multi-chair styling studio in Selimpur to accommodate high-society request trends.' },
    { year: '2023', title: 'Vanguard Luxury', desc: 'Overhauls studio into is present-day 2400 sq. ft. glassmorphic architectural palace on E Station Road, integrating dromo-care and spa bars.' }
  ];

  return (
    <section id="about-us-section" className="bg-[#111111] text-[#FDF7F0] py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Grid */}
        <div className="text-center max-w-3xl mx-auto mb-16 select-none">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-500 font-bold block mb-2">Our Prestige</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-normal text-white mb-6">
            The Crown of Bengal Aesthetics
          </h2>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto" />
        </div>

        {/* Founder Story grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-2.5 border border-amber-500/25 rounded-2xl pointer-events-none translate-x-3 translate-y-3" />
            <div className="relative overflow-hidden rounded-2xl aspect-[11/14] border border-white/10 bg-[#1a1a1a]">
              <img
                src="https://images.unsplash.com/photo-1600486913747-55e5470d6f40?auto=format&fit=crop&q=80&w=600"
                alt="Sahil Roy at Work"
                id="about-founder-img"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover select-none filter brightness-95 saturate-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/95 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <span className="font-serif text-lg font-bold block">Sahil Roy</span>
                <span className="font-sans text-[10px] uppercase text-amber-500 font-bold tracking-widest">Founder & Creative Director</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-serif text-xl sm:text-2xl text-amber-400 italic tracking-wide leading-relaxed">
              "We believe beauty is not manufactured; it is uncovered with absolute devotion and artistic mastery."
            </h3>
            
            <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed font-light">
              Founded under the clear creative path of Bengal’s renowned makeup artist, **Sahil Roy**, Sahil Artistry Salon is modernizing Kolkata's high-fashion styling landscape. We reject assembly-line beauty. Instead, we pair professional structural cosmetology with classical fine-art concepts to curate unique transformations.
            </p>

            <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed font-light">
              By combining premium, clinically tested products with warm aesthetic sensibilities, we ensure that every client who steps out of our doors walks with unmatched confidence, sovereignty, and grace.
            </p>

            {/* Vision & Mission Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="bg-[#1a1a1a] p-6 rounded-xl border border-white/5 shadow-sm">
                <span className="font-serif text-xs font-bold text-amber-500 block mb-2 uppercase tracking-wider">Our Vision</span>
                <p className="font-sans text-xs text-white/60 leading-relaxed font-light">
                  To serve as India's benchmark of luxury visual artistry, merging fine aesthetic detail with outstanding hospitality services across all verticals.
                </p>
              </div>
              <div className="bg-[#1a1a1a] p-6 rounded-xl border border-white/5 shadow-sm">
                <span className="font-serif text-xs font-bold text-amber-500 block mb-2 uppercase tracking-wider">Our Mission</span>
                <p className="font-sans text-xs text-white/60 leading-relaxed font-light">
                  To elevate client confidence through tailored diagnostics, using elite formulas and customized attention, upholding the highest standards of sanitation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us Icons Grid */}
        <div className="mb-24">
          <div className="text-center mb-12 select-none">
            <span className="text-xs text-amber-500 font-bold uppercase tracking-widest">Excellence Standards</span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white mt-1">Why Sahil Artistry Stands Apart</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((item, index) => {
              const IconComp = item.icon;
              return (
                <div
                  key={index}
                  id={`about-highlight-${index}`}
                  className="bg-[#1a1a1a]/60 p-8 rounded-xl border border-white/5 hover:border-amber-500/20 shadow-md hover:shadow-amber-500/5 transition-all text-center group"
                >
                  <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-500 transition-colors">
                    <IconComp className="w-5 h-5 text-amber-500 group-hover:text-[#111111]" />
                  </div>
                  <h4 className="font-serif text-base font-semibold text-white mb-2">{item.title}</h4>
                  <p className="font-sans text-xs text-white/60 leading-relaxed font-light">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Milestone Timeline */}
        <div>
          <div className="text-center mb-12 select-none">
            <span className="text-xs text-amber-500 font-bold uppercase tracking-widest">Chronology of Grace</span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white mt-1">Our Journey</h3>
          </div>

          <div className="relative border-l border-amber-500/20 max-w-3xl mx-auto pl-8 space-y-12 py-4">
            {milestones.map((item, index) => (
              <div key={index} id={`about-milestone-${index}`} className="relative group">
                {/* Timeline node */}
                <div className="absolute -left-[41px] top-1.5 w-6 h-6 bg-[#111] border-2 border-amber-500 rounded-full flex items-center justify-center shadow">
                  <div className="w-2.5 h-2.5 bg-amber-500 rounded-full" />
                </div>
                
                <div>
                  <span className="font-mono text-xs font-bold text-amber-500 border border-amber-500/30 px-2.5 py-0.5 rounded-full bg-[#1a1a1a] inline-block mb-2">
                    {item.year}
                  </span>
                  <h4 className="font-serif text-base font-bold text-white mb-1">{item.title}</h4>
                  <p className="font-sans text-xs sm:text-sm text-white/60 leading-relaxed font-light">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
