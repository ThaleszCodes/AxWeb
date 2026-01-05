import React from 'react';
import { Instagram, MessageCircle } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-black/20 backdrop-blur-md border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                <span className="text-black font-bold font-display text-sm">A</span>
              </div>
              <span className="text-white font-display font-bold text-lg tracking-tight">AXIUM WEB</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Elevando o padrão digital. Transformamos ideias em experiências visuais que vendem, conectam e impressionam.
            </p>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold mb-6">Social</h4>
            <div className="flex gap-4">
              {/* Instagram */}
              <a 
                href="https://www.instagram.com/th.ksx/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center text-white transition-all group"
              >
                <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>

              {/* WhatsApp */}
              <a 
                href="https://wa.me/5553991257648" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center text-white transition-all group"
              >
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs">© 2024 Axium Web. Todos os direitos reservados.</p>
          <p className="text-slate-600 text-xs flex items-center gap-2">
            Designed in Brazil <span className="w-1 h-1 rounded-full bg-green-500"></span>
          </p>
        </div>
      </div>
    </footer>
  );
};