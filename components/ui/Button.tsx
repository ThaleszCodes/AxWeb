import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  icon?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', icon = false, className = '', ...props }) => {
  const baseStyles = "relative inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 rounded-full group overflow-hidden";
  
  const variants = {
    // Aceternity Style: Dark background, subtle border, bottom glow
    primary: "bg-slate-950 text-white shadow-[0px_2px_15px_0px_rgba(255,255,255,0.1)_inset] hover:bg-slate-900 border border-white/10",
    
    // Updated Secondary: Premium Glassmorphism (Pill shape to match primary)
    secondary: "bg-white/[0.03] text-slate-300 border border-white/10 hover:bg-white/[0.08] hover:text-white hover:border-white/25 backdrop-blur-md shadow-lg shadow-black/20",
    
    // Outline style
    outline: "bg-transparent text-white border border-white/20 hover:border-white/40 hover:bg-white/5 rounded-lg"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon && <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />}
      </span>
      
      {/* Aceternity Glow Effect - Only for Primary */}
      {variant === 'primary' && (
        <>
          {/* Top highlight */}
          <div className="absolute inset-x-0 h-px w-1/2 mx-auto -top-px shadow-2xl  bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          
          {/* Bottom gradient glow */}
          <span className="absolute -bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-primary/0 via-primary/90 to-primary/0 transition-opacity duration-500" />
          
           {/* Hover subtle shine */}
           <div className="absolute inset-0 -z-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:animate-shimmer" />
        </>
      )}
    </button>
  );
};