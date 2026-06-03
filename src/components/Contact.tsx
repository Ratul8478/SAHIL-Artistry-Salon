/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Phone, MapPin, Mail, Clock, MessageSquare, ExternalLink, Send, ShieldAlert } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', service: 'General Enquiry', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', phone: '', service: 'General Enquiry', message: '' });
    }, 4000);
  };

  const businessHours = [
    { day: 'Monday', hours: '11:00 AM – 8:30 PM' },
    { day: 'Tuesday', hours: '11:00 AM – 8:30 PM' },
    { day: 'Wednesday', hours: '11:00 AM – 8:30 PM' },
    { day: 'Thursday', hours: '11:00 AM – 8:30 PM' },
    { day: 'Friday', hours: '11:00 AM – 8:30 PM' },
    { day: 'Saturday', hours: '11:00 AM – 8:30 PM' },
    { day: 'Sunday', hours: '10:30 AM – 8:30 PM' }
  ];

  return (
    <section id="contact-us-section" className="bg-[#FFF8F5] text-[#2D2D2D] py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 select-none">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-600 font-bold block mb-2">Location & Connect</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#111111]">
            Contact Sahil Artistry
          </h2>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-4" />
        </div>

        {/* Outer grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Panel: Location & Hours details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#FDF7F0] p-8 rounded-xl border border-amber-500/10 shadow-sm space-y-6">
              <span className="font-serif text-sm font-semibold text-amber-600 uppercase block tracking-wider">Kolkata flagship center</span>
              
              <div className="space-y-4">
                {/* Physical Location */}
                <div className="flex items-start space-x-3.5">
                  <MapPin className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-serif text-sm font-semibold text-gray-900 block leading-tight">Salon Address</span>
                    <p className="font-sans text-xs text-gray-600 mt-1 leading-relaxed">
                      35, E Station Rd, Dhakuria, Babu Bagan, Selimpur,<br />
                      Kolkata, West Bengal 700031
                    </p>
                  </div>
                </div>

                {/* Direct Dial */}
                <div className="flex items-start space-x-3.5">
                  <Phone className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-serif text-sm font-semibold text-gray-900 block leading-tight">Direct Call Desk</span>
                    <a href="tel:8777502669" className="font-sans text-xs text-amber-600 font-bold block mt-1 hover:underline">
                      +91 87775 02669
                    </a>
                  </div>
                </div>

                {/* Email Support */}
                <div className="flex items-start space-x-3.5">
                  <Mail className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-serif text-sm font-semibold text-gray-900 block leading-tight">Digital Support</span>
                    <a href="mailto:support@sahilartistry.com" className="font-sans text-xs text-gray-600 block mt-1 hover:underline">
                      support@sahilartistry.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Instant Social CTA Row */}
              <div className="pt-4 border-t border-gray-200/50 flex flex-wrap gap-3">
                <a
                  href="tel:8777502669"
                  id="btn-direct-dial"
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-[#111111] py-3 px-4 rounded text-center text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Click-to-Call</span>
                </a>
                <a
                  href="https://wa.me/918777502669"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="btn-whatsapp-chat"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded text-center text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 border border-[#ffffff10]"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Timetable schedule */}
            <div className="bg-[#FDF7F0] p-8 rounded-xl border border-amber-500/10 shadow-sm">
              <span className="font-serif text-sm font-semibold text-amber-600 uppercase block tracking-wider mb-4 flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>Saloon Work Hours</span>
              </span>

              <div className="divide-y divide-gray-200/50">
                {businessHours.map((bh) => (
                  <div key={bh.day} className="flex justify-between py-2.5 text-xs text-gray-700">
                    <span className="font-medium">{bh.day}</span>
                    <span className="font-mono font-semibold">{bh.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel: Map Frame & Custom Contact Forms */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Interactive Custom Form */}
            <div className="bg-white p-8 rounded-xl border border-amber-500/5 shadow-md">
              <h3 className="font-serif text-lg text-gray-900 font-bold mb-2">Concierge Inbox</h3>
              <p className="font-sans text-xs text-gray-500 mb-6 font-light">
                Have customized makeup questions or high-society request trends? Write to us.
              </p>

              {submitted ? (
                <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 p-4 rounded-lg flex items-center space-x-2">
                  <CheckIcon className="w-5 h-5 flex-shrink-0" />
                  <span className="text-xs font-semibold">Your inquiry message was delivered! Our concierge team will connect with you shortly.</span>
                </div>
              ) : (
                <form id="contact-concierge-form" onSubmit={handleSend} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] text-gray-500 uppercase tracking-wider">Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Priyanshu Das"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 focus:border-amber-500 outline-none p-2.5 rounded text-xs text-gray-800"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] text-gray-500 uppercase tracking-wider">Active Phone</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 87775 02669"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 focus:border-amber-500 outline-none p-2.5 rounded text-xs text-gray-800 font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] text-gray-500 uppercase tracking-wider">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. customer@gmail.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 focus:border-amber-500 outline-none p-2.5 rounded text-xs text-gray-800"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] text-gray-500 uppercase tracking-wider">Service of Interest</label>
                      <select
                        value={formState.service}
                        onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                        className="w-full bg-gray-50 border border-gray-200 focus:border-amber-500 outline-none p-2.5 rounded text-xs text-gray-700"
                      >
                        <option>General Enquiry</option>
                        <option>Bridal Master Makeup</option>
                        <option>Signature Balayage</option>
                        <option>Brazilian Smoothening</option>
                        <option>Luxe Skin/Dermo Therapies</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] text-gray-500 uppercase tracking-wider">Inquiry Notes</label>
                    <textarea
                      required
                      placeholder="Write your customized booking notes here..."
                      rows={3}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 focus:border-amber-500 outline-none p-2.5 rounded text-xs text-gray-800"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#111111] hover:bg-amber-600 hover:text-[#111111] text-amber-500 py-3.5 rounded text-xs uppercase font-bold tracking-widest transition-colors flex items-center justify-center space-x-2"
                  >
                    <span>Submit Concierge Request</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

            {/* Google map iframe (Calcutta Coordinates) */}
            <div className="bg-[#FDF7F0] rounded-xl overflow-hidden border border-amber-500/10 shadow-sm">
              <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-white">
                <span className="font-serif text-xs font-semibold uppercase text-gray-800">Dynamic Google Map</span>
                <a
                  href="https://maps.google.com/?q=Sahil+Artistry+Salon+Dhakuria+Kolkata"
                  target="_blank"
                  className="font-sans text-[10px] text-amber-600 font-bold flex items-center space-x-0.5 hover:underline"
                  rel="noreferrer"
                >
                  <span>Open in App</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="aspect-[21/9]">
                <iframe
                  title="Sahil Artistry Salon Calcutta Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3686.273617154217!2d88.371302!3d22.5032649!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0276a4b8689531%3A0xe9f798beec9db84a!2sDhakuria%2C%20Kolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1717399800000!5m2!1sen!2sin"
                  className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
