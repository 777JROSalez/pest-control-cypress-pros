
import React from 'react';
import { Service, PricingPlan, PageRoute } from './types';

export const COLORS = {
  bg: '#FDFCFB',
  primary: '#1A3636',
  muted: '#445D48',
  accent: '#D6AD60',
  white: '#FFFFFF',
  charcoal: '#333333'
};

export const SERVICES: Service[] = [
  {
    id: 'termite',
    slug: 'termite',
    title: 'Termite Diagnostics',
    description: 'Advanced structural scanning and chemical barriers for high-value asset protection.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )
  },
  {
    id: 'wildlife',
    slug: 'wildlife',
    title: 'Wildlife Exclusion',
    description: 'Humane trapping and permanent structural sealing for squirrels, raccoons, and birds.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
      </svg>
    )
  },
  {
    id: 'bedbug',
    slug: 'bed-bugs',
    title: 'Bed Bug Protocols',
    description: 'Scientific thermal remediation for hospitality and luxury residential environments.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  },
  {
    id: 'general',
    slug: 'contact',
    title: 'Premium Inspection',
    description: '360-degree diagnostic report covering over 120 potential pest vulnerabilities.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    )
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Foundation Scan',
    priceRange: '$150 – $250',
    description: 'Standard residential diagnostic for real estate closings or peace of mind.',
    features: ['Structural Vulnerability Map', 'Pest ID & Severity Tags', 'Basic Repair Roadmap', 'Digital PDF Report']
  },
  {
    name: 'Precision Audit',
    priceRange: '$350 – $550',
    description: 'Our elite protocol utilizing thermal imaging and moisture analysis.',
    features: ['Everything in Foundation', 'Thermal Leak Detection', 'Acoustic Pest Monitoring', 'Custom Exclusion Plan', 'Priority Service Window'],
    recommended: true
  },
  {
    name: 'Estate Management',
    priceRange: 'Custom Quote',
    description: 'Continuous monitoring and compliance for large portfolios and property managers.',
    features: ['Multi-Unit Discounting', 'Compliance Reporting', '24/7 Dedicated Support', 'Quarterly Structural Audits']
  }
];

// Added missing PROCESS_STEPS to fix error in components/Process.tsx
export const PROCESS_STEPS = [
  {
    title: 'Precision Audit',
    description: 'Our specialists conduct a comprehensive 120-point diagnostic mapping of your property using thermal imaging and acoustic sensors.'
  },
  {
    title: 'Exclusion Protocol',
    description: 'We implement custom-engineered architectural barriers and humane removal techniques to permanently secure your property structure.'
  },
  {
    title: 'Final Certification',
    description: 'You receive a complete digital diagnostic report confirming structural integrity and our long-term service guarantee.'
  }
];

// Added missing SERVICE_AREAS to fix error in components/ServiceAreas.tsx
export const SERVICE_AREAS = [
  'Central Metro', 'North Hills', 'Sunset Valley', 'Oak Ridge', 'Riverdale', 'West End', 'Harbor View', 'East Gate'
];

// Added missing PRICING_TIERS to fix error in components/Pricing.tsx
export const PRICING_TIERS = [
  {
    name: 'Standard',
    price: '$150',
    description: 'Comprehensive residential diagnostic for real estate closings and maintenance.',
    features: ['120-Point Inspection', 'Pest Severity Mapping', 'Digital PDF Report'],
    popular: false
  },
  {
    name: 'Elite',
    price: '$350',
    description: 'Our premium protocol featuring full thermal imaging and moisture diagnostics.',
    features: ['Everything in Standard', 'Thermal Leak Detection', 'Priority Service Window', 'Custom Exclusion Plan'],
    popular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Scalable structural protection and compliance for large property portfolios.',
    features: ['Multi-Unit Discounting', 'Compliance Reporting', 'Dedicated Field Manager', 'Quarterly Audits'],
    popular: false
  }
];

export const SERVICE_DETAILS = {
  termite: {
    title: 'Termite Diagnostics & Treatment',
    sub: 'Protect your structural integrity with molecular precision.',
    content: 'Standard termite control often misses active colonies deep within timber. Our methodology uses precision moisture sensors to find the source.'
  },
  wildlife: {
    title: 'Wildlife Removal & Exclusion',
    sub: 'Ethical removal. Architectural sealing.',
    content: 'We go beyond trapping. Our engineers identify every structural weakness to ensure wildlife cannot re-enter your property.'
  },
  'bed-bugs': {
    title: 'Bed Bug Eradication Protocols',
    sub: 'Scientific heat remediation for a pest-free home.',
    content: 'Thermal remediation is the gold standard. We bring industrial-grade heat systems to ensure 100% life-cycle termination.'
  }
};

export const REVIEWS = [
  {
    name: '[Verified Client]',
    role: 'Homeowner, [Neighborhood]',
    content: 'The level of detail in the inspection report was far beyond what I expected. They found the termite entry point that three other companies missed.',
    rating: 5
  },
  {
    name: '[Verified Manager]',
    role: 'Commercial Property Manager',
    content: 'Fixoria is our primary choice for high-end multi-family assets. Their exclusion work is permanent and their reporting is transparent.',
    rating: 5
  }
];

export const FAQS = [
  {
    question: "What is your pricing range for a high-ticket inspection?",
    answer: "Most residential inspections range between $150 and $550 depending on the square footage and depth of diagnostic technology (thermal imaging, etc.) required."
  },
  {
    question: "Is your treatment safe for pets and children?",
    answer: "Yes. We prioritize Integrated Pest Management (IPM), using non-toxic exclusion first. All materials are EPA-certified and applied with medical-grade precision."
  },
  {
    question: "How long does a full audit take?",
    answer: "A standard precision audit takes 60–90 minutes. You receive your written digital report within 4 business hours of completion."
  }
];
