/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Phone, MapPin, Mail, Instagram, Facebook, Award, ShieldAlert, Heart, X } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  activeTab: string;
}

export default function Footer({ setActiveTab, activeTab }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const [newsSubscribed, setNewsSubscribed] = useState(false);
  const [modalText, setModalText] = useState<{ title: string; content: string } | null>(null);

  const luxuryCategories = [
    { name: 'Bridal Makeups', target: 'services' },
    { name: 'Hair Balayages', target: 'services' },
    { name: 'Brazilian Smoothenings', target: 'services' },
    { name: 'Clinical HydraFacials', target: 'services' },
    { name: 'Signature Nail Artistry', target: 'services' }
  ];

  return (
    <footer id="salon-master-footer" className="bg-[#0a0a0a] text-[#FDF7F0]/80 pt-16 pb-8 border-t border-white/5 relative z-10 select-none">
      {/* Interactive golden highlight line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12">
          
          {/* Col 1: Brand details (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => setActiveTab('home')}>
              <Logo className="w-10 h-10 group-hover:scale-105 transition-transform duration-500" isDarkBackground={true} />
              <span className="font-serif text-lg tracking-widest uppercase text-white hover:text-amber-400 transition-colors">
                Sahil Artistry
              </span>
            </div>
            <p className="font-sans text-xs text-white/50 max-w-sm leading-relaxed font-light">
              We blend avant-garde technical precision with high-society artistic aesthetics to curate Kolkata's most magnificent hair, skin, and bridal masterworks since 2024.
            </p>

            <div className="flex items-center space-x-4 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-white/40 hover:text-amber-400 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-white/40 hover:text-amber-400 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <div className="h-4 w-[1px] bg-white/10" />
              <div className="flex items-center space-x-1.5 text-[10px] text-amber-500 font-mono font-bold tracking-wider uppercase">
                <Award className="w-3.5 h-3.5" />
                <span>5.0 GLOW RATING</span>
              </div>
            </div>
          </div>

          {/* Col 2: Services Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-amber-500">Formulations</h4>
            <ul className="space-y-2 font-sans text-xs text-white/60">
              {luxuryCategories.map((cat, id) => (
                <li key={id}>
                  <button
                    onClick={() => setActiveTab(cat.target)}
                    className="hover:text-amber-400 hover:underline text-left cursor-pointer transition-colors"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Portal Links (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-amber-500">Concierge links</h4>
            <div className="grid grid-cols-2 gap-2 font-sans text-xs text-white/60">
              <button onClick={() => setActiveTab('home')} className="hover:text-amber-400 text-left cursor-pointer font-light transition-all">Home</button>
              <button onClick={() => setActiveTab('about')} className="hover:text-amber-400 text-left cursor-pointer font-light transition-all">About Us</button>
              <button onClick={() => setActiveTab('services')} className="hover:text-amber-400 text-left cursor-pointer font-light transition-all">Services Menu</button>
              <button onClick={() => setActiveTab('gallery')} className="hover:text-amber-400 text-left cursor-pointer font-light transition-all">Luxury Gallery</button>
              <button onClick={() => setActiveTab('booking')} className="hover:text-amber-400 text-left cursor-pointer font-extrabold text-amber-400 transition-all font-sans">Book Online</button>
              <button onClick={() => setActiveTab('ai-consultant')} className="hover:text-amber-400 text-left cursor-pointer font-light transition-all">AI Consultant</button>
              <button onClick={() => setActiveTab('dashboard')} className="hover:text-amber-400 text-left cursor-pointer font-light block col-span-2 hover:underline transition-all">Admin Workspace Portal</button>
            </div>
          </div>

          {/* Col 4: Rapid physical loc contacts (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-amber-500">Kolkata flagship</h4>
            <div className="space-y-2 text-xs text-white/60">
              <p className="flex items-start space-x-2 font-sans font-light leading-relaxed">
                <MapPin className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
                <span>35, E Station Rd, Dhakuria, Babu Bagan, Selimpur, Kolkata - 700031</span>
              </p>
              <p className="flex items-center space-x-2 font-mono">
                <Phone className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                <a href="tel:8777502669" className="hover:text-amber-400 hover:underline text-[11px] font-bold">+91 87775 02669</a>
              </p>
              <p className="flex items-center space-x-2 font-sans">
                <Mail className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                <a href="mailto:support@sahilartistry.com" className="hover:text-amber-400 hover:underline">support@sahilartistry.com</a>
              </p>
            </div>
          </div>

        </div>

        {/* Dynamic News Letter subscription sub-bar */}
        <div className="border-t border-white/5 py-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <span className="font-serif text-sm text-white block">Subscribe to The Artistry Gazette</span>
            <span className="font-sans text-[11px] text-white/45 block mt-0.5 leading-relaxed font-light">
              Receive alerts for festive wedding slots, discount calendars, and VIP styling trends on E Station Road.
            </span>
          </div>

          {newsSubscribed ? (
            <div className="bg-amber-500/10 border border-amber-500/35 text-amber-400 px-4 py-3 rounded-lg font-sans text-xs max-w-sm w-full text-center">
              🎉 Congratulations! You have subscribed to the SAHIL ARTISTRY GAZETTE.
            </div>
          ) : (
            <form
              id="newsletter-footer-form"
              onSubmit={(e) => {
                e.preventDefault();
                setNewsSubscribed(true);
                (e.target as HTMLFormElement).reset();
              }}
              className="flex space-x-2 max-w-sm w-full"
            >
              <input
                type="email"
                required
                placeholder="Your email address"
                className="flex-1 bg-white/5 border border-white/10 px-3.5 py-2 rounded text-xs text-[#FDF7F0] focus:border-amber-500 outline-none"
              />
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-600 text-[#111111] font-sans font-bold text-[10px] uppercase tracking-wider py-2 px-4 rounded transition-transform cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>

        {/* Legal & Credits footer bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between text-[10px] text-white/40 font-sans font-light">
          <p>© {currentYear} Sahil Artistry Salon. All rights copy protected. Built with elite luxury dark standards.</p>
          <div className="flex space-x-4 mt-2 md:mt-0 font-medium text-white/50">
            <button onClick={() => setModalText({
              title: "Privacy Policy",
              content: "Sahil Artistry Salon complies with all clinical protocols. Your scheduling coordinates, loyalty profile metrics, and payment transaction details remain fully encrypted and secure within our local robust database system. We do not sell, rent, or share personal client diagnostic details with third party syndicates."
            })} className="hover:text-amber-400 hover:underline cursor-pointer">Privacy Policy</button>
            <span>•</span>
            <button onClick={() => setModalText({
              title: "Terms & Conditions",
              content: "By reserving slots, you agree to fulfill the required deposit value parameters. Valid cancellations or slot time adjustments must occur at least 24 hours prior to your scheduled countdown timer. Unattended or late cancellations are subject to retention of deposit values."
            })} className="hover:text-amber-400 hover:underline cursor-pointer">Terms & Conditions</button>
          </div>
        </div>

        {/* Dynamic Lightbox Dialog for Policy Docs */}
        {modalText && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setModalText(null)}>
            <div className="bg-[#121212] border border-[#D4AF37]/20 rounded-xl p-6 max-w-md w-full relative space-y-4" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setModalText(null)} className="absolute top-4 right-4 text-white/40 hover:text-white p-1 rounded-full bg-white/5 hover:bg-white/10 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
              <h4 className="font-serif text-base font-bold text-amber-500 border-b border-white/5 pb-2">{modalText.title}</h4>
              <p className="font-sans text-xs text-white/70 leading-relaxed font-light">{modalText.content}</p>
              <div className="flex justify-end pt-2">
                <button onClick={() => setModalText(null)} className="bg-amber-500 hover:bg-amber-600 text-black font-sans font-bold text-[10px] uppercase tracking-wider py-2 px-4 rounded cursor-pointer">
                  Acknowledge
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </footer>
  );
}
