import React from 'react';
import { PenTool, Zap, MousePointer2 } from 'lucide-react';
import { Reveal } from '../ui/Reveal';

const pillars = [
  {
    icon: PenTool,
    title: "Design Premium Moderno",
    description: "Fugimos do genérico. Criamos layouts exclusivos que respiram sofisticação e alinham sua marca com grandes players do mercado."
  },
  {
    icon: Zap,
    title: "Copy Estratégica",
    description: "Beleza sem vendas é apenas arte. Unimos estética a gatilhos mentais poderosos que guiam o visitante até o clique final."
  },
  {
    icon: MousePointer2,
    title: "Experiência Fluida",
    description: "Micro-interações, carregamento instantâneo e navegação intuitiva. Uma jornada que prende a atenção do início ao fim."
  }
];

export const Pillars = () => {
  return (
    <section className="py-16 md:py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
            <div className="mb-12 md:mb-16 text-center">
                <Reveal width="100%">
                    <h2 className="text-xs md:text-sm font-bold text-primary tracking-widest uppercase mb-3">O Padrão Axium</h2>
                    <h3 className="text-3xl md:text-4xl font-display font-bold text-white">Beleza que converte.</h3>
                </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                {pillars.map((pillar, index) => (
                    <Reveal key={index} delay={index * 100}>
                        <div className="group p-6 md:p-8 rounded-2xl bg-slate-950/50 border border-white/5 hover:border-white/10 transition-all duration-300 h-full relative overflow-hidden backdrop-blur-sm">
                            
                            {/* Bottom Glow Line */}
                            <span className="absolute -bottom-0 left-[20%] w-[60%] h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50 group-hover:opacity-100 group-hover:w-[90%] group-hover:left-[5%] transition-all duration-500" />

                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 transition-opacity group-hover:opacity-100 opacity-0"></div>
                            
                            <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center border border-white/10 mb-6 group-hover:border-primary/50 group-hover:shadow-[0_0_15px_rgba(56,189,248,0.3)] transition-all">
                                <pillar.icon className="w-6 h-6 text-white group-hover:text-primary transition-colors" />
                            </div>
                            
                            <h4 className="text-lg md:text-xl font-bold text-white mb-4">{pillar.title}</h4>
                            <p className="text-slate-400 leading-relaxed text-sm">
                                {pillar.description}
                            </p>
                        </div>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
  );
};