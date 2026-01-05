import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';

interface NavbarProps {
  onNavigateToOrder: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigateToOrder }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Serviços', id: 'serviços' },
    { label: 'Processo', id: 'processo' },
    { label: 'Portfólio', id: 'portfolio' },
    { label: 'Depoimentos', id: 'depoimentos' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 cursor-pointer" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <span className="text-black font-bold font-display text-xl">A</span>
          </div>
          <span className="text-white font-display font-bold text-xl tracking-tight">AXIUM</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={`#${item.id}`} 
              onClick={(e) => handleScrollTo(e, item.id)}
              className="text-sm text-slate-400 hover:text-white transition-colors font-medium"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <div onClick={onNavigateToOrder}>
            <Button variant="outline" className="px-5 py-2 text-xs uppercase tracking-wider">
              Área do Cliente
            </Button>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-white/10 p-6 flex flex-col gap-4 shadow-2xl">
           {navItems.map((item) => (
            <a 
              key={item.label} 
              href={`#${item.id}`} 
              className="text-lg text-slate-300 hover:text-white font-medium"
              onClick={(e) => handleScrollTo(e, item.id)}
            >
              {item.label}
            </a>
          ))}
          <div className="w-full mt-4" onClick={() => { setIsMobileMenuOpen(false); onNavigateToOrder(); }}>
             <Button variant="primary" className="w-full">Iniciar Projeto</Button>
          </div>
        </div>
      )}
    </nav>
  );
};