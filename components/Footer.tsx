
import React from 'react';
import { siteConfig } from '../siteConfig';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1A3636] text-slate-400 py-20 border-t border-[#1A3636]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-blue-700 p-2 rounded">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                {siteConfig.siteName}
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              The gold standard in structural pest diagnostics. Serving homeowners and managers in {siteConfig.city}.
            </p>
            <div className="flex space-x-4">
              {['FB', 'TW', 'LI', 'IG'].map(s => (
                <a key={s} href="#" className="w-8 h-8 rounded-full bg-[#1A3636]/80 flex items-center justify-center hover:bg-[#D6AD60] hover:text-white transition-colors">
                  <span className="text-[10px] font-bold">{s}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Service Pillars</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Termite Elimination</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Rodent Barrier Systems</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bed Bug Heat Treatment</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Commercial Maintenance</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Resources</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Safety Protocols</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Inspection Checklist</a></li>
              <li><a href="#" className="hover:text-white transition-colors">WDO Compliance</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Emergency Dispatch</h4>
            <div className="space-y-4 text-sm">
              <p className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href={`tel:${siteConfig.phoneTel}`} className="text-white font-bold text-lg hover:text-[#D6AD60] transition-colors">{siteConfig.phoneDisplay}</a>
              </p>
              <p className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{siteConfig.address}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#1A3636]/50 text-center text-xs">
          <p>© 2024 {siteConfig.siteName}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
