/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend
} from 'recharts';
import {
  TrendingUp, Calendar, Users, Award, ShieldAlert, CheckCircle2, XCircle, Clock,
  Activity, Laptop, LogOut, Settings, Key, UserCheck, Sparkles, Filter
} from 'lucide-react';
import { Appointment, LoyaltyProfile } from '../types';

// Mock initial database for default display in the analytics view
const MOCK_ANALYTICS_DATA = [
  { name: 'Jan', Sales: 120000, Bookings: 45 },
  { name: 'Feb', Sales: 185000, Bookings: 60 },
  { name: 'Mar', Sales: 240000, Bookings: 85 },
  { name: 'Apr', Sales: 310000, Bookings: 110 },
  { name: 'May', Sales: 420000, Bookings: 140 },
  { name: 'June', Sales: 490000, Bookings: 175 }
];

export default function Dashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState('');
  const [tempOtp, setTempOtp] = useState('');
  const [staffName, setStaffName] = useState('Sahil Roy');
  const [staffRole, setStaffRole] = useState('Founder & Master Celebrity Makeup Artist');
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Operational database states
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loyalties, setLoyalties] = useState<LoyaltyProfile[]>([]);
  const [filterStatus, setFilterStatus] = useState<'All' | 'pending' | 'accepted' | 'completed' | 'cancelled'>('All');

  // Logs database
  const [logs, setLogs] = useState<string[]>([
    "System reboot initiated successfully. [2026-06-03]",
    "Database synchronized with E Station Road fiber pipeline. [2026-06-03]"
  ]);

  // Load from LocalStorage
  useEffect(() => {
    const localApts = JSON.parse(localStorage.getItem('sahil_appointments') || '[]');
    setAppointments(localApts);

    const localLoyalty = JSON.parse(localStorage.getItem('sahil_loyalty') || '[]');
    setLoyalties(localLoyalty);

    // If empty appointments, populate with 3 realistic start mockups to make dashboard aesthetic on load
    if (localApts.length === 0) {
      const defaultApts: Appointment[] = [
        {
          id: 'APT-982110',
          customerName: 'Sushmita Sen',
          customerEmail: 'sush@bollywood.in',
          customerPhone: '9830098300',
          serviceId: 'bm-1',
          serviceName: 'Royal Signature Bridal Makeup Masterclass',
          price: 18000,
          staffId: 'st-1',
          staffName: 'Sahil Roy',
          date: '2026-06-04',
          timeSlot: '11:00 AM',
          status: 'accepted',
          paymentStatus: 'deposit',
          paymentAmount: 3600,
          createdAt: new Date().toISOString()
        },
        {
          id: 'APT-834211',
          customerName: 'Parambrata Chatterjee',
          customerEmail: 'param@tollywood.com',
          customerPhone: '8777501234',
          serviceId: 'gm-1',
          serviceName: 'Classic Maharaja Groom Polish & Styling',
          price: 8000,
          staffId: 'st-3',
          staffName: 'Rohan Banerjee',
          date: '2026-06-05',
          timeSlot: '3:00 PM',
          status: 'pending',
          paymentStatus: 'pending',
          paymentAmount: 0,
          createdAt: new Date().toISOString()
        },
        {
          id: 'APT-142099',
          customerName: 'Swastika Mukherjee',
          customerEmail: 'swastika@actor.in',
          customerPhone: '9123456789',
          serviceId: 'hc-1',
          serviceName: 'French Balayage & Olaplex Protect',
          price: 8500,
          staffId: 'st-2',
          staffName: 'Priya Sen',
          date: '2026-06-06',
          timeSlot: '2:00 PM',
          status: 'completed',
          paymentStatus: 'paid',
          paymentAmount: 8500,
          createdAt: new Date().toISOString()
        }
      ];
      localStorage.setItem('sahil_appointments', JSON.stringify(defaultApts));
      setAppointments(defaultApts);
    }

    if (localLoyalty.length === 0) {
      const defaultLoyalty: LoyaltyProfile[] = [
        { name: 'Sushmita Sen', phone: '9830098300', points: 360, tier: 'Gold', visitCount: 4 },
        { name: 'Swastika Mukherjee', phone: '9123456789', points: 850, tier: 'Platinum', visitCount: 11 },
        { name: 'Parambrata Ch.', phone: '8777501234', points: 80, tier: 'Bronze', visitCount: 1 }
      ];
      localStorage.setItem('sahil_loyalty', JSON.stringify(defaultLoyalty));
      setLoyalties(defaultLoyalty);
    }
  }, []);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoading(true);
    try {
      const response = await fetch('/api/staff/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setOtpStep(true);
        setTempOtp(data.sandboxOtp || '');
        setLoginError('');
        setLogs(prev => [`Secure verification OTP dispatched for [${email}]`, ...prev]);
      } else {
        setLoginError(data.error || 'Authentication rejected by secure backend database.');
      }
    } catch (err) {
      setLoginError('Error connecting to secure credentials database.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoading(true);
    try {
      const response = await fetch('/api/staff/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setIsAuthenticated(true);
        setStaffName(data.name || 'Authorized Staff');
        setStaffRole(data.role || 'Specialist');
        setLoginError('');
        setLogs(prev => [`Staff session registered securely for [${email}]`, ...prev]);
      } else {
        setLoginError(data.error || 'Invalid 6-digit verification code.');
      }
    } catch (err) {
      setLoginError('Connection latency on security verification system. Please retry.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = (aptId: string, newStatus: 'accepted' | 'completed' | 'cancelled') => {
    const updated = appointments.map((apt) => {
      if (apt.id === aptId) {
        return { ...apt, status: newStatus };
      }
      return apt;
    });
    setAppointments(updated);
    localStorage.setItem('sahil_appointments', JSON.stringify(updated));
    setLogs(prev => [`Appointment [${aptId}] state modified to [${newStatus}]`, ...prev]);
  };

  const deleteAppointment = (aptId: string) => {
    const updated = appointments.filter(a => a.id !== aptId);
    setAppointments(updated);
    localStorage.setItem('sahil_appointments', JSON.stringify(updated));
    setLogs(prev => [`Appointment [${aptId}] permanently removed from registry`, ...prev]);
  };

  const totalRevenue = appointments
    .filter(a => a.status === 'completed' || a.paymentStatus === 'paid' || a.paymentStatus === 'deposit')
    .reduce((sum, current) => sum + (current.paymentAmount || current.price * 0.2), 0);

  const pendingCount = appointments.filter(a => a.status === 'pending').length;

  const filteredApts = filterStatus === 'All'
    ? appointments
    : appointments.filter(a => a.status === filterStatus);

  return (
    <section id="dashboard-system-section" className="bg-[#111111] text-[#FDF7F0] py-20 relative min-h-[90vh]">
      <div className="absolute top-1/10 right-1/10 w-96 h-96 bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* If not logged in, render an elegant, luxury login portal */}
        {!isAuthenticated ? (
          <div className="max-w-md mx-auto my-12 bg-[#1a1a1a] p-8 border border-amber-500/10 rounded-2xl shadow-2xl space-y-6">
            <div className="text-center">
              <span className="w-12 h-12 bg-amber-500/10 text-amber-500 border border-amber-500/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Laptop className="w-6 h-6 animate-pulse" />
              </span>
              <h2 className="font-serif text-2xl text-[#FDF7F0]">Staff Portal Access</h2>
              <span className="font-sans text-[10px] text-amber-500 uppercase tracking-widest block mt-1">Sahil Artistry Admin panel</span>
            </div>

            {!otpStep ? (
              <form id="admin-login-form" onSubmit={handleLoginSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-[#FDF7F0]/65 block">Staff Email Address</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-white/40">
                      <UserCheck className="w-4 h-4" />
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-3 outline-none text-xs text-white focus:border-amber-500"
                      placeholder="e.g. sahil@sahilartistry.com"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-[#FDF7F0]/65 block">Secure Entry Password</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-white/40">
                      <Key className="w-4 h-4" />
                    </span>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-3 outline-none text-xs text-white focus:border-amber-500"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                {loginError && (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded text-xs flex items-center space-x-1.5">
                    <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-amber-500/50 text-[#111111] py-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-transform cursor-pointer"
                >
                  {isLoading ? 'Processing Verification...' : 'Generate Secure OTP'}
                </button>
              </form>
            ) : (
              <form id="admin-otp-form" onSubmit={handleVerifyOtp} className="space-y-4">
                <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-xl space-y-2">
                  <span className="text-[10px] tracking-wider text-amber-500 uppercase font-bold block">🔐 Secure OTP Dispatched:</span>
                  <p className="text-[11px] text-[#FDF7F0]/80">An email containing a 6-digit security code was sent to <span className="font-semibold text-white">{email}</span>.</p>
                  
                  <div className="mt-2 text-center py-2 bg-[#111111] rounded border border-white/5 select-all">
                    <span className="text-[10px] text-white/40 block leading-tight font-mono uppercase">Your secure verification code:</span>
                    <span className="tracking-[0.25em] font-mono text-lg font-black text-amber-400">{tempOtp}</span>
                  </div>
                  <span className="text-[9px] text-[#FDF7F0]/40 block leading-tight">Your credentials and Email are securely validated and privately audited under our backend database.</span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-[#FDF7F0]/65 block">Enter 6-Digit Verification OTP</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-white/40">
                      <Key className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-3 outline-none text-xs text-white font-mono text-center tracking-[0.5em] focus:border-amber-500"
                      placeholder="••••••"
                    />
                  </div>
                </div>

                {loginError && (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded text-xs flex items-center space-x-1.5">
                    <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setOtpStep(false);
                      setOtp('');
                      setLoginError('');
                    }}
                    className="flex-1 bg-white/5 hover:bg-white/10 text-white font-sans text-xs uppercase py-3 rounded-lg border border-white/10 cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 bg-amber-500 hover:bg-amber-600 disabled:bg-amber-500/50 text-[#111111] py-3 rounded-lg text-xs font-bold uppercase tracking-widest cursor-pointer"
                  >
                    {isLoading ? 'Authorizing...' : 'Verify & Enter'}
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          /* LOGGED IN ACTIVE PANEL */
          <div className="space-y-8">
            
            {/* Header dashboard toolbar */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <span className="text-xs text-amber-500 uppercase tracking-widest font-mono">{staffRole}</span>
                <h2 className="font-serif text-3xl text-white mt-1">Welcome back, {staffName}</h2>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => {
                    const printContents = document.getElementById('print-dashboard-report')?.innerHTML;
                    if (printContents) {
                      window.print();
                    }
                  }}
                  className="bg-white/5 border border-white/10 hover:bg-white/10 text-white font-sans text-xs uppercase font-medium px-4 py-2 rounded-lg cursor-pointer transition-colors"
                >
                  Print Report
                </button>
                <button
                  onClick={() => setIsAuthenticated(false)}
                  className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-xs uppercase font-medium px-4 py-2 rounded-lg flex items-center space-x-1.5 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Terminate</span>
                </button>
              </div>
            </div>

            {/* Print Friendly Report Wrapper Container */}
            <div id="print-dashboard-report" className="space-y-8">
              
              {/* Core analytics stat widgets (4 Cols grid) */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                
                {/* Revenue widget */}
                <div className="bg-[#1a1a1a] p-5 rounded-xl border border-white/5 shadow-md flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-wider block">Completed Sales / Deposit</span>
                    <span className="font-serif text-2xl font-bold text-amber-400 mt-1 block">₹{totalRevenue.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center text-amber-500">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                </div>

                {/* Aggregate Session Counts */}
                <div className="bg-[#1a1a1a] p-5 rounded-xl border border-white/5 shadow-md flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-wider block">Active Reservations</span>
                    <span className="font-serif text-2xl font-bold text-white mt-1 block">{appointments.length} Slotted</span>
                  </div>
                  <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400">
                    <Calendar className="w-5 h-5" />
                  </div>
                </div>

                {/* Queue count pending */}
                <div className="bg-[#1a1a1a] p-5 rounded-xl border border-white/5 shadow-md flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-wider block">Requires Confirmation</span>
                    <span className="font-serif text-2xl font-bold mt-1 block text-amber-500">{pendingCount} Pending</span>
                  </div>
                  <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center text-amber-500">
                    <Clock className="w-5 h-5" />
                  </div>
                </div>

                {/* Loyalty Tier count */}
                <div className="bg-[#1a1a1a] p-5 rounded-xl border border-white/5 shadow-md flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-wider block">VIP Loyalty profiles</span>
                    <span className="font-serif text-2xl font-bold text-emerald-400 mt-1 block">{loyalties.length} Clients</span>
                  </div>
                  <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-400">
                    <Users className="w-5 h-5" />
                  </div>
                </div>

              </div>

              {/* TWO COLUMN GRAPHS LAYOUT */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-2">
                {/* Big chart sales performance */}
                <div className="lg:col-span-8 bg-[#1a1a1a] border border-white/5 p-6 rounded-xl space-y-4">
                  <span className="font-serif text-sm font-semibold uppercase text-amber-500 tracking-wider block">Fiscal Salon Growth Analytics</span>
                  
                  <div className="h-[240px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={MOCK_ANALYTICS_DATA} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                        <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" fontSize={11} />
                        <YAxis stroke="rgba(255,255,255,0.4)" fontSize={11} />
                        <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: 'rgba(212,175,55,0.3)', color: '#fff', fontSize: '12px' }} />
                        <Line type="monotone" dataKey="Sales" stroke="#D4AF37" strokeWidth={3} dot={{ fill: '#D4AF37' }} activeDot={{ r: 6 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Bar chart reservation counts */}
                <div className="lg:col-span-4 bg-[#1a1a1a] border border-white/5 p-6 rounded-xl space-y-4">
                  <span className="font-serif text-sm font-semibold uppercase text-amber-500 tracking-wider block">Monthly Bookings Queue</span>

                  <div className="h-[240px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={MOCK_ANALYTICS_DATA} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                        <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" fontSize={11} />
                        <YAxis stroke="rgba(255,255,255,0.4)" fontSize={11} />
                        <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: 'rgba(255,255,255,0.1)', color: '#fff', fontSize: '11px' }} />
                        <Bar dataKey="Bookings" fill="rgba(212,175,55,0.75)" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* CURRENT ACTIVE BOOKINGS MANAGEMENT EXCEL PANEL */}
              <div className="bg-[#1a1a1a] border border-white/5 rounded-xl p-6">
                
                {/* Spreadsheet Toolbar */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-white/5 mb-6">
                  <div className="flex items-center space-x-2">
                    <Calendar className="text-amber-500 w-5 h-5" />
                    <span className="font-serif text-base font-bold text-white">Live Client Registry Workspace</span>
                  </div>

                  {/* Status Filters */}
                  <div className="flex flex-wrap gap-1">
                    {(['All', 'pending', 'accepted', 'completed', 'cancelled'] as const).map((st) => (
                      <button
                        key={st}
                        onClick={() => setFilterStatus(st)}
                        className={`font-sans text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full border border-white/5 ${
                          filterStatus === st ? 'bg-amber-500 text-black font-semibold' : 'bg-[#111] text-white/60'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-sans text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-white/5 text-gray-400 font-mono text-[10px] uppercase pb-3">
                        <th className="py-2.5">ID</th>
                        <th className="py-2.5">Client</th>
                        <th className="py-2.5">Scheduled Treatment</th>
                        <th className="py-2.5">Expert Artisan</th>
                        <th className="py-2.5">Reserve DateTime</th>
                        <th className="py-2.5">Deposit Level</th>
                        <th className="py-2.5">State</th>
                        <th className="py-2.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredApts.map((apt) => (
                        <tr key={apt.id} className="hover:bg-white/2 cursor-pointer transition-colors">
                          <td className="py-3 font-mono font-bold text-amber-500">{apt.id}</td>
                          <td className="py-3">
                            <span className="font-medium text-white block">{apt.customerName}</span>
                            <span className="text-[10px] text-white/50 block font-mono">{apt.customerPhone}</span>
                          </td>
                          <td className="py-3 font-medium text-[#FDF7F0]/85">{apt.serviceName}</td>
                          <td className="py-3 text-white/80">{apt.staffName}</td>
                          <td className="py-3 font-mono text-amber-400">{apt.date} @ {apt.timeSlot}</td>
                          <td className="py-3 font-mono">
                            <span className="text-white block">₹{apt.paymentAmount}</span>
                            <span className="text-[9px] text-gray-500 block uppercase font-bold">{apt.paymentStatus}</span>
                          </td>
                          <td className="py-3">
                            <span className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                              apt.status === 'completed'
                                ? 'bg-emerald-500/10 text-emerald-400'
                                : apt.status === 'accepted'
                                  ? 'bg-blue-500/10 text-blue-400'
                                  : apt.status === 'cancelled'
                                    ? 'bg-red-500/10 text-red-400'
                                    : 'bg-amber-500/10 text-amber-400'
                            }`}>
                              {apt.status}
                            </span>
                          </td>
                          <td className="py-3 text-right">
                            <div className="flex justify-end gap-1.5">
                              {apt.status === 'pending' && (
                                <button
                                  onClick={() => handleStatusChange(apt.id, 'accepted')}
                                  className="bg-blue-600/90 hover:bg-blue-700 text-white p-1 rounded transition-colors text-[9px] uppercase font-bold"
                                  title="Approve Session"
                                >
                                  Accept
                                </button>
                              )}
                              {apt.status !== 'completed' && apt.status !== 'cancelled' && (
                                <button
                                  onClick={() => handleStatusChange(apt.id, 'completed')}
                                  className="bg-emerald-600/90 hover:bg-emerald-700 text-white p-1 rounded transition-colors text-[9px] uppercase font-bold"
                                  title="Complete Ritual"
                                >
                                  Complete
                                </button>
                              )}
                              {apt.status !== 'cancelled' && (
                                <button
                                  onClick={() => handleStatusChange(apt.id, 'cancelled')}
                                  className="bg-red-500/20 hover:bg-red-500/40 text-red-400 p-1 rounded transition-colors text-[9px] uppercase font-bold"
                                  title="Revoke Slot"
                                >
                                  Revoke
                                </button>
                              )}
                              <button
                                onClick={() => deleteAppointment(apt.id)}
                                className="bg-white/5 hover:bg-white/10 text-white p-1 rounded text-[9px] uppercase font-bold"
                                title="Delete Completely"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {filteredApts.length === 0 && (
                    <div className="text-center py-10">
                      <span className="text-[11px] text-gray-500 font-sans block">No booked allocations match filters.</span>
                    </div>
                  )}
                </div>
              </div>

              {/* TWO ELEMENT ROW: LOYALTY DATABASE & SYSTEM CONSOLE CODES */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative">
                
                {/* 1. Royalty table (7 cols) */}
                <div className="lg:col-span-7 bg-[#1a1a1a] border border-white/5 rounded-xl p-6 space-y-4">
                  <div className="flex items-center space-x-2">
                    <Award className="text-amber-500 w-5 h-5 animate-pulse" />
                    <span className="font-serif text-base font-bold text-white">VIP Club Loyalty Matrix</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left font-sans text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-white/5 text-gray-500 uppercase text-[9px] pb-2 font-mono">
                          <th>Member Name</th>
                          <th>Registered Phone</th>
                          <th>Sovereign points</th>
                          <th>Visits Ledger</th>
                          <th>Loyalty Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {loyalties.map((loy) => (
                          <tr key={loy.phone} className="hover:bg-white/2 transition-colors">
                            <td className="py-2.5 font-medium text-white">{loy.name}</td>
                            <td className="py-2.5 font-mono text-gray-400">{loy.phone}</td>
                            <td className="py-2.5 text-amber-400 font-bold font-mono">{loy.points} XP</td>
                            <td className="py-2.5 font-mono">{loy.visitCount} visits</td>
                            <td className="py-2.5">
                              <span className={`inline-block text-[9px] font-bold uppercase px-2 py-0.5 rounded ${
                                loy.tier === 'Platinum'
                                  ? 'bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30 font-extrabold'
                                  : loy.tier === 'Gold'
                                    ? 'bg-amber-500/10 text-amber-500'
                                    : loy.tier === 'Silver'
                                      ? 'bg-blue-500/10 text-blue-400'
                                      : 'bg-white/10 text-white/50'
                              }`}>
                                {loy.tier || 'Bronze'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 2. System status log console (5 cols) */}
                <div className="lg:col-span-5 bg-[#1a1a1a] border border-white/5 rounded-xl p-6 space-y-4">
                  <div className="flex items-center space-x-2 text-amber-500 border-b border-white/5 pb-2.5">
                    <Activity className="w-4 h-4" />
                    <span className="font-serif text-xs font-semibold uppercase tracking-wider">Operational Activity Logs</span>
                  </div>

                  <div className="bg-[#111] p-4 rounded-lg font-mono text-[10px] text-amber-500/80 h-[150px] overflow-y-auto space-y-2">
                    {logs.map((lg, id) => (
                      <p key={id} className="leading-tight block hover:text-amber-400">
                        &gt; {lg}
                      </p>
                    ))}
                  </div>
                  <span className="text-[9px] text-gray-500 block text-right font-mono">System running on Node.js / Port 3000</span>
                </div>

              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
