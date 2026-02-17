
import React from 'react';
import { REVIEWS } from '../constants';

const Reviews: React.FC = () => {
  return (
    <section className="py-32 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-20">
          <div className="max-w-xl">
            <p className="text-[#D6AD60] font-bold uppercase tracking-[0.3em] text-[10px] mb-6">Guest Voices</p>
            <h2 className="text-5xl md:text-7xl font-medium serif-font text-[#1A3636]">What our <br/>guests say</h2>
          </div>
          <div className="mt-8 lg:mt-0 flex flex-col items-start lg:items-end">
             <p className="text-sm text-[#445D48] max-w-sm mb-6 leading-relaxed lg:text-right font-light">
               Real experiences and honest words. Discover how our precision approach has secured thousands of high-value properties.
             </p>
             <button className="bg-[#B98462] text-white px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-[#A67554] transition-all">
               Share your experience
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, idx) => (
            <div key={idx} className="bg-[#1A3636] text-white p-10 rounded-[2rem] shadow-xl hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between h-full">
              <div>
                <div className="flex space-x-1 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 text-[#D6AD60]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-xs font-bold text-[#D6AD60] uppercase tracking-[0.2em] mb-4">Verfied Property</p>
                <p className="text-lg font-light leading-relaxed mb-10 opacity-90 italic">
                  "{review.content}"
                </p>
              </div>
              <div className="flex flex-col pt-8 border-t border-white/10">
                <span className="text-xs font-black uppercase tracking-[0.3em] text-[#D6AD60] mb-1">{review.name}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">{review.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
