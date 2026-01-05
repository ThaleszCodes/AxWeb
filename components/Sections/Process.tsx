import React from 'react';
import { Reveal } from '../ui/Reveal';

const steps = [
    { num: "01", title: "Briefing & Imersão", desc: "Entendemos seu público, sua oferta e seus objetivos para alinhar a rota." },
    { num: "02", title: "Estrutura & Copy", desc: "Desenhamos o esqueleto da página e aplicamos a estratégia de persuasão." },
    { num: "03", title: "UI Design Premium", desc: "A mágica visual. Criamos o layout com estética high-end e identidade única." },
    { num: "04", title: "Dev & Otimização", desc: "Desenvolvimento pixel-perfect, responsivo e ultra-rápido." }
];

export const Process = () => {
    return (
        <section id="processo" className="py-24 relative">
             {/* Subtle Divider (Optional visual aid without hard cut) */}
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

            <div className="max-w-7xl mx-auto px-6">
                 <div className="flex flex-col items-center text-center mb-20 w-full">
                    <Reveal width="100%">
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Como trabalhamos</h2>
                        <p className="text-slate-400 max-w-2xl mx-auto">Um processo linear e organizado para garantir entrega e qualidade.</p>
                    </Reveal>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

                    {steps.map((step, i) => (
                        <Reveal key={i} delay={i * 200} width="100%">
                            <div className="relative pt-4 md:pt-16 group flex flex-col items-center text-center h-full">
                                {/* Dot */}
                                <div className="hidden md:flex absolute top-[43px] left-1/2 -translate-x-1/2 w-4 h-4 bg-[#020617] border-2 border-white/20 rounded-full z-10 group-hover:border-primary group-hover:scale-125 transition-all">
                                    <div className="w-full h-full rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                </div>

                                <div className="w-full flex flex-col items-center">
                                    <span className="text-5xl font-display font-bold text-white/5 mb-4 block group-hover:text-primary/10 transition-colors">{step.num}</span>
                                    <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                                    <p className="text-sm text-slate-400 leading-relaxed max-w-[200px] mx-auto">
                                        {step.desc}
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};