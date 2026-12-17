import React, { useState } from 'react';
import { VslPlayer } from './VslPlayer';
import { ArrowRight, ShieldCheck, Sparkles, Lock, CheckCircle2, Star, Flame } from 'lucide-react';

interface VslLandingScreenProps {
  onContinueToSalesPage: () => void;
  onDirectCheckout: () => void;
}

export const VslLandingScreen: React.FC<VslLandingScreenProps> = ({
  onContinueToSalesPage,
  onDirectCheckout,
}) => {
  const [videoWatched, setVideoWatched] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased selection:bg-red-600 selection:text-white flex flex-col justify-between">
      {/* Main Dedicated VSL Container */}
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-6 sm:py-10 flex flex-col items-center justify-center text-center">
        {/* Urgency Badge */}
        <div className="inline-flex items-center gap-2 bg-red-950/80 border border-red-600/50 px-4 py-1.5 rounded-full mb-4 shadow-[0_0_20px_rgba(220,38,38,0.3)] animate-pulse">
          <Flame className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-extrabold text-amber-400 uppercase tracking-widest font-mono">
            AULA EXCLUSIVA — ASSISTA ANTES DE SAIR
          </span>
        </div>

        {/* Powerful Hook Headline */}
        <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white leading-snug font-display mb-4 max-w-2xl px-2">
          Existe um padrão tão previsível que um pesquisador consegue prever, em poucos minutos, se um casal vai durar — e ele começa muito antes da discussão em si. Entenda esse segundo exato antes de decidir qualquer coisa.
        </h1>

        {/* Video Player Box */}
        <div className="w-full max-w-md my-2">
          <VslPlayer
            youtubeId="YBek-r_vVMs"
            onVideoEnd={() => setVideoWatched(true)}
            onOfferClick={onContinueToSalesPage}
          />
        </div>

        {/* Primary Call to Action Button to Sales Page (Appears when video ends) */}
        {videoWatched && (
          <div className="w-full max-w-md mt-6 space-y-3 animate-fade-in">
            <button
              onClick={onContinueToSalesPage}
              className="w-full py-3.5 sm:py-5 px-4 sm:px-6 rounded-none bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm sm:text-lg md:text-xl shadow-[0_0_50px_rgba(220,38,38,0.6)] transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 sm:gap-3 uppercase tracking-wider font-display border border-red-400 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 sm:w-6 sm:h-6 text-yellow-300 fill-yellow-300 shrink-0" />
              <span>CONTINUAR PARA A PÁGINA DE VENDAS</span>
              <ArrowRight className="w-4 h-4 sm:w-6 sm:h-6 shrink-0" />
            </button>

            <p className="text-xs text-white/60 flex items-center justify-center gap-2">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Acesso ao Audiobook Completo por R$ 17,90 via PIX</span>
            </p>
          </div>
        )}

        {/* Trust Badges */}
        <div className="mt-8 pt-6 border-t border-white/10 w-full max-w-md grid grid-cols-3 gap-2 text-center text-[11px] text-white/70">
          <div className="p-2 rounded bg-zinc-900/60 border border-white/5">
            <ShieldCheck className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
            <span className="font-bold text-white block">Garantia 7 Dias</span>
            <span className="text-[9px] text-white/50">Sem Risco</span>
          </div>

          <div className="p-2 rounded bg-zinc-900/60 border border-white/5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
            <span className="font-bold text-white block">Acesso Imediato</span>
            <span className="text-[9px] text-white/50">Via PIX</span>
          </div>

          <div className="p-2 rounded bg-zinc-900/60 border border-white/5">
            <Star className="w-4 h-4 text-amber-400 mx-auto mb-1 fill-amber-400" />
            <span className="font-bold text-white block">+10.000 Leitores</span>
            <span className="text-[9px] text-white/50">Aprovado</span>
          </div>
        </div>
      </main>

      {/* Footer minimal */}
      <footer className="py-4 text-center text-xs text-white/40 border-t border-white/10">
        <p>© 2026 Método Antes da Explosão • Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};
