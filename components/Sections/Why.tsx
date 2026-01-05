import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Reveal } from '../ui/Reveal';

export const Why = () => {
    return (
        <section className="py-24 relative overflow-hidden">
             {/* Abstract Shape */}
             <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                <Reveal width="100%">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-12">
                        Por que o <span className="text-primary">Design Premium</span> aumenta o seu faturamento?
                    </h2>
                </Reveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                    <Reveal delay={100}>
                        <div className="p-6 rounded-xl bg-white/[0.03] border border-white/5 backdrop-blur-sm hover:bg-white/[0.05] transition-colors">
                            <h4 className="flex items-center gap-3 text-white font-bold text-lg mb-3">
                                <CheckCircle2 className="text-green-500" />
                                Credibilidade Instantânea
                            </h4>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                Em 0.5 segundos, o usuário julga se sua empresa é confiável. Um design de alto nível elimina a dúvida e aumenta a percepção de valor do seu produto.
                            </p>
                        </div>
                    </Reveal>
                     <Reveal delay={200}>
                        <div className="p-6 rounded-xl bg-white/[0.03] border border-white/5 backdrop-blur-sm hover:bg-white/[0.05] transition-colors">
                            <h4 className="flex items-center gap-3 text-white font-bold text-lg mb-3">
                                <CheckCircle2 className="text-green-500" />
                                Navegação que Guia
                            </h4>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                Estruturamos a página para que a única opção lógica seja comprar. Sem distrações, apenas foco total na conversão.
                            </p>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
};