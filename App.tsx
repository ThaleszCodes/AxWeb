import React, { useState } from 'react';
import { Navbar } from './components/Layout/Navbar';
import { Hero } from './components/Sections/Hero';
import { Pillars } from './components/Sections/Pillars';
import { Services } from './components/Sections/Services';
import { Process } from './components/Sections/Process';
import { Portfolio } from './components/Sections/Portfolio';
import { Why } from './components/Sections/Why';
import { Testimonials } from './components/Sections/Testimonials';
import { CTA } from './components/Sections/CTA';
import { Footer } from './components/Layout/Footer';
import { OrderPage } from './components/Pages/OrderPage';

const App: React.FC = () => {
  // Estado para controlar qual página está visível (SPA)
  const [currentPage, setCurrentPage] = useState<'landing' | 'order'>('landing');

  // Funções de navegação
  const navigateToOrder = () => {
    window.scrollTo(0, 0);
    setCurrentPage('order');
  };

  const navigateToHome = () => {
    window.scrollTo(0, 0);
    setCurrentPage('landing');
  };

  return (
    <div className="min-h-screen bg-[#020617] font-sans selection:bg-primary/30 selection:text-white overflow-x-hidden text-slate-300">
      
      {/* Global Seamless Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Base Dark Color */}
        <div className="absolute inset-0 bg-[#020617]"></div>
        
        {/* Continuous Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px] md:bg-[size:60px_60px]"></div>
        
        {/* Global Ambient Glows (Subtle) */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vh] bg-primary/5 rounded-full blur-[120px] mix-blend-screen opacity-20"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vh] bg-accent/5 rounded-full blur-[120px] mix-blend-screen opacity-20"></div>
      </div>

      {currentPage === 'order' ? (
        // Order Page View
        <main className="relative z-10">
          <OrderPage onNavigateToHome={navigateToHome} />
        </main>
      ) : (
        // Landing Page View
        <>
          <Navbar onNavigateToOrder={navigateToOrder} />
          
          {/* Content z-index ensures it sits above the fixed background */}
          <main className="relative z-10">
            <Hero navigateToCTA={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })} />
            <Pillars />
            <Services />
            <Process />
            <Portfolio />
            <Why />
            <Testimonials />
            <CTA />
          </main>
          
          <div className="relative z-10">
            <Footer />
          </div>
        </>
      )}
    </div>
  );
};

export default App;