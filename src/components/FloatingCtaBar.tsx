import React, { useState, useEffect } from 'react';
import { OFFER_PRICE } from '../data/offerData';
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export const FloatingCtaBar: React.FC<{ onCtaClick: () => void }> = ({ onCtaClick }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#050505]/95 border-t border-red-600/50 p-3 md:p-4 shadow-[0_-10px_30px_rgba(0,0,0,0.9)] backdrop-blur-md transition-all duration-300">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left Info */}
        <div className="hidden sm:block">
          <p className="text-xs font-bold text-white flex items-center gap-1.5 font-display">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
            <span>Audiobook Método Antes da Explosão</span>
          </p>
          <p className="text-[11px] text-white/60">
            De <span className="line-through">{OFFER_PRICE.original}</span> por apenas <strong className="text-red-500 font-extrabold">{OFFER_PRICE.current}</strong> (Acesso Vitalício via Pix)
          </p>
        </div>

        {/* Mobile Price */}
        <div className="sm:hidden text-xs">
          <span className="text-white/50 line-through text-[10px] block">De {OFFER_PRICE.original}</span>
          <span className="text-red-500 font-black text-sm font-display">POR {OFFER_PRICE.current}</span>
        </div>

        {/* Button */}
        <button
          onClick={onCtaClick}
          className="py-2 sm:py-2.5 px-3.5 sm:px-6 rounded-none bg-red-600 hover:bg-red-700 text-white font-extrabold text-[11px] sm:text-sm shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5 sm:gap-2 cursor-pointer uppercase tracking-wider sm:tracking-widest font-display shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white shrink-0" />
          <span>Garantir por {OFFER_PRICE.current}</span>
          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
        </button>

      </div>
    </div>
  );
};
