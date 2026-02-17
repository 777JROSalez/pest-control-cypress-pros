
import React from 'react';

export type PageRoute = 
  | 'home' 
  | 'termite' 
  | 'wildlife' 
  | 'bed-bugs' 
  | 'contact';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  slug: PageRoute;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Review {
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface PricingPlan {
  name: string;
  priceRange: string;
  description: string;
  features: string[];
  recommended?: boolean;
}
