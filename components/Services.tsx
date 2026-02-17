
import React from 'react';
import { SERVICES } from '../constants';
import { PageRoute } from '../types';

interface ServicesProps {
  onNavigate: (route: PageRoute) => void;
}

const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <p className="text-[#D6AD60] font-bold uppercase tracking-[0.3em] text-[10px] mb-6">Structural Defense</p>
          <h2 className="text-4xl md:text-6xl font-medium serif-font text-[#1A3636] mb-6">Precision Services</h2>
          <p className="text-[#445D48] max-w-2xl mx-auto font-light leading-relaxed">
            Standard pest control treats the surface. We specialize in deep structural diagnostics and architectural exclusion for long-term certainty.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              onClick={() => onNavigate(service.slug)}
              className="group p-8 rounded-3xl border border-slate-100 hover:border-[#1A3636]/10 hover:shadow-2xl transition-all duration-500 bg-[#FDFCFB] cursor-pointer"
            >
              <div className="w-12 h-12 bg-[#1A3636] text-white rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-2xl font-medium serif-font text-[#1A3636] mb-4">{service.title}</h3>
              <p className="text-sm text-[#445D48] leading-relaxed mb-8 opacity-80 font-light">
                {service.description}
              </p>
              <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-[#D6AD60] group-hover:text-[#1A3636] transition-colors">
                View Protocol
                <svg className="w-3.5 h-3.5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
