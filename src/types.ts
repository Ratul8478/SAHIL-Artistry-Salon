/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  name: string;
  category: string;
  price: number;
  duration: number; // in minutes
  description: string;
  imageUrl: string;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  rating: number;
  imageUrl: string;
  availability: string[]; // e.g. ["11:00 AM", "12:00 PM", ...]
}

export interface Appointment {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceId: string;
  serviceName: string;
  price: number;
  staffId: string;
  staffName: string;
  date: string; // e.g., '2026-06-04'
  timeSlot: string;
  status: 'pending' | 'accepted' | 'completed' | 'cancelled';
  paymentStatus: 'pending' | 'deposit' | 'paid';
  paymentMethod?: string;
  paymentAmount: number;
  notes?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  authorName: string;
  rating: number;
  text: string;
  serviceCategory?: string;
  date: string;
  approved: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface LoyaltyProfile {
  phone: string;
  name: string;
  points: number;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  visitCount: number;
}
