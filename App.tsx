
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProofBand from './components/ProofBand';
import Services from './components/Services';
import Process from './components/Process';
import ReportPreview from './components/ReportPreview';
import Plans from './components/Plans';
import ServiceAreas from './components/ServiceAreas';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import StickyMobileCTA from './components/StickyMobileCTA';
import SEO from './components/SEO';
import { PageRoute } from './types';
import { SERVICE_DETAILS } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');

  useEffect(() => {
    window.scrollTo(0, 0);

    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [currentPage]);

  const navigate = (route: PageRoute) => {
    setCurrentPage(route);
  };

  const renderPage = () => {
    if (currentPage === 'home') {
      return (
        <>
          <Hero onNavigate={navigate} />
          <div className="reveal"><ProofBand /></div>
          <div className="reveal"><Services onNavigate={navigate} /></div>
          <div className="reveal"><Process /></div>
          <div className="reveal"><ReportPreview /></div>
          <div className="reveal"><Plans onNavigate={navigate} /></div>
          <div className="reveal"><ServiceAreas /></div>
          <div className="reveal"><Reviews /></div>
          <div className="reveal"><FAQ /></div>
          <div className="reveal"><Contact /></div>
          <div className="reveal"><FinalCTA onNavigate={navigate} /></div>
        </>
      );
    }

    if (currentPage === 'contact') {
      return (
        <div className="pt-20">
          <Contact />
          <div className="reveal"><FAQ /></div>
        </div>
      );
    }



    const detail = SERVICE_DETAILS[currentPage as keyof typeof SERVICE_DETAILS];
    if (detail) {
      return (
        <>
          <Hero
            onNavigate={navigate}
            title={detail.title}
            subtitle={detail.sub}
          />
          <section className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <h2 className="text-3xl font-medium serif-font mb-8">Eradication Protocol</h2>
              <p className="text-lg text-[#445D48] leading-relaxed mb-12">
                {detail.content}
              </p>
              <button
                onClick={() => navigate('contact')}
                className="bg-[#1A3636] text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-sm"
              >
                Book Audit
              </button>
            </div>
          </section>
          <div className="reveal"><Process /></div>
          <div className="reveal"><ReportPreview /></div>
          <div className="reveal"><Plans onNavigate={navigate} /></div>
          <div className="reveal"><FAQ /></div>
          <div className="reveal"><Contact /></div>
        </>
      );
    }

    return <div>Page Not Found</div>;
  };

  return (
    <div className="relative min-h-screen selection:bg-[#D6AD60] selection:text-white">
      <SEO />
      <Navbar onNavigate={navigate} />

      <main>
        {renderPage()}
      </main>

      <Footer />
      <StickyMobileCTA />
    </div>
  );
};

export default App;
