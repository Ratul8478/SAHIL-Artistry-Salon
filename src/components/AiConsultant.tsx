/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Send, Brain, Bot, HelpCircle, RefreshCw, UserCheck } from 'lucide-react';
import { ChatMessage } from '../types';

export default function AiConsultant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Welcome to SAHIL ARTISTRY SALON AI Concierge. I am your custom digital beauty, skin, and styling evaluator. Tell me, are we analyzing your hair structure, bridal makeover contours, or clinical micro-dermabrasion needs today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [input, setInput] = useState('');
  const [skinType, setSkinType] = useState('Combination');
  const [concern, setConcern] = useState('Frizzy hair & volume');
  const [service, setService] = useState('Hair Care / Spa');
  const [loading, setLoading] = useState(false);
  const threadEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll
  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      sender: 'user',
      text: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/consult', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          skinType: skinType,
          concerns: concern,
          serviceOfInterest: service
        })
      });

      const data = await response.json();
      
      const replyMsg: ChatMessage = {
        id: `m-reply-${Date.now()}`,
        sender: 'assistant',
        text: data.text || "Our creative salon minds are currently perfecting custom formulations. Please draft your exact request or call us directly at 8777502669.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, replyMsg]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        {
          id: `m-err-${Date.now()}`,
          sender: 'assistant',
          text: "I apologize, but my sensory systems are operating at peak capacity. Let me recommend our clinical 'Artistry Aesthetic Consultation' (₹1,000) at our Dhakuria studio for a physical master-diagnosis.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const samplePrompts = [
    "What facial do you recommend for sensitive dry skin to achieve a radiant wedding glow?",
    "Perfect hair treatment path for extremely dry, curly, chemically treated hair?",
    "Do you do custom Airbrush makeup packages for grooms and family?",
    "Could you detail Sahil Roy's availability options for October 2026 bridal bookings?"
  ];

  const applySample = (txt: string) => {
    setInput(txt);
  };

  return (
    <section id="ai-consultant-section" className="bg-[#111111] text-[#FDF7F0] py-20 relative overflow-hidden">
      {/* Decorative Gold Circles */}
      <div className="absolute top-1/2 left-0 w-80 h-96 bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-amber-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 w-full">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 select-none">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-500 font-bold block mb-2 flex items-center justify-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Innovation</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#FDF7F0]">
            Autonomous Beauty & Bridal Advisor
          </h2>
          <p className="font-sans text-xs text-[#FDF7F0]/60 max-w-md mx-auto leading-relaxed mt-2">
            Ask our dynamic AI Stylist trained under Sahil Roy’s signature diagnostics rules for instant formulas, price estimates, and custom recommendations.
          </p>
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mt-4" />
        </div>

        {/* Console layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
          
          {/* Diagnostic Sidebar (3 cols) */}
          <div className="lg:col-span-4 bg-[#1a1a1a]/80 border border-white/5 rounded-xl p-5 space-y-4">
            <div className="flex items-center space-x-2 text-amber-500 border-b border-white/5 pb-2.5">
              <Brain className="w-4 h-4" />
              <span className="font-serif text-xs font-semibold uppercase tracking-wider">Aesthetic Calibration</span>
            </div>

            <div className="space-y-4">
              {/* Skin type dropdown */}
              <div className="space-y-1">
                <label className="text-[10px] text-[#FDF7F0]/50 uppercase tracking-wider block">Skin Type / Profile</label>
                <select
                  value={skinType}
                  onChange={(e) => setSkinType(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-1.5 text-xs text-[#FDF7F0] outline-none focus:border-amber-500/50"
                >
                  <option className="bg-[#111]">Oily / Congested</option>
                  <option className="bg-[#111]">Dry / Dehydrated</option>
                  <option className="bg-[#111]">Combination</option>
                  <option className="bg-[#111]">Sensitive / Rosacea</option>
                </select>
              </div>

              {/* Concern text input */}
              <div className="space-y-1">
                <label className="text-[10px] text-[#FDF7F0]/50 uppercase tracking-wider block">Core Beauty Concern</label>
                <input
                  type="text"
                  value={concern}
                  onChange={(e) => setConcern(e.target.value)}
                  placeholder="e.g. hair fall, split ends"
                  className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-1.5 text-xs text-[#FDF7F0] outline-none focus:border-amber-500/50"
                />
              </div>

              {/* Service of interest */}
              <div className="space-y-1">
                <label className="text-[10px] text-[#FDF7F0]/50 uppercase tracking-wider block">Target Ceremony</label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-1.5 text-xs text-[#FDF7F0] outline-none focus:border-amber-500/50"
                >
                  <option className="bg-[#111]">Hair Care / Spa</option>
                  <option className="bg-[#111]">Couture Styling & Tint</option>
                  <option className="bg-[#111]">Royal Bridal Makeover</option>
                  <option className="bg-[#111]">Clinical HydraFacial</option>
                  <option className="bg-[#111]">Nail Elixirs / Pedicure</option>
                </select>
              </div>
            </div>

            {/* Quick Helper prompts list */}
            <div className="pt-4 border-t border-white/5 space-y-2.5">
              <span className="text-[10px] text-[#FDF7F0]/40 uppercase block tracking-wider font-semibold">Suggested Questions:</span>
              <div className="space-y-1.5">
                {samplePrompts.slice(0, 3).map((sm, id) => (
                  <button
                    key={id}
                    onClick={() => applySample(sm)}
                    className="w-full text-left bg-[#111]/40 hover:bg-amber-500/10 text-white/70 hover:text-amber-400 text-[10px] p-2 rounded border border-white/5 transition-colors block"
                  >
                    {sm}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Chat thread console screen (8 cols) */}
          <div className="lg:col-span-8 bg-[#1a1a1a]/40 border border-white/5 rounded-xl overflow-hidden flex flex-col justify-between h-[500px]">
            {/* Header info */}
            <div className="bg-[#111] px-5 py-3 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                <span className="font-serif text-xs font-semibold uppercase tracking-wider">Sahil Artistry Core AI Engine v3.5</span>
              </div>
              <button
                onClick={() => setMessages([
                  {
                    id: 'welcome',
                    sender: 'assistant',
                    text: "Sensor metrics rebooted. How can I tailor your Kolkata luxury styling journey today?",
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  }
                ])}
                className="text-white/40 hover:text-amber-500 p-1 rounded hover:bg-white/5 cursor-pointer transition-colors"
                title="Reset Chat"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Message Thread container */}
            <div className="p-4 flex-1 overflow-y-auto space-y-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-xl px-4 py-3 text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-amber-500 text-[#111111] font-medium rounded-br-none'
                      : 'bg-[#111]/80 border border-white/10 text-white/90 rounded-bl-none font-light'
                  }`}>
                    {/* Message Head icon */}
                    <div className="flex items-center space-x-1.5 mb-1 opacity-60 text-[9px] uppercase tracking-wide">
                      {m.sender === 'user' ? <UserCheck className="w-3 h-3" /> : <Bot className="w-3 h-3 text-amber-500" />}
                      <span>{m.sender === 'user' ? 'Client' : 'Sahil Esthete Advisor'}</span>
                      <span className="ml-auto font-mono text-[8px]">{m.timestamp}</span>
                    </div>
                    {m.text}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-[#111]/80 border border-white/5 rounded-xl rounded-bl-none px-4 py-3 text-xs text-white/50 space-y-1.5 italic">
                    <div className="flex items-center space-x-2">
                      <Bot className="w-3.5 h-3.5 text-amber-500 animate-spin" />
                      <span>Calibrating dermo-formulas and matching price listings...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={threadEndRef} />
            </div>

            {/* Message input footer form */}
            <form onSubmit={handleSend} className="bg-[#111] border-t border-white/5 p-3 flex space-x-2 items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask our AI Stylist (e.g., 'What facials do you support?')"
                className="flex-1 bg-white/5 border border-white/10 rounded px-3.5 py-2.5 text-xs text-[#FDF7F0] placeholder-white/30 outline-none focus:border-amber-500/50"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="bg-amber-500 hover:bg-amber-600 disabled:bg-white/5 text-[#111111] disabled:text-white/20 p-2.5 rounded transition-colors duration-300 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
