import React, { useState } from 'react';
import { OFFER_PRICE } from '../data/offerData';
import { CheckCircle2, ShieldCheck, Zap, Sparkles, Lock, ArrowRight, Clock, BookOpen } from 'lucide-react';
import ebookMainCover from '../assets/images/ebook_main_cover.jpg';

export const PricingOfferSection: React.FC<{ onCtaClick: () => void }> = ({ onCtaClick }) => {
  const [imgError, setImgError] = useState(false);
  return (
    <section id="pricing-section" className="py-16 md:py-24 bg-[#050505] text-white relative border-b border-white/10">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[450px] bg-red-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Main Card Wrapper */}
        <div className="bg-[#0a0a0a] border-2 border-red-600/60 rounded-xl p-6 sm:p-10 md:p-12 shadow-[0_0_80px_rgba(220,38,38,0.2)] relative overflow-hidden">
          
          {/* Top Ribbons */}
          <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-black px-6 py-2 rounded-bl-xl uppercase tracking-widest shadow-lg flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 fill-white" />
            <span>{OFFER_PRICE.discountPercentage} DE DESCONTO</span>
          </div>

          <div className="text-center space-y-4 max-w-2xl mx-auto pt-4">
            
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-red-500 bg-red-950/40 px-4 py-1.5 rounded-full border border-red-600/30 inline-block">
              PREÇO PROMOCIONAL POR TEMPO LIMITADO
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-display leading-tight">
              Condição Especial e por Tempo Limitado — Só até <span className="text-red-600 font-serif italic">[{OFFER_PRICE.expirationDate}]</span>
            </h2>

            <p className="text-white/70 text-xs sm:text-sm font-light">
              Pense bem: quanto custa para você continuar vivendo brigas desgastantes, nós na garganta e o medo constante do término?
            </p>

            {/* Price Display */}
            <div className="py-4 my-2 bg-black rounded-lg border border-white/10 shadow-inner">
              <span className="text-sm sm:text-base text-white/40 line-through font-semibold block">
                DE {OFFER_PRICE.original}
              </span>
              
              <div className="flex items-center justify-center gap-1 text-red-500 my-1">
                <span className="text-2xl font-bold font-display">POR APENAS</span>
              </div>

              <div className="text-5xl sm:text-6xl md:text-7xl font-black text-white font-display tracking-tight drop-shadow-[0_0_25px_rgba(220,38,38,0.3)]">
                {OFFER_PRICE.current}
              </div>

              <span className="text-xs text-white/50 block mt-1">
                Pagamento único • Sem mensalidades • Acesso vitalício
              </span>
            </div>

            {/* Deliverables checklist */}
            <div className="text-left bg-black/60 p-5 md:p-6 rounded-lg border border-white/10 space-y-3 text-xs md:text-sm text-white/80">
              <h3 className="font-bold text-red-500 uppercase tracking-wider text-xs border-b border-white/10 pb-2 font-display">
                O QUE ESTÁ INCLUSO NO SEU ACESSO HOJE:
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>Audiobook Completo "Antes da Explosão"</span>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>Narração Guiada em Alta Qualidade</span>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>Área de Membros Exclusiva para Ouvir</span>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>Acesso Imediato pelo Seu E-mail</span>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>Garantia Incondicional de 7 Dias</span>
                </div>

                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Suporte via WhatsApp: +55 (11) 92610-2769</span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-white/10 text-xs text-red-400 font-medium">
                💡 <strong>Aviso de Bônus Especial:</strong> Os 3 Módulos Práticos de Aprofundamento (Protocolo 100 BPM, Raio-X do Gatilho e Blindagem do Vínculo) poderão ser adicionados opcionalmente como complemento especial na etapa final do seu pedido.
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4 space-y-3">
              <button
                onClick={onCtaClick}
                className="w-full py-3.5 sm:py-5 px-3 sm:px-8 rounded-none bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs sm:text-lg md:text-xl shadow-[0_0_50px_rgba(220,38,38,0.5)] transition-all transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2 sm:gap-3 cursor-pointer border border-red-500/60 group uppercase tracking-wider sm:tracking-widest font-display text-center"
              >
                <Sparkles className="w-4 h-4 sm:w-6 sm:h-6 text-white shrink-0" />
                <span>QUERO GARANTIR O AUDIOBOOK POR R$ 17,90 VIA PIX</span>
                <ArrowRight className="w-4 h-4 sm:w-6 sm:h-6 group-hover:translate-x-1.5 transition-transform shrink-0" />
              </button>

              {/* Security badges */}
              <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-white/60 font-medium pt-2">
                <span className="flex items-center gap-1 text-red-500">
                  <Lock className="w-3.5 h-3.5" /> Checkout Criptografado SSL
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 text-emerald-400 font-bold">
                  <Clock className="w-3.5 h-3.5 text-emerald-400" /> Liberação Imediata no PIX
                </span>
              </div>

              {/* Payment badges - ONLY PIX */}
              <div className="pt-4 border-t border-white/10 mt-4">
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-white/70">
                  <div className="flex items-center gap-2 bg-emerald-950/60 border border-emerald-500/50 px-4 py-2 rounded text-xs sm:text-sm font-extrabold text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>PAGAMENTO EXCLUSIVO VIA PIX</span>
                    <span className="text-[10px] text-emerald-200/80 bg-emerald-900/80 px-2 py-0.5 rounded font-mono">LIBERAÇÃO IMEDIATA</span>
                  </div>

                  <div className="flex items-center gap-1.5 bg-emerald-950/40 border border-emerald-600/30 text-emerald-400 px-3 py-1.5 rounded text-xs font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>COMPRA 100% SEGURA</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
