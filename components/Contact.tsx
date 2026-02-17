
import React from 'react';
import { siteConfig } from '../siteConfig';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 className="text-3xl font-bold text-[#1A3636] mb-6">Immediate Inspection Inquiry</h2>
            <p className="text-lg text-slate-600 mb-8">
              Complete the form below for a priority call-back. For true emergencies, use the primary dispatch line.
            </p>

            <form className="space-y-4 mb-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all font-medium"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all font-medium"
                />
              </div>
              <input
                type="text"
                placeholder="Pest Type (Termites, Wildlife, etc.)"
                name="pestType"
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all font-medium"
              />
              <button className="w-full bg-[#1A3636] text-white py-5 rounded-lg font-black text-lg hover:bg-[#D6AD60] transition-all shadow-lg active:scale-95">
                Send Request
              </button>
            </form>

            <div className="space-y-4 text-slate-600">
              <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg border border-blue-100">
                <svg className="w-6 h-6 text-blue-700" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 005.47 5.47l.772-1.547a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <div className="flex flex-col">
                  <span className="text-xs font-black uppercase text-blue-700 tracking-widest">Primary Dispatch</span>
                  <a href={`tel:${siteConfig.phoneTel}`} className="text-xl font-black text-[#1A3636] hover:text-blue-700 transition-colors">{siteConfig.phoneDisplay}</a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 lg:mt-0">
            <div className="bg-[#1A3636] text-white p-10 rounded-2xl shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-8 flex items-center">
                  <span className="w-8 h-px bg-blue-500 mr-4"></span>
                  Business Hours
                </h3>
                <div className="space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                    <span className="font-medium text-slate-400">Monday - Friday</span>
                    <span className="font-black">24-Hour Emergency Available</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                    <span className="font-medium text-slate-400">General Admin</span>
                    <span className="font-bold text-slate-200">08:00 AM - 06:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                    <span className="font-medium text-slate-400">Weekend Dispatch</span>
                    <span className="font-bold text-slate-200">09:00 AM - 04:00 PM</span>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed italic">
                    *Our active field units are dispatched 24/7 for high-priority property threats and dangerous wildlife situations.
                  </p>
                </div>
                <div className="mt-12 flex items-center space-x-4">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-bold uppercase tracking-widest text-green-500">Currently Open & Dispatching</span>
                </div>
              </div>
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <svg className="w-48 h-48" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
