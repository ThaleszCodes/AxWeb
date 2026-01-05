import React from 'react';
import { Button } from '../ui/Button';

interface HeroProps {
  navigateToCTA?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ navigateToCTA }) => {
  // Fallback if prop isn't passed (though it will be from App.tsx)
  const handleScroll = () => {
    if (navigateToCTA) {
      navigateToCTA();
    } else {
      document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-20 lg:pt-24 lg:pb-24">
      
      {/* Local Accents only (Background comes from App.tsx) */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Stronger Glows for Hero Area Focus */}
        <div className="absolute top-[-10%] left-[20%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-primary/10 rounded-full blur-[80px] md:blur-[120px] mix-blend-screen"></div>
        <div className="absolute top-[10%] right-[20%] w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-accent/10 rounded-full blur-[60px] md:blur-[100px] mix-blend-screen"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          
          {/* Left Content */}
          <div className="w-full lg:w-1/2 text-center lg:text-left order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-[10px] md:text-xs font-medium text-slate-300 uppercase tracking-widest">Disponível para novos projetos</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-white leading-[1.1] mb-6 tracking-tight">
              <span className="text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.5)]">Landing Pages</span> que parecem de <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-500">empresas milionárias.</span>
            </h1>

            <p className="text-base md:text-lg text-slate-400 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Design premium, estratégia de conversão e uma estética impecável. 
              Dê ao seu negócio a autoridade visual que ele merece.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <Button variant="primary" icon onClick={handleScroll} className="w-full sm:w-auto">
                Criar minha página
              </Button>
              <a href="#portfolio" className="w-full sm:w-auto">
                <Button variant="secondary" icon className="w-full">
                    Ver portfólio
                </Button>
              </a>
            </div>
          </div>

          {/* Right Visual (Abstract Mockup Composition) */}
          <div className="w-full lg:w-1/2 relative perspective-1000 order-2 mt-8 lg:mt-0 flex justify-center lg:block">
             {/* Main Card */}
            <div className="relative w-full max-w-[500px] aspect-[4/3] bg-surfaceHighlight border border-white/10 rounded-xl shadow-2xl shadow-primary/10 overflow-hidden transform lg:rotate-y-[-12deg] lg:rotate-x-[5deg] transition-all duration-700">
              {/* Mock UI Header */}
              <div className="h-8 bg-black/40 border-b border-white/5 flex items-center px-4 gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
              </div>
              {/* Mock UI Content */}
              <div className="p-8 space-y-6 bg-gradient-to-b from-surfaceHighlight to-background h-full">
                 <div className="w-2/3 h-8 bg-white/5 rounded-lg"></div>
                 <div className="w-full h-32 bg-white/5 rounded-lg border border-white/5"></div>
                 <div className="flex gap-4">
                    <div className="w-1/2 h-20 bg-white/5 rounded-lg"></div>
                    <div className="w-1/2 h-20 bg-primary/10 rounded-lg border border-primary/20"></div>
                 </div>
              </div>
              
              {/* Shiny Reflection */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 skew-x-12 pointer-events-none"></div>
            </div>

            {/* Floating Element 1 - Conversion */}
            <div className="absolute top-[10%] right-[0px] md:right-[5%] lg:right-[-20px] w-[140px] md:w-[160px] p-3 md:p-4 bg-surface/90 backdrop-blur border border-white/10 rounded-lg shadow-xl z-20">
              <div className="flex items-center gap-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 font-bold">$</div>
                  <div>
                      <div className="text-[10px] md:text-xs text-slate-400">Conversão</div>
                      <div className="text-xs md:text-sm font-bold text-white">+ 240%</div>
                  </div>
              </div>
            </div>

             {/* Floating Element 2 - Visitors */}
             <div className="absolute bottom-[10%] left-[0px] md:left-[5%] lg:left-[-20px] w-[160px] md:w-[180px] p-3 md:p-4 bg-surface/90 backdrop-blur border border-white/10 rounded-lg shadow-xl z-20">
              <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] md:text-xs text-slate-400">Visitantes</span>
                  <span className="text-[10px] md:text-xs text-primary">+12.5k</span>
              </div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="w-[70%] h-full bg-primary"></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};