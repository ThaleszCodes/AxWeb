import React from 'react';
import { Quote } from 'lucide-react';
import { Reveal } from '../ui/Reveal';

const testimonials = [
    { name: "Carlos M.", role: "CEO TechStart", text: "A Axium elevou nossa marca para outro patamar. O design não é apenas bonito, ele funciona. Tivemos um aumento de 40% na conversão na primeira semana." },
    { name: "Fernanda L.", role: "Info-produtora", text: "Eu achava que minha página estava boa, até ver o que eles fizeram. Profissionalismo absurdo. Parece site de empresa do Vale do Silício." },
    { name: "Ricardo S.", role: "Agência V4", text: "O melhor investimento que fiz no ano. A entrega foi rápida e o resultado final superou qualquer expectativa. Recomendo de olhos fechados." },
];

export const Testimonials = () => {
    return (
        <section id="depoimentos" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-6">
                 <Reveal width="100%">
                    <h2 className="text-3xl font-display font-bold text-white text-center mb-16">O que dizem nossos clientes</h2>
                 </Reveal>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {testimonials.map((t, i) => (
                        <Reveal key={i} delay={i * 150}>
                            <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 relative group hover:border-white/10 transition-colors h-full flex flex-col justify-between backdrop-blur-sm">
                                <Quote className="absolute top-6 right-6 text-white/5 w-5 h-5 group-hover:text-primary/10 transition-colors" />
                                <div className="space-y-4 relative z-10">
                                    <div className="flex gap-1 mb-4">
                                        {[1,2,3,4,5].map(star => <div key={star} className="w-1 h-1 bg-primary rounded-full"></div>)}
                                    </div>
                                    <p className="text-slate-300 leading-relaxed italic text-sm">"{t.text}"</p>
                                </div>
                                <div className="pt-4 border-t border-white/5 mt-6">
                                    <p className="text-white font-bold">{t.name}</p>
                                    <p className="text-xs text-slate-500 uppercase tracking-wider">{t.role}</p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};