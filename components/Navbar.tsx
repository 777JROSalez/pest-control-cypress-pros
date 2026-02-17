
import React, { useState, useEffect } from 'react';
import { PageRoute } from '../types';
import { siteConfig } from '../siteConfig';

interface NavbarProps {
  onNavigate: (route: PageRoute) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-4 md:p-6 lg:p-8">
      <div className={`mx-auto max-w-7xl transition-all duration-500 rounded-full border border-slate-200/60 ${isScrolled ? 'bg-white/95 shadow-lg py-3 px-6' : 'bg-white/40 backdrop-blur-sm py-4 px-8'
        }`}>
        <div className="flex items-center justify-between">
          <div
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-2 group cursor-pointer"
          >
            <span className="text-2xl font-black italic serif-font tracking-tight text-[#1A3636]">
              {siteConfig.siteName}
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-10 text-[11px] font-bold uppercase tracking-[0.2em] text-[#445D48]">
            <button onClick={() => onNavigate('termite')} className="hover:text-[#1A3636] transition-colors">Termite</button>
            <button onClick={() => onNavigate('wildlife')} className="hover:text-[#1A3636] transition-colors">Wildlife</button>
            <button onClick={() => onNavigate('bed-bugs')} className="hover:text-[#1A3636] transition-colors">Bed Bugs</button>
            <button onClick={() => onNavigate('contact')} className="hover:text-[#1A3636] transition-colors">Contact</button>
          </div>

          <div className="flex items-center space-x-4">
            <a href={`tel:${siteConfig.phoneTel}`} className="hidden lg:block text-sm font-black text-[#1A3636] hover:text-[#D6AD60] transition-colors">
              {siteConfig.phoneDisplay}
            </a>
            <button
              onClick={() => onNavigate('contact')}
              className="bg-[#1A3636] text-white px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-[#2C4D4D] transition-all shadow-md flex items-center group"
            >
              <span>Book Audit</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
