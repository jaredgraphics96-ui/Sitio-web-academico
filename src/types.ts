/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  category: 'ai' | 'programming' | 'marketing' | 'design' | 'data';
  duration: string;
  discount: number; // e.g. 70 for 70%
  originalPrice: number;
  currentPrice: number;
  monthlyFee: number;
  tag?: string; // e.g., "NUEVO", "MÁS VENDIDO"
  rating: number;
  studentsCount: number;
  syllabusSummary: string[];
  image: string;
}

export interface CompanyPartner {
  id: string;
  name: string;
  count: number;
  logoType: 'mercadolibre' | 'rappi' | 'globant' | 'accenture' | 'pedidosya' | 'despegar';
}

export interface LinkedInTestimonial {
  id: string;
  studentName: string;
  role: string;
  company: string;
  avatar: string;
  certificateTitle: string;
  postContent: string;
  likesCount: number;
  commentsCount: number;
  cohortDate: string;
}

export interface ChatMessage {
  id: string;
  sender: 'student' | 'tutor' | 'ia';
  text: string;
  timestamp: string;
}
