import React, { useState, useEffect } from 'react';
import { ShieldCheck, Timer, Zap, Sparkles } from 'lucide-react';
import { OFFER_PRICE } from '../data/offerData';

export const HeaderBanner: React.FC<{ onCtaClick: () => void }> = ({ onCtaClick }) => {
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 52 });
  const [recentBuyer, setRecentBuyer] = useState<{ name: string; city: string; timeAgo: string } | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        }
        return { minutes: 15, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Simulated social proof toast
  useEffect(() => {
    const buyers = [
      { name: 'Juliana S.', city: 'São Paulo/SP', timeAgo: 'há 2 minutos' },
      { name: 'Rodrigo M.', city: 'Belo Horizonte/MG', timeAgo: 'há 4 minutos' },
      { name: 'Fernanda C.', city: 'Curitiba/PR', timeAgo: 'há 1 minuto' },
      { name: 'Gabriel P.', city: 'Rio de Janeiro/RJ', timeAgo: 'há 3 minutos' }
    ];

    let index = 0;
    const showNext = () => {
      setRecentBuyer(buyers[index]);
      index = (index + 1) % buyers.length;
      setTimeout(() => {
        setRecentBuyer(null);
      }, 5000);
    };

    const buyerInterval = setInterval(showNext, 18000);
    const initialTimeout = setTimeout(showNext, 4000);

    return () => {
      clearInterval(buyerInterval);
      clearTimeout(initialTimeout);
    };
  }, []);

  return (
    <>
      {/* Top Banner */}
      <div className="bg-[#050505] text-white text-xs md:text-sm font-medium py-2.5 px-4 text-center border-b border-white/10 shadow-lg flex items-center justify-center gap-2 md:gap-4 flex-wrap z-50 relative">
        <div className="flex items-center gap-1.5 bg-red-600/10 px-3 py-1 rounded-full border border-red-600/30 text-red-500 font-bold tracking-wider text-[11px] uppercase animate-pulse">
          <Zap className="w-3.5 h-3.5 text-red-600 fill-red-600" />
          <span>OFERTA ESPECIAL COM {OFFER_PRICE.discountPercentage} DE DESCONTO</span>
        </div>

        <div className="flex items-center gap-2 text-white/70 text-xs">
          <span>Sua condição com valor promocional expira em:</span>
          <div className="flex items-center gap-1 font-mono font-bold bg-black text-red-500 px-2.5 py-0.5 rounded border border-red-600/30">
            <Timer className="w-3.5 h-3.5 text-red-500" />
            <span>
              {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
            </span>
          </div>
        </div>

        <button 
          onClick={onCtaClick} 
          className="hidden lg:flex items-center gap-1.5 text-xs uppercase tracking-widest font-bold text-white bg-red-600 hover:bg-red-700 px-4 py-1.5 transition-all shadow-md cursor-pointer ml-2"
        >
          <Sparkles className="w-3 h-3 text-white" />
          Garantir por {OFFER_PRICE.current}
        </button>
      </div>

      {/* Social Proof Toast */}
      {recentBuyer && (
        <div className="fixed bottom-20 md:bottom-6 left-4 z-50 bg-[#0a0a0a]/95 border border-white/10 text-white p-3.5 rounded-none shadow-2xl backdrop-blur-md max-w-xs flex items-center gap-3 animate-slide-up border-l-4 border-l-red-600">
          <div className="w-10 h-10 rounded-full bg-red-950/60 text-red-500 flex items-center justify-center font-bold text-sm shrink-0 border border-red-600/30 font-serif">
            {recentBuyer.name[0]}
          </div>
          <div className="text-xs">
            <p className="font-semibold text-white flex items-center gap-1">
              <span>{recentBuyer.name}</span>
              <span className="text-[9px] uppercase tracking-wider text-red-400 bg-red-950/60 px-1.5 py-0.2 border border-red-600/30">Compra Verificada</span>
            </p>
            <p className="text-white/50 font-light">{recentBuyer.city} • <span className="text-red-500 font-mono">{recentBuyer.timeAgo}</span></p>
            <p className="text-[11px] text-white/80 font-medium mt-0.5">Adquiriu o Método Antes da Explosão</p>
          </div>
        </div>
      )}
    </>
  );
};
