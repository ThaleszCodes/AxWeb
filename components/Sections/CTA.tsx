import React from 'react';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';

export const CTA = () => {
    // WhatsApp format: https://wa.me/number?text=message
    const whatsappMessage = encodeURIComponent("Olá, gostaria de elevar o nível da minha marca com uma Landing Page Premium.");
    const whatsappLink = `https://wa.me/5553991257648?text=${whatsappMessage}`;

    return (
        <section id="cta" className="py-24 md:py-32 relative overflow-hidden flex items-center justify-center">
            {/* Ambient Background for CTA focus */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-primary/20 rounded-full blur-[80px] md:blur-[120px] animate-pulse pointer-events-none"></div>

            <div className="relative z-10 text-center max-w-3xl px-6">
                <Reveal width="100%">
                    <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 tracking-tight leading-tight">
                        Sua marca merece um <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white">padrão mais alto.</span>
                    </h2>
                    <p className="text-base md:text-lg text-slate-300 mb-10 max-w-xl mx-auto">
                        Não deixe dinheiro na mesa com uma página amadora. <br className="hidden md:block"/>Vamos construir sua nova autoridade digital hoje.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                            <Button variant="primary" icon className="w-full">
                                Criar minha página agora
                            </Button>
                        </a>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};