import React, { useState, useEffect } from 'react';
import { ShieldCheck, CheckCircle2, Star, X } from 'lucide-react';

const NOTIFICATIONS = [
  {
    name: 'Carolina P.',
    city: 'São Paulo, SP',
    time: 'há 2 minutos',
    action: 'garantiu o Audiobook + 3 Bônus',
    rating: 5,
  },
  {
    name: 'Mariana S.',
    city: 'Curitiba, PR',
    time: 'há 5 minutos',
    action: 'garantiu o Método "Antes da Explosão"',
    rating: 5,
  },
  {
    name: 'Patrícia V.',
    city: 'Belo Horizonte, MG',
    time: 'há 9 minutos',
    action: 'liberou a Área de Membros VIP',
    rating: 5,
  },
  {
    name: 'Juliana M.',
    city: 'Rio de Janeiro, RJ',
    time: 'há 12 minutos',
    action: 'garantiu o Audiobook com 62% OFF',
    rating: 5,
  }
];

export const FloatingSocialProof: React.FC<{ onCtaClick: () => void }> = ({ onCtaClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;

    // Show first after 3.5 seconds
    const initialTimer = setTimeout(() => {
      setVisible(true);
    }, 3500);

    // Loop interval: show for 6s, hide for 6s, cycle
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % NOTIFICATIONS.length);
        setVisible(true);
      }, 1500);
    }, 12000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [dismissed]);

  if (dismissed || !visible) return null;

  const current = NOTIFICATIONS[currentIndex];

  return (
    <div
      onClick={onCtaClick}
      className="fixed bottom-20 left-4 z-40 max-w-xs sm:max-w-sm bg-[#0f0f0f]/95 backdrop-blur-md border border-emerald-500/40 rounded-xl p-3.5 shadow-2xl transition-all duration-500 transform translate-y-0 opacity-100 cursor-pointer group hover:scale-[1.02]"
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          setDismissed(true);
        }}
        className="absolute top-2 right-2 text-white/40 hover:text-white cursor-pointer p-1"
        aria-label="Fechar notificação"
      >
        <X className="w-3.5 h-3.5" />
      </button>

      <div className="flex items-start gap-3">
        {/* Verified icon */}
        <div className="p-2 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-600/40 shrink-0 mt-0.5">
          <CheckCircle2 className="w-4 h-4" />
        </div>

        <div className="flex-1 pr-3">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-white">
            <span>{current.name}</span>
            <span className="text-white/40 font-normal">({current.city})</span>
          </div>

          <p className="text-xs text-emerald-300 font-medium leading-snug mt-0.5">
            {current.action}
          </p>

          <div className="flex items-center justify-between text-[10px] text-white/50 mt-1.5 pt-1 border-t border-white/10">
            <span className="flex items-center gap-1 text-amber-400 font-semibold">
              <Star className="w-3 h-3 fill-amber-400" /> Compra Verificada
            </span>
            <span>{current.time}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
