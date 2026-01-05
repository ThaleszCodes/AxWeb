import React from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';

export const Portfolio = () => {
    return (
        <section id="portfolio" className="py-24 md:py-32 relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <Reveal width="100%">
                        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
                            Galeria de <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white">Projetos</span>
                        </h2>
                        <p className="text-slate-400 max-w-xl text-lg">
                            Design de alto nível não se explica, se mostra. Explore nossa seleção completa de Landing Pages e Identidades Visuais.
                        </p>
                    </Reveal>
                </div>

                <Reveal width="100%" delay={200}>
                    <div className="relative group">
                        
                        {/* Browser Window Wrapper */}
                        <a 
                            href="https://axium-port.vercel.app/" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="block relative rounded-2xl overflow-hidden border border-white/10 bg-[#0f172a] shadow-2xl transition-all duration-500 hover:shadow-primary/10 hover:border-white/20"
                        >
                            {/* Browser Bar Mockup */}
                            <div className="h-10 bg-[#020617] border-b border-white/5 flex items-center px-4 gap-2">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                                </div>
                                <div className="flex-1 text-center">
                                    <div className="inline-block px-3 py-1 rounded bg-white/5 text-[10px] text-slate-500 font-mono">axium-port.vercel.app</div>
                                </div>
                            </div>

                            {/* Main Image */}
                            <div className="aspect-[16/10] md:aspect-[21/9] overflow-hidden relative">
                                <img 
                                    src="https://i.imgur.com/NGokfoX.png" 
                                    alt="Axium Portfolio Preview" 
                                    className="w-full h-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
                                />
                                
                                {/* Subtle overlay only on hover to hint clickability */}
                                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-overlay"></div>
                            </div>
                        </a>

                        {/* Content moved BELOW the image */}
                        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-6 p-6 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0">
                                    <ArrowUpRight className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-1">Portfólio Oficial Axium</h3>
                                    <p className="text-sm text-slate-400">Acesse para ver todos os cases de sucesso detalhados.</p>
                                </div>
                            </div>
                            
                            <a href="https://axium-port.vercel.app/" target="_blank" rel="noopener noreferrer" className="w-full md:w-auto">
                                <Button variant="primary" icon className="w-full md:w-auto">
                                    Acessar Galeria Completa
                                </Button>
                            </a>
                        </div>

                    </div>
                </Reveal>
            </div>
        </section>
    );
};