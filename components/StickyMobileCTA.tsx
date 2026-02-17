
import React from 'react';
import { siteConfig } from '../siteConfig';

const StickyMobileCTA: React.FC = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-4 bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
      <div className="flex space-x-3">
        <a
          href={`tel:${siteConfig.phoneTel}`}
          className="flex-1 bg-[#1A3636] text-white flex items-center justify-center space-x-2 py-4 rounded-xl font-bold active:scale-95 transition-all"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 005.47 5.47l.772-1.547a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>
          <span>Call Now</span>
        </a>
        <button
          onClick={scrollToContact}
          className="flex-1 bg-blue-700 text-white flex items-center justify-center space-x-2 py-4 rounded-xl font-bold active:scale-95 transition-all"
        >
          <span>Book Audit</span>
        </button>
      </div>
    </div>
  );
};

export default StickyMobileCTA;
