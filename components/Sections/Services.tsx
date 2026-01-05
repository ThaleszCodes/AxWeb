import React from 'react';
import { Layers, Rocket, Monitor, Repeat } from 'lucide-react';
import { Reveal } from '../ui/Reveal';

const services = [
    {
        icon: Rocket,
        title: "Landing Page Premium",
        desc: "Páginas de alta conversão para captura de leads ou apresentação de infoprodutos.",
        gradient: "from-blue-500/20 to-cyan-500/20",
        message: "Olá, tenho interesse em uma Landing Page Premium."
    },
    {
        icon: Layers,
        title: "Página de Vendas",
        desc: "Estruturas persuasivas focadas em venda direta. Design que gera desejo imediato.",
        gradient: "from-purple-500/20 to-pink-500/20",
        message: "Olá, tenho interesse em uma Página de Vendas."
    },
    {
        icon: Monitor,
        title: "Página para Anúncios",
        desc: "Otimizadas para tráfego pago. Velocidade extrema e congruência com seus criativos.",
        gradient: "from-amber-500/20 to-orange-500/20",
        message: "Olá, tenho interesse em Páginas para Anúncios."
    },
    {
        icon: Repeat,
        title: "Rebranding Digital",
        desc: "Redesenho completo da sua presença web para elevar a percepção de valor da marca.",
        gradient: "from-emerald-500/20 to-green-500/20",
        message: "Olá, tenho interesse em Rebranding Digital."
    }
];

export const Services = () => {
    return (
        <section id="serviços" className="py-20 md:py-32 relative">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <Reveal width="100%">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 gap-6">
                        <div className="max-w-xl">
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Soluções Visuais</h2>
                            <p className="text-slate-400 text-base md:text-lg">Escolha o formato ideal para escalar o seu negócio digital.</p>
                        </div>
                        <a 
                            href="https://axium-studio-one.vercel.app/" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="hidden md:block text-white border-b border-white/20 pb-1 hover:border-white transition-all text-sm uppercase tracking-widest"
                        >
                            Ver todos os serviços
                        </a>
                    </div>
                </Reveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {services.map((service, index) => (
                        <Reveal key={index} width="100%" delay={index * 100}>
                            <div className="group relative p-1 rounded-2xl bg-transparent hover:bg-white/[0.02] transition-all duration-500 h-full">
                                
                                <div className="relative h-full bg-slate-950/40 backdrop-blur-md rounded-xl p-6 md:p-8 overflow-hidden flex flex-col justify-between border border-white/5 hover:border-white/10 transition-colors">
                                    
                                     {/* Bottom Glow Line */}
                                     <span className="absolute -bottom-0 left-[20%] w-[60%] h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50 group-hover:opacity-100 group-hover:w-[90%] group-hover:left-[5%] transition-all duration-500" />
                                     
                                     {/* Inner Glow */}
                                    <div className={`absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br ${service.gradient} blur-[80px] opacity-10 group-hover:opacity-30 transition-opacity rounded-full -mr-20 -mt-20`}></div>

                                    <div>
                                        <service.icon className="w-8 h-8 md:w-10 md:h-10 text-white mb-4 md:mb-6" />
                                        <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{service.title}</h3>
                                        <p className="text-sm md:text-base text-slate-400">{service.desc}</p>
                                    </div>
                                    
                                    <div className="mt-6 md:mt-8">
                                        <a 
                                            href={`https://wa.me/5553991257648?text=${encodeURIComponent(service.message)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-sm font-bold text-white opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                                        >
                                            Saiba mais <div className="w-4 h-[1px] bg-white"></div>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <div className="md:hidden mt-8 text-center">
                    <a 
                        href="https://axium-studio-one.vercel.app/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block text-white border-b border-white/20 pb-1 hover:border-white transition-all text-sm uppercase tracking-widest"
                    >
                        Ver todos os serviços
                    </a>
                </div>
            </div>
        </section>
    );
};