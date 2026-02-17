
import React from 'react';
import { siteConfig } from '../siteConfig';

interface HeroProps {
  onNavigate: (route: any) => void;
  title?: string;
  subtitle?: string;
}

const Hero: React.FC<HeroProps> = ({ onNavigate, title, subtitle }) => {
  return (
    <section className="relative min-h-[90vh] pt-40 pb-20 flex items-center overflow-hidden bg-[#FDFCFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 z-10 text-center lg:text-left">
            <p className="text-[#D6AD60] font-bold uppercase tracking-[0.3em] text-[10px] mb-6">
              Elite Structural Protection
            </p>
            <h1 className="text-5xl sm:text-7xl lg:text-[5.5rem] font-medium text-[#1A3636] leading-[0.95] mb-8 serif-font tracking-tight">
              {title || <>Cool, Clean, and <br /><span className="italic">Pest-Free</span> with <br />Precision.</>}
            </h1>
            <p className="text-lg text-[#445D48] mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              {subtitle || `${siteConfig.siteName} offers specialized diagnostic and exclusion services in ${siteConfig.city}, ensuring a structural integrity you can trust.`}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
              <a href={`tel:${siteConfig.phoneTel}`} className="w-full sm:w-auto bg-[#1A3636] text-white px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-[#2C4D4D] transition-all shadow-xl flex items-center justify-center group">
                <span>Call Now</span>
              </a>
              <button
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto border border-[#1A3636]/20 bg-white/50 backdrop-blur px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest text-[#1A3636] hover:bg-white transition-all"
              >
                Book Audit
              </button>
            </div>

            {/* "What you get" checklist */}
            <div className="bg-[#1A3636]/5 p-6 rounded-2xl border border-[#1A3636]/10 inline-block text-left">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#1A3636] mb-4">What's included in every audit:</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-8">
                {['120-Point Inspection', 'Written Digital Report', 'Custom Exclusion Plan', 'Priority Treatment Window'].map((item, idx) => (
                  <li key={idx} className="flex items-center text-sm text-[#445D48]">
                    <svg className="w-4 h-4 text-[#D6AD60] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 mt-16 lg:mt-0 relative">
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-[12px] border-white ring-1 ring-slate-200">
              <img
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1200"
                alt="Elite Pest Control Specialist"
                className="w-full h-full object-cover aspect-[4/5] lg:aspect-[3/4]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A3636]/30 to-transparent"></div>
            </div>

            {/* Trust Card Overlay */}
            <div className="absolute -bottom-8 right-0 lg:-right-12 glass-card p-8 rounded-3xl shadow-2xl max-w-[280px] border border-white/50 reveal active">
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-2xl text-[#D6AD60]">★★★★★</span>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">5.0/5 Rating</span>
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#445D48] mb-1">Status: Active</p>
              <h4 className="text-xl font-medium serif-font text-[#1A3636] mb-4">Licensed & Insured</h4>
              <div className="p-3 bg-green-50 rounded-xl border border-green-100 mb-2">
                <p className="text-[10px] font-bold text-green-700 uppercase tracking-widest">Availability</p>
                <p className="text-sm font-bold text-green-900">Same-Week Inspections</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute top-0 right-0 w-[50%] h-full bg-[#1A3636]/5 -skew-x-12 transform origin-top-right -z-10"></div>
    </section>
  );
};

export default Hero;
