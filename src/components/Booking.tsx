/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  User,
  Clock,
  CheckCircle,
  IndianRupee,
  FileText,
  CreditCard,
  QrCode,
  Smartphone,
  Phone,
  Mail,
  Award,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { SALON_SERVICES, SALON_STAFF } from '../data/services';
import { Service, Staff, Appointment } from '../types';

interface BookingProps {
  preselectedService?: Service | null;
  onBookingComplete?: (appointment: Appointment) => void;
}

export default function Booking({ preselectedService, onBookingComplete }: BookingProps) {
  const [step, setStep] = useState(1);

  // States
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [customerInfo, setCustomerInfo] = useState({ name: '', email: '', phone: '', notes: '' });

  // Payment simulated state
  const [paymentOption, setPaymentOption] = useState<'deposit' | 'full'>('deposit');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card'>('upi');
  const [bookingConfirmed, setBookingConfirmed] = useState<Appointment | null>(null);

  // Auto-apply preselected service if passed via Services navigation click
  useEffect(() => {
    if (preselectedService) {
      setSelectedService(preselectedService);
      setSelectedCategory(preselectedService.category);
      setStep(2); // Jump directly to Staff Selection
    }
  }, [preselectedService]);

  // Unique categories for filtering in the first step
  const categories = ['All', ...Array.from(new Set(SALON_SERVICES.map(s => s.category)))];

  const filteredServices = selectedCategory === 'All'
    ? SALON_SERVICES
    : SALON_SERVICES.filter(s => s.category === selectedCategory);

  const handleNextStep = () => {
    if (step === 1 && !selectedService) return;
    if (step === 2 && !selectedStaff) return;
    if (step === 3 && (!selectedDate || !selectedTime)) return;
    if (step === 4 && (!customerInfo.name || !customerInfo.email || !customerInfo.phone)) return;
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const handleSelectService = (service: Service) => {
    setSelectedService(service);
    handleNextStep();
  };

  const handleSelectStaff = (staff: Staff) => {
    setSelectedStaff(staff);
    handleNextStep();
  };

  const executeSimulatedBooking = () => {
    if (!selectedService || !selectedStaff || !selectedDate || !selectedTime) return;

    const depositAmount = Math.round(selectedService.price * 0.2); // 20% deposit
    const dueAmount = paymentOption === 'full' ? selectedService.price : depositAmount;

    const newAppointment: Appointment = {
      id: `APT-${Math.floor(100000 + Math.random() * 90000).toString()}`,
      customerName: customerInfo.name,
      customerEmail: customerInfo.email,
      customerPhone: customerInfo.phone,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      price: selectedService.price,
      staffId: selectedStaff.id,
      staffName: selectedStaff.name,
      date: selectedDate,
      timeSlot: selectedTime,
      status: 'pending',
      paymentStatus: paymentOption === 'full' ? 'paid' : 'deposit',
      paymentMethod: paymentMethod === 'upi' ? 'UPI / GPay / PhonePe' : 'Credit Card',
      paymentAmount: dueAmount,
      notes: customerInfo.notes,
      createdAt: new Date().toISOString()
    };

    // Save appointment into local database (localStorage sync)
    const existingAppointments = JSON.parse(localStorage.getItem('sahil_appointments') || '[]');
    existingAppointments.push(newAppointment);
    localStorage.setItem('sahil_appointments', JSON.stringify(existingAppointments));

    // Update or Create customer loyalty metrics in LocalStorage
    const existingLoyalty = JSON.parse(localStorage.getItem('sahil_loyalty') || '[]');
    const existingIndex = existingLoyalty.findIndex((l: any) => l.phone === customerInfo.phone);

    const bonusPoints = Math.floor(dueAmount / 10); // 1 point per 10 rupees spent

    if (existingIndex > -1) {
      existingLoyalty[existingIndex].points += bonusPoints;
      existingLoyalty[existingIndex].visitCount += 1;
      // Upgrade tiers
      const visits = existingLoyalty[existingIndex].visitCount;
      if (visits >= 10) existingLoyalty[existingIndex].tier = 'Platinum';
      else if (visits >= 5) existingLoyalty[existingIndex].tier = 'Gold';
      else if (visits >= 2) existingLoyalty[existingIndex].tier = 'Silver';
    } else {
      existingLoyalty.push({
        phone: customerInfo.phone,
        name: customerInfo.name,
        points: bonusPoints,
        tier: 'Bronze',
        visitCount: 1
      });
    }
    localStorage.setItem('sahil_loyalty', JSON.stringify(existingLoyalty));

    // Complete confirmation
    setBookingConfirmed(newAppointment);
    if (onBookingComplete) {
      onBookingComplete(newAppointment);
    }
    setStep(6);
  };

  // Generate date options starting from today
  const getDateOptions = () => {
    const dates = [];
    const date = new Date();
    for (let i = 0; i < 7; i++) {
      const nextDate = new Date(date);
      nextDate.setDate(date.getDate() + i);
      const isSunday = nextDate.getDay() === 0;

      dates.push({
        value: nextDate.toISOString().split('T')[0],
        label: nextDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
        isSunday
      });
    }
    return dates;
  };

  return (
    <section id="appointment-booking-view" className="bg-[#111111] text-[#FDF7F0] py-20 relative">
      {/* Background blurs */}
      <div className="absolute top-1/10 left-5 w-80 h-80 bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/10 right-5 w-80 h-80 bg-amber-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Title */}
        <div className="text-center mb-10 select-none">
          <span className="text-xs uppercase tracking-[0.25em] text-amber-500 font-bold block mb-1">Reservation Desk</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#FDF7F0]">Prestige Appointment Portal</h2>
          <div className="w-12 h-0.5 bg-amber-500 mx-auto mt-4" />
        </div>

        {/* Dynamic Booking Module Breadcrumb Steps */}
        {step <= 5 && (
          <div id="booking-steps-indicator" className="flex items-center justify-between mb-8 text-xs font-mono font-semibold max-w-xl mx-auto border-b border-white/5 pb-4">
            {[1, 2, 3, 4, 5].map((num) => (
              <div key={num} className="flex items-center space-x-1.5">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center border font-sans font-bold text-[10px] ${
                  step === num
                    ? 'bg-amber-500 text-[#111111] border-amber-500'
                    : step > num
                      ? 'bg-amber-500/20 text-amber-500 border-amber-500/50'
                      : 'border-white/10 text-white/40'
                }`}>
                  {num}
                </span>
                <span className={`hidden sm:inline-block text-[10px] uppercase tracking-wide ${step === num ? 'text-amber-400' : 'text-white/40'}`}>
                  {num === 1 ? 'Service' : num === 2 ? 'Artisan' : num === 3 ? 'Schedule' : num === 4 ? 'Billing' : 'Securing'}
                </span>
                {num < 5 && <ChevronRight className="w-3.5 h-3.5 text-white/10 hidden sm:block" />}
              </div>
            ))}
          </div>
        )}

        {/* CORE WIZARD CARD PANEL */}
        <div className="bg-[#111111]-light/40 border border-white/5 rounded-2xl overflow-hidden p-6 sm:p-8 shadow-2xl relative min-h-[400px]">
          <AnimatePresence mode="wait">
            
            {/* STEP 1: SERVICE LIST */}
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="font-serif text-xl text-[#FDF7F0] font-semibold flex items-center space-x-2">
                    <span>1. Select Treatment Specimen</span>
                  </h3>
                  <p className="font-sans text-xs text-[#FDF7F0]/60 mt-1">Select the luxury treatment you would like to reserve.</p>
                </div>

                {/* Categories */}
                <div className="flex flex-wrap gap-1.5 pb-2">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`font-sans text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-full border border-white/10 ${
                        selectedCategory === cat ? 'bg-amber-500 text-[#111111]' : 'bg-transparent text-[#FDF7F0]/70'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Service Items Selection list */}
                <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                  {filteredServices.map(service => (
                    <div
                      key={service.id}
                      id={`select-service-item-${service.id}`}
                      onClick={() => handleSelectService(service)}
                      className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl border transition-all cursor-pointer ${
                        selectedService?.id === service.id
                          ? 'bg-amber-500/10 border-amber-500'
                          : 'bg-white/5 border-white/5 hover:border-amber-500/20'
                      }`}
                    >
                      <div className="space-y-1">
                        <span className="text-[9px] font-mono tracking-wider uppercase text-amber-500 border border-amber-500/10 px-1.5 py-0.5 rounded bg-amber-500/5">{service.category}</span>
                        <h4 className="font-serif text-sm font-semibold text-white mt-1">{service.name}</h4>
                        <p className="font-sans text-xs text-white/50">{service.duration} Mins Time Session</p>
                      </div>

                      <div className="flex items-center space-x-4 mt-3 sm:mt-0 w-full sm:w-auto justify-between sm:justify-end">
                        <span className="font-serif font-bold text-amber-400 text-sm flex items-center">
                          <IndianRupee className="w-3.5 h-3.5" />
                          <span>{service.price}</span>
                        </span>
                        <span className="text-[10px] font-bold uppercase text-[#111111] bg-amber-500 px-3 py-1.5 rounded-full">
                          Select
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 2: STAFF SELECTION */}
            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-serif text-xl text-[#FDF7F0] font-semibold">2. Choose Your Expert Stylist</h3>
                    <p className="font-sans text-xs text-[#FDF7F0]/60 mt-1">Select our specialized Kolkata aesthetician.</p>
                  </div>
                  <button onClick={handlePrevStep} className="font-mono text-xs text-amber-500 flex items-center shadow-sm">
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SALON_STAFF.map(staff => (
                    <div
                      key={staff.id}
                      id={`select-staff-card-${staff.id}`}
                      onClick={() => handleSelectStaff(staff)}
                      className={`flex items-center space-x-4 p-4 rounded-xl border transition-all cursor-pointer ${
                        selectedStaff?.id === staff.id
                          ? 'bg-amber-500/10 border-amber-500'
                          : 'bg-white/5 border-white/5 hover:border-amber-500/20'
                      }`}
                    >
                      <img
                        src={staff.imageUrl}
                        alt={staff.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-full object-cover border border-white/10"
                      />
                      <div className="space-y-1">
                        <h4 className="font-serif text-sm font-semibold text-white">{staff.name}</h4>
                        <p className="font-sans text-[10px] text-[#FDF7F0]/60 leading-none">{staff.role}</p>
                        <div className="flex items-center text-amber-400 mt-1">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          <span className="font-mono text-[9px] font-bold">{staff.rating} Excellence Stars</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 3: DATE & TIME */}
            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-serif text-xl text-[#FDF7F0] font-semibold">3. Select Date & Hour</h3>
                    <p className="font-sans text-xs text-[#FDF7F0]/60 mt-1">Choose a convenient slot. Sunday slots start at 10:30 AM.</p>
                  </div>
                  <button onClick={handlePrevStep} className="font-mono text-xs text-amber-500 flex items-center">
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                </div>

                {/* Days selection */}
                <div className="space-y-2">
                  <span className="font-sans text-xs text-amber-500 font-semibold block">Available Booking Dates:</span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {getDateOptions().map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setSelectedDate(opt.value);
                          setSelectedTime(''); // Reset time on date swap
                        }}
                        className={`p-3 rounded-lg border text-center transition-all flex flex-col items-center justify-center ${
                          selectedDate === opt.value
                            ? 'bg-amber-500 text-[#111111] border-amber-500 font-bold'
                            : 'bg-white/5 border-white/5 hover:border-amber-500/20'
                        }`}
                      >
                        <span className="font-serif text-xs">{opt.label}</span>
                        {opt.isSunday && <span className="font-mono text-[8px] text-amber-400 uppercase mt-1 font-bold">Sunday Hrs</span>}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slots matching static staff profile */}
                {selectedDate && selectedStaff && (
                  <div className="space-y-2">
                    <span className="font-sans text-xs text-amber-500 font-semibold block">Pick Hour Slot (Real-time Slots):</span>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                      {selectedStaff.availability.map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`p-2 rounded-md border text-center transition-all ${
                            selectedTime === time
                              ? 'bg-amber-500 text-[#111111] border-amber-500 font-semibold text-xs'
                              : 'bg-white/5 border-white/5 hover:border-amber-500/20 text-xs text-[#FDF7F0]/85'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Continue CTA */}
                {selectedDate && selectedTime && (
                  <button
                    onClick={handleNextStep}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-[#111111] font-sans text-xs tracking-wider uppercase font-bold py-3.5 rounded-lg transition-transform hover:scale-101 flex items-center justify-center space-x-1 cursor-pointer"
                  >
                    <span>Proceed to Billing Details</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </motion.div>
            )}

            {/* STEP 4: CUSTOMER CONTACT FORM */}
            {step === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-serif text-xl text-[#FDF7F0] font-semibold">4. Billing & Customer Contact</h3>
                    <p className="font-sans text-xs text-[#FDF7F0]/60 mt-1">Please issue contact links to unlock dynamic benefits and tracking.</p>
                  </div>
                  <button onClick={handlePrevStep} className="font-mono text-xs text-amber-500 flex items-center">
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-sans text-xs text-[#FDF7F0]/75">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={customerInfo.name}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                        placeholder="e.g. Ratul Sen"
                        className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-3.5 focus:border-amber-500 outline-none text-sm text-[#FDF7F0]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-sans text-xs text-[#FDF7F0]/75">Phone Number (Loyalty Link) *</label>
                      <input
                        type="tel"
                        required
                        value={customerInfo.phone}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                        placeholder="e.g. 8777502669"
                        className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-3.5 focus:border-amber-500 outline-none text-sm text-[#FDF7F0] font-mono"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-sans text-xs text-[#FDF7F0]/75">Email Address (For Invoicing) *</label>
                    <input
                      type="email"
                      required
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                      placeholder="e.g. ratul@sen.com"
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-3.5 focus:border-amber-500 outline-none text-sm text-[#FDF7F0]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-sans text-xs text-[#FDF7F0]/75">Special Instructions (Optional)</label>
                    <textarea
                      value={customerInfo.notes}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
                      placeholder="Share details on hair density, previous skin allergies, or custom makeup preferences..."
                      rows={3}
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 px-3.5 focus:border-amber-500 outline-none text-sm text-[#FDF7F0]"
                    />
                  </div>

                  {customerInfo.name && customerInfo.phone && customerInfo.email && (
                    <button
                      onClick={handleNextStep}
                      className="w-full bg-amber-500 hover:bg-amber-600 text-[#111111] font-sans text-xs tracking-wider uppercase font-bold py-3.5 rounded-lg transition-transform hover:scale-101 flex items-center justify-center space-x-1 cursor-pointer"
                    >
                      <span>Proceed to Payment Setup</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            {/* STEP 5: SIMULATED SECURE PAYMENT DEPOSITS */}
            {step === 5 && selectedService && selectedStaff && (
              <motion.div
                key="step-5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-serif text-xl text-[#FDF7F0] font-semibold">5. Secure Gold Deposit</h3>
                    <p className="font-sans text-xs text-[#FDF7F0]/60 mt-1">Bookings require a 20% security deposit to guarantee the artisan.</p>
                  </div>
                  <button onClick={handlePrevStep} className="font-mono text-xs text-amber-500 flex items-center">
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column: Summary and Billing breakdown */}
                  <div className="bg-white/5 border border-white/5 rounded-xl p-5 space-y-4">
                    <span className="font-sans text-xs text-amber-500 font-bold block uppercase tracking-wider">Appointment Details</span>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between font-serif text-sm">
                        <span className="text-white">{selectedService.name}</span>
                        <span className="text-amber-400 font-bold">₹{selectedService.price}</span>
                      </div>
                      <div className="flex justify-between text-white/60">
                        <span>Luxe Artisan:</span>
                        <span>{selectedStaff.name}</span>
                      </div>
                      <div className="flex justify-between text-white/60">
                        <span>Schedule:</span>
                        <span>{selectedDate} at {selectedTime}</span>
                      </div>
                    </div>

                    <div className="border-t border-white/10 pt-3 space-y-2">
                      <span className="font-sans text-xs text-amber-500 font-bold block uppercase tracking-wider">Payment Tier</span>
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => setPaymentOption('deposit')}
                          className={`flex-1 p-2.5 rounded border text-center transition-all ${
                            paymentOption === 'deposit' ? 'bg-amber-500/10 border-amber-500' : 'bg-transparent border-white/10 text-white/70'
                          }`}
                        >
                          <span className="block font-sans text-xs font-bold text-white">20% Deposit Only</span>
                          <span className="block font-mono text-[10px] text-amber-400">₹{Math.round(selectedService.price * 0.2)}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentOption('full')}
                          className={`flex-1 p-2.5 rounded border text-center transition-all ${
                            paymentOption === 'full' ? 'bg-amber-500/10 border-amber-500' : 'bg-transparent border-white/10 text-white/70'
                          }`}
                        >
                          <span className="block font-sans text-xs font-bold text-white">Full Settlement</span>
                          <span className="block font-mono text-[10px] text-amber-400">₹{selectedService.price}</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Secure Gateways */}
                  <div className="bg-white/5 border border-white/5 rounded-xl p-5 space-y-4">
                    <span className="font-sans text-xs text-amber-500 font-bold block uppercase tracking-wider">Payment Method</span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('upi')}
                        className={`flex-1 py-2 px-3 border rounded flex items-center justify-center space-x-1 ${
                          paymentMethod === 'upi' ? 'bg-amber-500/10 border-amber-500 text-amber-400' : 'border-white/10'
                        }`}
                      >
                        <QrCode className="w-4 h-4" />
                        <span className="font-sans text-xs">UPI QR Code</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('card')}
                        className={`flex-1 py-2 px-3 border rounded flex items-center justify-center space-x-1 ${
                          paymentMethod === 'card' ? 'bg-amber-500/10 border-amber-500 text-amber-400' : 'border-white/10'
                        }`}
                      >
                        <CreditCard className="w-4 h-4" />
                        <span className="font-sans text-xs">Debit/Credit Card</span>
                      </button>
                    </div>

                    {paymentMethod === 'upi' ? (
                      <div className="text-center p-3 bg-white rounded-lg border border-amber-500/10 text-[#111111] space-y-2">
                        <div className="w-24 h-24 bg-gray-200 mx-auto rounded flex items-center justify-center border border-dashed border-[#111111]/20">
                          <QrCode className="w-16 h-16 text-slate-800" />
                        </div>
                        <span className="font-sans text-[10px] text-gray-500 block uppercase font-bold tracking-wider">UPI: SAHILARTISTRY@OKSBI</span>
                        <p className="font-sans text-[9px] text-[#2c2c2c] leading-none">Scan with Google Pay, PhonePe or Paytm to deposit ₹{paymentOption === 'deposit' ? Math.round(selectedService.price * 0.2) : selectedService.price}</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <input
                          type="text"
                          placeholder="Cardholder Name"
                          className="w-full bg-white/5 border border-white/10 rounded py-2 px-3 text-xs text-white"
                        />
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            type="text"
                            placeholder="Card Number"
                            className="col-span-2 w-full bg-white/5 border border-white/10 rounded py-2 px-3 text-xs text-white"
                          />
                          <input
                            type="password"
                            placeholder="CVV"
                            className="w-full bg-white/5 border border-white/10 rounded py-2 px-3 text-xs text-white"
                          />
                        </div>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={executeSimulatedBooking}
                      className="w-full bg-amber-500 hover:bg-amber-600 text-[#111111] font-sans text-xs tracking-wider uppercase font-bold py-3.5 rounded-lg transition-transform"
                    >
                      <span>Pay & Secure Now</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 6: BOOKING COMPLETED & DIGITAL INVOICE RECEIPT */}
            {step === 6 && bookingConfirmed && selectedService && selectedStaff && (
              <motion.div
                key="step-6"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6 text-center select-none"
              >
                <div className="w-16 h-16 bg-amber-500/15 text-amber-500 rounded-full flex items-center justify-center mx-auto border border-amber-500/30 shadow-lg shadow-amber-500/10">
                  <CheckCircle className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-2xl text-white">Sovereignty Secured!</h3>
                  <p className="font-sans text-xs text-[#FDF7F0]/60 max-w-md mx-auto">
                    Your appointment has been logged successfully and notification is sent to our Kolkata scheduling center.
                  </p>
                </div>

                {/* Print/Download Invoice Representation */}
                <div className="max-w-md mx-auto bg-white text-[#111111] p-6 rounded-xl text-left border-t-4 border-amber-500 shadow-xl space-y-4 font-sans text-xs leading-relaxed">
                  <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                    <div>
                      <span className="font-serif font-bold text-sm block">SAHIL ARTISTRY</span>
                      <span className="text-[10px] text-gray-400 block tracking-wider uppercase leading-none">SELIMPUR, KOLKATA</span>
                    </div>
                    <div className="text-right">
                      <span className="font-mono font-bold block">{bookingConfirmed.id}</span>
                      <span className="text-[9px] text-gray-500 block">Date: {new Date().toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <p className="font-bold flex justify-between">
                      <span className="text-gray-500">Service:</span>
                      <span className="text-[#111111]">{selectedService.name}</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-gray-500">Artisan:</span>
                      <span className="text-gray-900 font-medium">{selectedStaff.name}</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-gray-500">Scheduled:</span>
                      <span className="text-gray-950 font-bold">{bookingConfirmed.date} @ {bookingConfirmed.timeSlot}</span>
                    </p>
                  </div>

                  <div className="border-t border-gray-100 pt-3 space-y-1.5 align-middle">
                    <p className="flex justify-between">
                      <span className="text-gray-400">Gross Fee:</span>
                      <span className="text-gray-800">₹{selectedService.price}</span>
                    </p>
                    <p className="flex justify-between font-bold text-[#111111] bg-amber-500/10 p-2 rounded">
                      <span>Deposited amount:</span>
                      <span>₹{bookingConfirmed.paymentAmount} <span className="font-normal text-[9px] text-amber-800">({bookingConfirmed.paymentStatus})</span></span>
                    </p>
                    <p className="flex justify-between font-bold text-gray-500 text-[10px]">
                      <span>Remaining Balance at salon:</span>
                      <span>₹{selectedService.price - bookingConfirmed.paymentAmount}</span>
                    </p>
                  </div>

                  <div className="text-center pt-3 border-t border-gray-100 text-[9px] text-gray-400">
                    <span className="block font-bold">THANK YOU FOR CHOOSING SAHIL ARTISTRY</span>
                    <span>Direct queries to: +91 87775 02669</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4 max-w-md mx-auto">
                  <button
                    onClick={() => window.print()}
                    className="flex-1 bg-white/5 hover:bg-white/10 text-white border border-white/10 py-3 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Print Invoice</span>
                  </button>
                  <button
                    onClick={() => {
                      // Reset booking flow
                      setSelectedService(null);
                      setSelectedStaff(null);
                      setSelectedDate('');
                      setSelectedTime('');
                      setStep(1);
                    }}
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-[#111111] py-3 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Reserve Alternate Seat
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
