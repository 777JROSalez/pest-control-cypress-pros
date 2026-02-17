
import React from 'react';
import { PROCESS_STEPS } from '../constants';

const Process: React.FC = () => {
  return (
    <section id="process" className="py-24 bg-[#1A3636] text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:flex lg:items-center lg:justify-between mb-20">
          <div className="lg:max-w-xl">
            <h2 className="text-3xl font-bold sm:text-4xl mb-4 serif-font">Elite Protection in 3 Steps</h2>
            <p className="text-slate-400 text-lg">
              Our methodology combines structural engineering principles with biological expertise to ensure permanent results.
            </p>
          </div>
          <div className="mt-8 lg:mt-0">
            <button className="bg-white text-[#1A3636] px-8 py-4 rounded font-bold hover:bg-[#D6AD60]/10 transition-all">
              Book Audit
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="hidden md:block absolute top-12 left-0 right-0 h-px bg-[#1A3636]/60 z-0"></div>
          {PROCESS_STEPS.map((step, idx) => (
            <div key={idx} className="relative z-10">
              {/* Fix: Use the map index (idx + 1) since the 'number' property does not exist on the PROCESS_STEPS objects */}
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center text-2xl font-bold mb-8 shadow-2xl border-4 border-[#1A3636]">
                {idx + 1}
              </div>
              <h3 className="text-2xl font-bold mb-4 serif-font">{step.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
