
import React from 'react';
import { PRICING_TIERS } from '../constants';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-32 bg-[#1A3636] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <p className="text-[#D6AD60] font-bold uppercase tracking-[0.3em] text-[10px] mb-6">Choose Your Level</p>
          <h2 className="text-4xl md:text-6xl font-medium serif-font mb-6">Simple & Transparent Pricing</h2>
          <div className="flex items-center justify-center space-x-4 text-sm font-bold uppercase tracking-widest opacity-60">
            <span>Residential</span>
            <div className="w-12 h-6 bg-blue-500 rounded-full relative p-1 flex items-center">
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
            <span>Commercial</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {PRICING_TIERS.map((tier, idx) => (
            <div
              key={idx}
              className={`relative bg-white text-[#1A3636] p-10 rounded-[2.5rem] shadow-2xl transition-all duration-500 group ${tier.popular ? 'scale-110 z-10 py-16' : 'hover:scale-105 opacity-90 hover:opacity-100'
                }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-white px-6 py-2 rounded-full shadow-lg border border-slate-100">
                  <span className="text-[10px] font-black uppercase tracking-widest">Most Popular</span>
                </div>
              )}

              <h3 className="text-3xl font-medium serif-font mb-2">{tier.name}</h3>
              <p className="text-xs text-slate-500 mb-8 font-medium leading-relaxed">{tier.description}</p>

              <div className="flex items-baseline space-x-1 mb-10">
                <span className="text-6xl font-black tracking-tighter">{tier.price}</span>
                {tier.price !== 'Custom' && <span className="text-sm text-slate-400 font-bold">/inspection</span>}
              </div>

              <ul className="space-y-5 mb-12">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-sm font-medium text-slate-600">
                    <svg className="w-5 h-5 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-5 rounded-xl font-black text-xs uppercase tracking-[0.2em] transition-all ${tier.popular
                  ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-xl shadow-blue-500/20'
                  : 'bg-slate-50 text-[#1A3636] hover:bg-slate-100 border border-slate-200'
                }`}>
                Book Audit
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
