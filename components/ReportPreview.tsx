
import React from 'react';

const ReportPreview: React.FC = () => {
  return (
    <section className="py-32 bg-[#FDFCFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 relative">
            {/* Mock Report Card */}
            <div className="bg-white rounded-2xl shadow-[0_32px_64px_-16px_rgba(26,54,54,0.1)] border border-slate-100 overflow-hidden transform lg:-rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="bg-[#1A3636] p-6 text-white flex justify-between items-center">
                <div className="serif-font text-2xl italic">Diagnostic Report</div>
                <div className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-60">ID: #FX-99210</div>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-8 border-b border-slate-50 pb-6">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Inspected Property</p>
                    <p className="text-lg font-bold text-[#1A3636]">1200 Highland Ave.</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Audit Date</p>
                    <p className="text-sm font-bold text-[#1A3636]">Oct 12, 2024</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-widest text-[#1A3636]">Key Finding: Termite Entry</span>
                      <span className="px-2 py-0.5 bg-red-100 text-red-700 text-[10px] font-bold uppercase rounded">Severe</span>
                    </div>
                    <div className="bg-slate-50 h-2 rounded-full overflow-hidden">
                      <div className="bg-red-500 w-[85%] h-full"></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Thermal Scan</p>
                      <div className="h-20 bg-slate-200 rounded-lg flex items-center justify-center italic text-xs text-slate-400">Heat Map Placeholder</div>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Moisture Reading</p>
                      <p className="text-2xl font-black text-[#1A3636]">22%</p>
                      <p className="text-[10px] text-red-500 font-bold uppercase mt-1">Critical Levels</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Recommended Actions</p>
                    <ul className="text-sm text-slate-600 space-y-2">
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-[#D6AD60] rounded-full mr-2"></span>
                        Immediate structural exclusion at SW corner
                      </li>
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-[#D6AD60] rounded-full mr-2"></span>
                        Targeted liquid barrier application
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            {/* Absolute decor */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#D6AD60]/10 rounded-full blur-3xl"></div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="text-[#D6AD60] font-bold uppercase tracking-[0.3em] text-[10px] mb-6">Scientific Transparency</p>
            <h2 className="text-4xl md:text-6xl font-medium serif-font text-[#1A3636] mb-8 leading-tight">
              A Complete <br/>Diagnostic <span className="italic">Blueprint.</span>
            </h2>
            <p className="text-[#445D48] text-lg font-light leading-relaxed mb-10">
              Don't guess what's behind your walls. Our digital audit provides visual evidence, moisture levels, and thermal mapping to justify every treatment step.
            </p>
            <div className="space-y-6">
              {[
                { t: 'High-Res Evidence', d: 'Every finding is backed by timestamped photographs.' },
                { t: 'Severity Scoring', d: 'Prioritize structural repairs based on our 1-10 severity scale.' },
                { t: 'Exclusion Roadmap', d: 'Get a clear blueprint of how we seal your property forever.' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-[#1A3636] text-white flex items-center justify-center mr-4 shrink-0 font-bold text-sm">
                    0{idx + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1A3636] uppercase tracking-widest text-xs mb-1">{item.t}</h4>
                    <p className="text-sm text-[#445D48] font-light">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReportPreview;
