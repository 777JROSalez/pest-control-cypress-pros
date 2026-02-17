
import React from 'react';
import { PRICING_PLANS } from '../constants';

const Plans: React.FC<{ onNavigate: (route: any) => void }> = ({ onNavigate }) => {
  return (
    <section id="pricing" className="py-32 bg-[#1A3636] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <p className="text-[#D6AD60] font-bold uppercase tracking-[0.3em] text-[10px] mb-6">Inspection Packages</p>
          <h2 className="text-4xl md:text-6xl font-medium serif-font mb-6">Simple & Transparent Audits</h2>
          <p className="text-white/60 max-w-xl mx-auto font-light">
            We offer fixed-rate diagnostic tiers to ensure you know exactly what your inspection covers before we arrive.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan, idx) => (
            <div
              key={idx}
              className={`relative bg-[#FDFCFB] text-[#1A3636] p-10 rounded-[2.5rem] shadow-2xl transition-all duration-500 flex flex-col ${plan.recommended ? 'scale-105 z-10 border-4 border-[#D6AD60]' : 'opacity-90 hover:opacity-100 hover:translate-y-[-8px]'
                }`}
            >
              {plan.recommended && (
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-[#D6AD60] text-white px-6 py-2 rounded-full shadow-lg">
                  <span className="text-[10px] font-black uppercase tracking-widest">Most Requested</span>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-3xl font-medium serif-font mb-2">{plan.name}</h3>
                <p className="text-xs text-[#445D48] font-medium leading-relaxed">{plan.description}</p>
              </div>

              <div className="flex items-baseline space-x-2 mb-10 border-b border-slate-100 pb-8">
                <span className="text-4xl font-black tracking-tighter">{plan.priceRange}</span>
              </div>

              <ul className="space-y-5 mb-12 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start text-sm font-medium text-slate-600">
                    <svg className="w-5 h-5 text-blue-500 mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => onNavigate('contact')}
                className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all ${plan.recommended
                    ? 'bg-[#1A3636] text-white hover:bg-[#D6AD60] shadow-xl'
                    : 'bg-slate-100 text-[#1A3636] hover:bg-slate-200'
                  }`}>
                Book this Audit
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Plans;
