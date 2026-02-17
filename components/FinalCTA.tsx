
import React from 'react';
import { siteConfig } from '../siteConfig';

const FinalCTA: React.FC<{ onNavigate: (route: any) => void }> = ({ onNavigate }) => {
  return (
    <section className="py-24 bg-[#1A3636] relative overflow-hidden text-center">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-4xl md:text-6xl font-medium serif-font text-white mb-8">
          Certainty Starts with <br /><span className="italic">a Professional Audit.</span>
        </h2>
        <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
          Stop guessing. Get a structural roadmap and expert exclusion plan within 24 hours.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <button
            onClick={() => onNavigate('contact')}
            className="w-full sm:w-auto bg-[#D6AD60] text-white px-12 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-[#C59B50] transition-all shadow-2xl active:scale-95 transform hover:-translate-y-1"
          >
            Book Audit Now
          </button>
          <a href={`tel:${siteConfig.phoneTel}`} className="w-full sm:w-auto flex items-center justify-center space-x-3 border-2 border-white/20 text-white px-12 py-5 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white/5 transition-all">
            <span>Call {siteConfig.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
