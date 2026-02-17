
import React from 'react';
import { SERVICE_AREAS } from '../constants';

const ServiceAreas: React.FC = () => {
  return (
    <section id="areas" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-[#1A3636] mb-4">Regional Service Coverage</h2>
          <p className="text-slate-600 max-w-2xl mx-auto uppercase text-xs font-bold tracking-widest">Rapid Response Units Stationed In:</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-16">
          {SERVICE_AREAS.map((area, idx) => (
            <div key={idx} className="flex items-center p-4 bg-slate-50 rounded-lg border border-slate-100 hover:border-blue-200 transition-all hover:shadow-sm group">
              <svg className="w-5 h-5 text-blue-700 mr-3 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span className="font-bold text-slate-700 text-sm tracking-tight">{area}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center pt-8 border-t border-slate-100">
          <p className="text-slate-500 text-sm mb-6 font-medium text-center">
            Operating throughout [Your City] and the surrounding suburbs.
          </p>
          <a href="#" className="flex items-center space-x-2 text-blue-700 font-bold hover:text-blue-900 transition-colors group">
            <span>View Full Service Directory</span>
            <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreas;
