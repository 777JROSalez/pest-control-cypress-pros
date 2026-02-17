
import React from 'react';
import { siteConfig } from '../siteConfig';

const ProofBand: React.FC = () => {
  return (
    <div className="bg-slate-50 py-12 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center group">
            <p className="text-4xl font-black text-[#1A3636] mb-1 tracking-tighter">{siteConfig.googleRating}</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-blue-700 group-hover:text-blue-900 transition-colors">Rating</p>
          </div>
          <div className="text-center group">
            <p className="text-4xl font-black text-[#1A3636] mb-1 tracking-tighter">{siteConfig.googleReviewCount}</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-blue-700 group-hover:text-blue-900 transition-colors">Reviews</p>
          </div>
          <div className="text-center group">
            <p className="text-4xl font-black text-[#1A3636] mb-1 tracking-tighter">24/7</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-blue-700 group-hover:text-blue-900 transition-colors">{siteConfig.hours}</p>
          </div>
          <div className="text-center group">
            <p className="text-4xl font-black text-[#1A3636] mb-1 tracking-tighter">{siteConfig.city.split(',')[0]}</p>
            <p className="text-[10px] font-bold uppercase tracking-widest text-blue-700 group-hover:text-blue-900 transition-colors">[State License #]</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProofBand;
